"use strict";
/* Builds a skill course (checkmates, endgames, tactics) from tools/skills/<id>.js into skill-<id>.js.
   Every puzzle has at most 7 pieces, so it can be checked against the Lichess endgame tablebase
   (tablebase.lichess.ovh), which knows the perfect result of every such position. For each puzzle the tool:
     - checks the position is legal,
     - checks every move of the main line is legal, and that the student's moves are as good as any move
       (the fastest mate for "mate", any winning move for "win", any drawing move for "draw"),
     - records every move that is just as good, so the player accepts all of them on the last move,
     - warns when a reply of the defending side is not its best defence.
   It can also make practice puzzles: { generate: { material: "KQk", mateIn: 2, count: 4, seed: 1 } } picks random
   positions with that material where exactly one first move mates fastest, and lets the defender resist as long
   as possible. Answers are cached in tools/data/tablebase-cache.json.
   Usage: node tools/build-skill.js <id> [more ids]   or   --all */
const fs = require("fs"), path = require("path");
const realTimeout = setTimeout;
require("./build-course.js");                         // loads the board code (ChessBoard) with a fake DOM
global.setTimeout = realTimeout;

const ROOT = path.join(__dirname, "..");
const CACHE_FILE = path.join(__dirname, "data", "tablebase-cache.json");
let cache = {};
try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")); } catch (e) { /* first run */ }
let dirty = 0;
const saveCache = () => { if (dirty) { fs.writeFileSync(CACHE_FILE, JSON.stringify(cache)); dirty = 0; } };
const sleep = ms => new Promise(r => realTimeout(r, ms));
const FILES = "abcdefgh";

/* ---------- positions ---------- */
function board(fen) { const b = new ChessBoard(document.createElement("div"), { flipTurn: true }); b.setPosition(fen); return b; }
function fenOf(b) {
  const place = b.grid.map(r => { let s = "", e = 0; for (const p of r) { if (p) { if (e) s += e; e = 0; s += p; } else e++; } return s + (e || ""); }).join("/");
  return place + " " + b.turn + " " + (b.castling || "-") + " - 0 1";
}
const pieceCount = b => b.grid.flat().filter(Boolean).length;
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
function play(b, uci) { b.move(uci.slice(0, 2), uci.slice(2, 4), uci[4] || undefined); }

/* ---------- tablebase ---------- */
async function probe(fen) {
  const key = "v2 " + fen.split(" ").slice(0, 3).join(" ");   // v2: moves carry the checkmate flag
  if (cache[key]) return cache[key];
  for (let a = 0; a < 6; a++) {
    await sleep(300);
    let res; try { res = await fetch("https://tablebase.lichess.ovh/standard?fen=" + encodeURIComponent(fen), { headers: { "User-Agent": "opening-course-builder" } }); } catch (e) { await sleep(4000); continue; }
    if (res.status === 429) { process.stdout.write(" (rate limited, waiting a minute)"); await sleep(61000); continue; }
    if (!res.ok) throw new Error("tablebase " + res.status + " for " + fen);
    const j = await res.json();
    const out = { category: j.category, dtm: j.dtm, dtz: j.dtz, checkmate: j.checkmate, stalemate: j.stalemate,
      moves: j.moves.map(m => ({ uci: m.uci, san: m.san, category: m.category, dtm: m.checkmate ? 0 : m.dtm, dtz: m.dtz, mate: !!m.checkmate, stalemate: !!m.stalemate })) };
    cache[key] = out;
    if (++dirty >= 20) saveCache();
    return out;
  }
  throw new Error("tablebase kept failing");
}
/* the mover's result after a move: the entry's category is from the other side's point of view */
const WIN_FOR_MOVER = new Set(["loss", "maybe-loss", "syzygy-loss"]);
const DRAW = new Set(["draw", "blessed-loss", "cursed-win"]);
const moverWins = m => WIN_FOR_MOVER.has(m.category);
const moverDraws = m => DRAW.has(m.category);
/* moves as good as the best: fastest mate for "mate", any win for "win", any draw-or-better for "draw" */
function goodMoves(tb, goal) {
  if (goal === "mate") {
    const wins = tb.moves.filter(m => moverWins(m) && m.dtm != null);
    if (!wins.length) return [];
    const best = Math.min(...wins.map(m => Math.abs(m.dtm)));
    return wins.filter(m => Math.abs(m.dtm) === best);
  }
  if (goal === "win") return tb.moves.filter(moverWins);
  if (goal === "draw") return tb.moves.filter(m => moverWins(m) || moverDraws(m));
  throw new Error("unknown goal " + goal);
}
/* the defender's most stubborn reply: longest mate, else longest to the next zeroing move */
function bestDefence(tb) {
  const score = m => m.category === "win" || m.category === "syzygy-win" ? 1e6 : moverDraws(m) ? 5e5 : Math.abs(m.dtm != null ? m.dtm : (m.dtz || 0));
  return tb.moves.slice().sort((a, b) => score(b) - score(a))[0];
}

