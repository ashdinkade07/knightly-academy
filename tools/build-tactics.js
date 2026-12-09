"use strict";
/* Builds puzzle courses from the Lichess puzzle database. Specs live in tools/tactics.js, the output goes to
   skill-<id>.js (the same format the skill player uses). Run tools/extract-puzzles.js first.
   For every chapter the tool:
     - picks puzzles with the chapter's theme(s) and rating range, spread from easy to hard,
     - replays the line on the board code of the site (every move must be legal),
     - checks the first move with Stockfish on this computer: it must be the engine's best move, or score within 40
       centipawns of it, and the position must be winning (or, for defence themes, not losing),
     - accepts any checkmating move on the last move, as Lichess does,
     - writes the explanation from the theme and the engine's score.
   Chapters with source: "mistakes" use the common-mistake lines found in real games (tools/mistakes-from-games.js).
   Usage: node tools/build-tactics.js <id> [more ids]   or   --all     (MOVETIME=350 THREADS=4 STOCKFISH=path) */
const fs = require("fs"), path = require("path");
const realTimeout = setTimeout;
const { resolve } = require("./build-course.js");
global.setTimeout = realTimeout;
require("../eval.js");
const KE = globalThis.KnightlyEval;
const engine = require("./engine.js");
const THEMES = require("./tactic-themes.js");
const SPECS = require("./tactics.js");

const ROOT = path.join(__dirname, "..");
const MS = +process.env.MOVETIME || 350;
const FILES = "abcdefgh";
const NAME = { Q: "queen", R: "rook", B: "bishop", N: "knight", K: "king", P: "pawn" };
const plain = s => s.replace(/[+#]/g, "");

/* ---------- board helpers ---------- */
const scratch = fen => { const b = new ChessBoard(document.createElement("div"), { flipTurn: true }); b.setPosition(fen); return b; };
function legalList(b) {
  const out = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = b.grid[r][c];
    if (!p || (p === p.toUpperCase()) !== (b.turn === "w")) continue;
    for (const to of ChessBoard.legalMoves(b.grid, r, c, b.state())) {
      const from = FILES[c] + (8 - r), promo = p.toLowerCase() === "p" && (to[1] === "8" || to[1] === "1");
      if (promo) ["q", "r", "b", "n"].forEach(x => out.push(from + to + x)); else out.push(from + to);
    }
  }
  return out;
}
const play = (b, u) => b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined);
function matingMoves(b) {
  const fen = KE.fenOf(b);
  return legalList(b).filter(u => { const x = scratch(fen); play(x, u); return x.status().over === "checkmate"; });
}
const count = (fen, ch) => fen.split(" ")[0].split("").filter(x => x === ch).length;

/* ---------- a Lichess puzzle -> a course puzzle (or null) ---------- */
function fromLichess(row) {
  const [id, fen, movesStr, rating, themesStr] = row;
  const moves = movesStr.split(" ");
  let b;
  try { b = scratch(fen); } catch (e) { return null; }
  const first = KE.normUci(b, moves[0]);
  if (!legalList(b).includes(first)) return null;
  play(b, first);
  return fromLine(id, KE.fenOf(b), moves.slice(1), b, { rating, themes: themesStr.split(" ") });
}
/* b is the board at the puzzle position, `line` the moves (student, reply, student, ...) */
function fromLine(id, startFen, line, b, meta) {
  const student = b.turn, steps = [];
  if (line.length % 2 === 0) return null;                     // must end on the student's move
  for (let i = 0; i < line.length; i++) {
    const u = KE.normUci(b, line[i]);
    if (!legalList(b).includes(u)) return null;
    const san = KE.san(b, u);
    if (i % 2 === 0) {
      const mates = matingMoves(b);
      if (i === line.length - 1) steps.push({ uci: u, san, accept: [u].concat(mates.filter(m => m !== u)) });
      else { if (mates.length) return null; steps.push({ uci: u, san, accept: [u] }); }
    } else steps.push({ uci: u, san });
    play(b, u);
  }
  return { id, fen: startFen, student, steps, over: b.status().over, finalFen: KE.fenOf(b), meta };
}

/* ---------- engine check and words ---------- */
const pawns = a => (a.mate != null ? (a.mate > 0 ? "mate" : "-mate") : (a.cp >= 0 ? "+" : "-") + (Math.abs(a.cp) / 100).toFixed(1));
async function verify(p, defensive) {
  const best = await engine.analyse(p.fen, MS);
  const first = p.steps[0].uci;
  let mine = best;
  if (best.best !== first) mine = await engine.analyse(p.fen, MS, first);
  const vb = engine.value(best), vm = engine.value(mine);
  const bothMate = best.mate > 0 && mine.mate > 0;
  if (!bothMate && vm < vb - 40) return null;
  if (!defensive && vm < 120) return null;
  if (defensive && vm < -120) return null;
  return mine;
}
function words(p, theme, n, score, rating) {
  const T = THEMES[theme] || THEMES.crushing;
  const side = p.student === "w" ? "White" : "Black";
  const s1 = p.steps[0], letter = (s1.san.match(/^[QRBNK]/) || ["P"])[0];
  const line = p.steps.slice(0, 6).map(s => s.san).join(", ") + (p.steps.length > 6 ? ", and so on" : "");
  const ending = p.over === "checkmate" ? "The line ends in checkmate."
    : score ? (score.mate != null ? "The engine sees a forced mate after " + plain(s1.san) + "." : "The engine rates the position after " + plain(s1.san) + " at " + pawns(score) + " for you.") : "";
  return {
    title: T.name + " " + n,
    text: side + " to move. " + T.prompt + (rating ? " (Difficulty about " + rating + ".)" : ""),
    hints: [T.hint, "Move your " + NAME[letter] + ".", "Play " + plain(s1.san) + "."],
    why: T.def + " Here the main line is " + line + ". " + ending
  };
}