/* ---------- one puzzle ---------- */
async function checkPuzzle(p, label, warn) {
  const b = board(p.fen);
  const n = pieceCount(b);
  if (n > 7) throw new Error(label + ": " + n + " pieces, the tablebase only covers 7");
  if (b.grid.flat().filter(x => x === "K").length !== 1 || b.grid.flat().filter(x => x === "k").length !== 1) throw new Error(label + ": needs one king each");
  /* the side not to move must not be in check */
  const other = board(p.fen); other.turn = other.turn === "w" ? "b" : "w";
  if (other.status().check) throw new Error(label + ": the side not to move is in check");
  const side = b.turn;
  const steps = [];
  for (let i = 0; i < p.line.length; i++) {
    const uci = p.line[i], fen = fenOf(b);
    if (!legalList(b).includes(uci)) throw new Error(label + ": move " + (i + 1) + " (" + uci + ") is illegal in " + fen);
    const tb = await probe(fen);
    const mv = tb.moves.find(m => m.uci === uci);
    if (b.turn === side) {
      let good = goodMoves(tb, p.goal);
      /* 7-piece tables have no mate distances: find the fastest mates with the local search instead */
      if (p.goal === "mate" && tb.moves.some(m => moverWins(m) && m.dtm == null)) {
        const left = Math.ceil((p.line.length - i) / 2);
        for (let n = 1; n <= left; n++) {
          const fast = matesIn(b.grid, b.turn === "w", n);
          if (fast.length) { good = tb.moves.filter(m => fast.includes(m.uci.slice(0, 4)) && moverWins(m)); break; }
        }
      }
      /* strict: only accept wins about as fast as the best, so aimless moves that still win do not count */
      if (p.strict && p.goal === "win" && good.every(m => m.dtm != null)) {
        const fastest = Math.min(...good.map(m => Math.abs(m.dtm)));
        good = good.filter(m => Math.abs(m.dtm) <= fastest + 2);
      }
      if (!good.some(m => m.uci === uci)) throw new Error(label + ": " + mv.san + " is not best here (" + p.goal + "); best: " + good.map(m => m.san).join(", ") + " in " + fen);
      steps.push({ uci, san: mv.san, accept: good.map(m => m.uci) });
    } else {
      const best = bestDefence(tb);
      if (best && best.uci !== uci && Math.abs(best.dtm || 0) > Math.abs(mv.dtm || 0) + 2) warn(label + ": reply " + mv.san + " is weaker than " + best.san);
      steps.push({ uci, san: mv.san });
    }
    play(b, uci);
  }
  const st = b.status();
  if (p.goal === "mate" && st.over !== "checkmate") throw new Error(label + ": the line does not end in mate");
  if (st.over === "stalemate") throw new Error(label + ": the line ends in stalemate");
  return steps;
}

/* ---------- generated practice puzzles ---------- */
function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
function randomFen(material, rand) {
  for (let tries = 0; tries < 1000; tries++) {
    const g = Array.from({ length: 8 }, () => Array(8).fill(null)), used = new Set();
    const put = ch => {
      for (;;) {
        const r = Math.floor(rand() * 8), c = Math.floor(rand() * 8), k = r * 8 + c;
        if (used.has(k)) continue;
        if (ch.toLowerCase() === "p" && (r === 0 || r === 7)) continue;
        used.add(k); g[r][c] = ch; return [r, c];
      }
    };
    const pcs = material.split("");
    const kw = put("K"), kb = put("k");
    if (Math.abs(kw[0] - kb[0]) <= 1 && Math.abs(kw[1] - kb[1]) <= 1) continue;
    pcs.filter(x => x !== "K" && x !== "k").forEach(put);
    const place = g.map(r => { let s = "", e = 0; for (const p of r) { if (p) { if (e) s += e; e = 0; s += p; } else e++; } return s + (e || ""); }).join("/");
    const fen = place + " w - - 0 1";
    const b = board(fen), o = board(place + " b - - 0 1");
    if (b.status().check || o.status().check || b.status().over) continue;
    return fen;
  }
  throw new Error("could not place " + material);
}
/* A small local mate search (no castling, en passant or pawns in generated puzzles), so the tablebase is only
   asked about positions that are kept. Returns the first moves that mate in at most n moves. */
const ST = { castling: "", ep: null };
function movesOf(grid, white) {
  const out = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = grid[r][c];
    if (!p || (p === p.toUpperCase()) !== white) continue;
    for (const to of ChessBoard.legalMoves(grid, r, c, ST)) out.push([{ r, c }, { r: 8 - +to[1], c: FILES.indexOf(to[0]) }]);
  }
  return out;
}
function matesIn(grid, white, n) {
  const found = [];
  for (const [a, b] of movesOf(grid, white)) {
    const g2 = ChessBoard.simulate(grid, a, b);
    const replies = movesOf(g2, !white);
    let ok;
    if (!replies.length) ok = ChessBoard.inCheck(g2, !white);           // mate, not stalemate
    else if (n === 1) ok = false;
    else ok = replies.every(([c2, d2]) => matesIn(ChessBoard.simulate(g2, c2, d2), white, n - 1).length > 0);
    if (ok) found.push(FILES[a.c] + (8 - a.r) + FILES[b.c] + (8 - b.r));
  }
  return found;
}
async function generate(g, label) {
  const rand = rng(g.seed || 1), out = [], seen = new Set();
  for (let tries = 0; out.length < g.count && tries < 4000; tries++) {
    const fen = randomFen(g.material, rand);
    if (seen.has(fen)) continue; seen.add(fen);
    const grid = ChessBoard.parseFen(fen).grid;
    if (g.mateIn > 1 && matesIn(grid, true, g.mateIn - 1).length) continue;   // a faster mate exists
    const local = matesIn(grid, true, g.mateIn);
    if (local.length !== 1) continue;                                       // one clear answer
    const tb = await probe(fen);                                            // confirm with the tablebase
    if (tb.dtm == null || tb.category !== "win" || tb.dtm !== 2 * g.mateIn - 1) { console.log("  local search and tablebase disagree on " + fen); continue; }
    const good = goodMoves(tb, "mate");
    if (good.length !== 1 || good[0].uci !== local[0]) { console.log("  local search and tablebase disagree on " + fen); continue; }
    /* main line: the only fastest move, then the defender's longest resistance */
    const b = board(fen), line = [];
    let ok = true;
    for (let ply = 0; ply < 2 * g.mateIn - 1; ply++) {
      const t = await probe(fenOf(b));
      const m = ply % 2 === 0 ? goodMoves(t, "mate")[0] : bestDefence(t);
      if (!m) { ok = false; break; }
      line.push(m.uci); play(b, m.uci);
    }
    if (!ok || b.status().over !== "checkmate") continue;
    out.push({ fen, line, goal: "mate", generated: true });
  }
  if (out.length < g.count) console.log("  " + label + ": only found " + out.length + " of " + g.count + " " + g.material + " mate-in-" + g.mateIn + " puzzles");
  return out;
}