/* ---------- common mistakes from real games ---------- */
let mistakePool = null;
function mistakeCandidates() {
  if (mistakePool) return mistakePool;
  mistakePool = [];
  const dir = path.join(__dirname, "data");
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".mistakes.json")).sort()) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    for (const m of data.mistakes) mistakePool.push({ course: f.replace(".mistakes.json", ""), m });
  }
  mistakePool.sort((a, b) => b.m.games - a.m.games);
  return mistakePool;
}
function fromMistake(c) {
  const { path: sans, refute } = c.m;
  let mv;
  try { mv = resolve(sans.concat(refute), c.course + " mistake"); } catch (e) { return null; }
  const b = scratch("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
  for (let i = 0; i < sans.length; i++) play(b, mv[i].m);
  const line = mv.slice(sans.length).map(x => x.m);
  const start = KE.fenOf(b);
  const p = fromLine(c.course + "-" + sans.join("."), start, line, b, { rating: 0, themes: [] });
  if (p) p.mistake = { move: sans[sans.length - 1], ply: sans.length - 1, share: c.m.share, games: c.m.games, notes: c.m.notes };
  return p;
}

/* ---------- one chapter ---------- */
const pieceOfFirst = p => (p.steps[0].san.match(/^[QRBNK]/) || ["P"])[0];
async function buildChapter(ch, ci, spec, used, rows) {
  const out = [];
  const want = ch.count;
  if (ch.source === "mistakes") {
    const list = mistakeCandidates().filter(c => !used.has("m" + c.course + c.m.path.join("."))).filter((c, i) => i % (ch.every || 1) === 0);
    for (const c of list) {
      if (out.length >= want) break;
      const p = fromMistake(c);
      if (!p || p.student !== (c.m.path.length % 2 === 0 ? "w" : "b")) continue;
      const score = await verify(p, false);
      if (!score) continue;
      used.add("m" + c.course + c.m.path.join("."));
      const T = THEMES.crushing;
      const side = p.student === "w" ? "White" : "Black";
      out.push({ p, score, theme: "crushing", words: {
        title: "After " + Math.floor(p.mistake.ply / 2 + 1) + (p.mistake.ply % 2 === 0 ? "." : "...") + p.mistake.move,
        text: side + " to move. Your opponent has just played " + p.mistake.move + ", a move " + Math.round(p.mistake.share * 100) + "% of players choose here, but it is a mistake. Punish it.",
        hints: ["Look at what the last move left undefended or weakened.", "Move your " + NAME[(p.steps[0].san.match(/^[QRBNK]/) || ["P"])[0]] + ".", "Play " + plain(p.steps[0].san) + "."],
        why: p.mistake.notes.mistake + " " + p.mistake.notes.first + " The engine rates the position after " + plain(p.steps[0].san) + " at " + pawns(score) + " for you."
      } });
    }
    return out;
  }
  const themes = [].concat(ch.theme || []);
  const any = ch.any || [], not = ch.not || [];
  const [lo, hi] = ch.rating || [0, 4000];
  let pool = rows.filter(r => r[3] >= lo && r[3] <= hi && themes.every(t => r[4].split(" ").includes(t)) &&
    (!any.length || any.some(t => r[4].split(" ").includes(t))) && !not.some(t => r[4].split(" ").includes(t)) &&
    !used.has(r[0]) && (!ch.maxPlies || r[2].split(" ").length - 1 <= ch.maxPlies) && (!ch.minPlies || r[2].split(" ").length - 1 >= ch.minPlies));
  const defensive = themes.concat(any).some(t => t === "defensiveMove" || t === "equality");
  const tried = new Set();
  for (let k = 0; k < want && pool.length; k++) {
    const target = Math.floor((k + 0.5) * pool.length / want);
    let got = null;
    for (let d = 0; d < Math.min(pool.length, 40) && !got; d++) {
      for (const idx of d === 0 ? [target] : [target + d, target - d]) {
        const r = pool[idx];
        if (!r || tried.has(r[0])) continue;
        tried.add(r[0]);
        const p = fromLichess(r);
        if (!p) continue;
        if (ch.first && pieceOfFirst(p) !== ch.first) continue;
        if (ch.firstNot && ch.firstNot.includes(pieceOfFirst(p))) continue;
        if (ch.material && !ch.material(p.fen, p.student)) continue;
        const score = await verify(p, defensive);
        if (!score) continue;
        got = { p, score, theme: ch.show || themes[0] || any[0], rating: r[3] };
        break;
      }
    }
    if (got) { used.add(got.p.id); out.push(got); }
  }
  return out;
}

/* ---------- a course ---------- */
async function build(id) {
  const spec = SPECS[id];
  if (!spec) throw new Error("no course " + id + " in tools/tactics.js");
  let rows = [];
  if (spec.chapters.some(c => c.source !== "mistakes")) {
    try { rows = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "puzzles.json"), "utf8")).rows; }
    catch (e) { throw new Error("tools/data/puzzles.json is missing: run tools/extract-puzzles.js first"); }
  }
  const used = new Set(), chapters = [], notes = [];
  let total = 0;
  for (const [ci, ch] of spec.chapters.entries()) {
    const got = await buildChapter(ch, ci, spec, used, rows);
    const cid = id + "-" + (ci + 1);
    const puzzles = got.map((g, i) => {
      const w = g.words || words(g.p, g.theme, i + 1, g.score, g.rating);
      return { id: cid + "-" + (i + 1), title: w.title, text: w.text, fen: g.p.fen, goal: g.p.over === "checkmate" ? "mate" : "win",
        steps: g.p.steps, hints: w.hints, why: w.why, practice: false };
    });
    if (puzzles.length < Math.min(ch.count, 2)) throw new Error(id + " chapter " + (ci + 1) + " (" + (ch.title || ch.theme) + "): only " + puzzles.length + " puzzles found");
    if (puzzles.length < ch.count) notes.push("chapter " + (ci + 1) + " has " + puzzles.length + " of " + ch.count);
    total += puzzles.length;
    const T = THEMES[[].concat(ch.theme || ch.any || [])[0]] || {};
    chapters.push({ id: cid, title: ch.title || T.name, intro: ch.intro || T.intro, puzzles });
    process.stdout.write(".");
  }
  engine.save();
  const source = spec.source || "Puzzles from the Lichess puzzle database (CC0), https://database.lichess.org/#puzzles. Every first move was checked with Stockfish 19.";
  const out = { id: spec.id, title: spec.title, blurb: spec.blurb, level: spec.level, intro: spec.intro, source, chapters };
  fs.writeFileSync(path.join(ROOT, "skill-" + id + ".js"),
    "/* Generated by tools/build-tactics.js from tools/tactics.js (" + id + "). Do not edit by hand. */\n" +
    "globalThis.SKILL_DATA = globalThis.SKILL_DATA || {};\nglobalThis.SKILL_DATA[" + JSON.stringify(id) + "] = " + JSON.stringify(out) + ";\n");
  console.log("\n" + id + ": " + chapters.length + " chapters, " + total + " puzzles" + (notes.length ? " (" + notes.join("; ") + ")" : ""));
}

(async () => {
  let ids = process.argv.slice(2);
  if (ids[0] === "--all") ids = Object.keys(SPECS);
  let failed = 0;
  for (const id of ids) {
    try { await build(id); } catch (e) { failed++; console.log("\n" + id + ": FAILED " + e.message); engine.save(); }
  }
  engine.quit();
  process.exitCode = failed ? 1 : 0;
})();