/* ---------- words for generated puzzles ---------- */
const NAME = { Q: "queen", R: "rook", B: "bishop", N: "knight", K: "king", P: "pawn" };
function autoText(p, steps, g) {
  const first = steps[0], letter = (first.san.match(/^[QRBNK]/) || ["P"])[0], piece = NAME[letter];
  const plain = x => x.replace(/[+#]/g, "");
  const moves = g.mateIn === 1 ? "in one move" : "in " + g.mateIn + " moves";
  let why;
  if (g.mateIn === 1) {
    why = plain(first.san) + " gives check, and every square next to Black's king is covered or blocked. That is checkmate.";
  } else {
    const mate = plain(steps[steps.length - 1].san), reply = plain(steps[1].san);
    const start = /\+/.test(first.san) ? plain(first.san) + " is a check that drives the king where you want it."
      : letter === "K" ? plain(first.san) + " is a quiet king move: your king comes closer and takes away the king's escape squares."
      : plain(first.san) + " is a quiet move that takes away the king's last free squares.";
    why = start + " Every Black reply now allows mate. After " + reply + ", " + mate + " is checkmate.";
  }
  return {
    title: g.title || ("Mate " + moves),
    text: g.text || ("White to move. Find checkmate " + moves + "."),
    hints: [g.hint || "Look for checks first, then moves that take away the king's last squares.", "Move your " + piece + ".", "Play " + plain(first.san) + "."],
    why: why + (g.why ? " " + g.why : "")
  };
}

/* ---------- a course ---------- */
async function build(id) {
  const spec = require(path.join(__dirname, "skills", id + ".js"));
  const warnings = [];
  const warn = w => warnings.push(w);
  const chapters = [];
  let total = 0;
  for (const [ci, ch] of spec.chapters.entries()) {
    const puzzles = [];
    for (const [pi, item] of ch.puzzles.entries()) {
      const list = item.generate ? (await generate(item.generate, id + " ch" + (ci + 1))).map(x => Object.assign(x, { gen: item.generate })) : [item];
      for (const p of list) {
        const label = id + " ch" + (ci + 1) + " #" + (puzzles.length + 1);
        const steps = await checkPuzzle(p, label, warn);
        const words = p.gen ? autoText(p, steps, p.gen) : p;
        if (!words.title || !words.text || !words.why || !words.hints || !words.hints.length) throw new Error(label + ": needs title, text, hints and why");
        puzzles.push({ id: ch.id + "-" + (puzzles.length + 1), title: words.title, text: words.text, fen: p.fen, goal: p.goal,
          steps, hints: words.hints, why: words.why, practice: !!p.gen });
        total++;
      }
    }
    chapters.push({ id: ch.id, title: ch.title, intro: ch.intro, puzzles });
  }
  saveCache();
  const out = { id: spec.id, title: spec.title, blurb: spec.blurb, level: spec.level, intro: spec.intro, source: "Answers checked with the Lichess endgame tablebase (tablebase.lichess.ovh).", chapters };
  fs.writeFileSync(path.join(ROOT, "skill-" + id + ".js"),
    "/* Generated by tools/build-skill.js from tools/skills/" + id + ".js. Do not edit by hand. */\n" +
    "globalThis.SKILL_DATA = globalThis.SKILL_DATA || {};\nglobalThis.SKILL_DATA[" + JSON.stringify(id) + "] = " + JSON.stringify(out) + ";\n");
  console.log(id + ": " + chapters.length + " chapters, " + total + " puzzles" + (warnings.length ? "\n  " + warnings.join("\n  ") : ""));
}

(async () => {
  let ids = process.argv.slice(2);
  if (ids[0] === "--all") ids = fs.readdirSync(path.join(__dirname, "skills")).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
  let failed = 0;
  for (const id of ids) {
    try { await build(id); } catch (e) { failed++; saveCache(); console.log(id + ": FAILED " + e.message); }
  }
  saveCache();
  process.exitCode = failed ? 1 : 0;
})();
