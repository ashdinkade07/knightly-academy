"use strict";
/* Finds the mistakes club players often make against a course, and how to punish them.
   For every position in the course where the opponent is to move, it looks up what Chess.com players rated
   1000-2200 play there (tools/data/chesscom/index.json). A move counts as a common mistake when:
     - the course does not already cover it,
     - at least MIN_GAMES games and MIN_SHARE of the games in that position chose it,
     - Stockfish (installed on this computer, e.g. brew install stockfish; MOVETIME ms per position) rates the
       position after it at least MIN_EDGE centipawns for the student, and at least MIN_LOSS better than before.
   The punishment is the engine's main line from there: the student's move, the reply, and so on.
   Writes tools/data/<id>.mistakes.json, which tools/build-course.js turns into a "Punish common mistakes" chapter.
   Engine answers are cached in tools/data/engine-cache.json.
   Usage: node tools/mistakes-from-games.js <id> [more ids]   or   --all */
const fs = require("fs"), path = require("path");
const realTimeout = setTimeout;
const { resolve, specLines } = require("./build-course.js");
global.setTimeout = realTimeout;
const chesscom = require("./chesscom.js");
require("../eval.js");                                   // fenOf, san, normUci, score (works with the fake DOM)
const KE = globalThis.KnightlyEval;

const MAX_PLY = 24, MIN_POS_GAMES = 30, MIN_GAMES = 10, MIN_SHARE = 0.06;
const MIN_EDGE = 120, MIN_LOSS = 100, MAX_MISTAKES = 6, PV_PLIES = 5;
const DATA = path.join(__dirname, "data");
const CACHE_FILE = path.join(DATA, "engine-cache.json");
let cache = {}; try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")); } catch (e) { /* first run */ }
let dirty = 0;
const saveCache = () => { if (dirty) { fs.writeFileSync(CACHE_FILE, JSON.stringify(cache)); dirty = 0; } };
const sleep = ms => new Promise(r => realTimeout(r, ms));
const START = chesscom.START;

/* ---------- the engine: Stockfish on this computer ----------
   One Stockfish process answers every position: "position fen ...", then "go movetime MOVETIME".
   Answers come back like the Lichess cloud: { cp, mate, depth, pv } with the score from White's side. */
const { spawn } = require("child_process");
const SF_PATH = process.env.STOCKFISH || "stockfish";
const MOVETIME = +process.env.MOVETIME || 1000;
let sf = null, buf = "", listener = null;
function startEngine() {
  if (sf) return;
  sf = spawn(SF_PATH, [], { stdio: ["pipe", "pipe", "inherit"] });
  sf.on("error", e => { console.log("Could not start Stockfish (" + e.message + "). Install it with: brew install stockfish"); process.exit(1); });
  sf.stdout.on("data", d => {
    buf += d;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (listener) listener(line); }
  });
  const threads = Math.max(1, require("os").cpus().length - 1);
  sf.stdin.write("uci\nsetoption name Threads value " + threads + "\nsetoption name Hash value 512\n");
}
const send = cmd => sf.stdin.write(cmd + "\n");
/* send a command and collect lines until one matches done */
function ask(cmd, done) {
  return new Promise(res => {
    const lines = [];
    listener = line => { lines.push(line); if (done(line)) { listener = null; res(lines); } };
    send(cmd);
  });
}
async function engine(fen) {
  const key = fen.split(" ").slice(0, 4).join(" ");
  if (("sf " + key) in cache) return cache["sf " + key];
  startEngine();
  await ask("isready", l => l === "readyok");
  send("position fen " + key + " 0 1");
  const lines = await ask("go movetime " + MOVETIME, l => l.startsWith("bestmove"));
  let best = null;
  for (const l of lines) {
    if (!l.startsWith("info ") || !/ score /.test(l) || / (lower|upper)bound/.test(l) || !/ pv /.test(l)) continue;
    const mp = l.match(/ multipv (\d+)/); if (mp && mp[1] !== "1") continue;
    const sc = l.match(/ score (cp|mate) (-?\d+)/), d = l.match(/ depth (\d+)/);
    best = { kind: sc[1], v: +sc[2], depth: +d[1], pv: l.split(" pv ")[1].trim().split(" ") };
  }
  let out = null;
  if (best && best.pv.length) {
    const sign = key.split(" ")[1] === "b" ? -1 : 1;      // Stockfish scores for the side to move
    out = best.kind === "cp" ? { cp: best.v * sign, depth: best.depth, pv: best.pv } : { mate: best.v * sign, depth: best.depth, pv: best.pv };
  }
  cache["sf " + key] = out;
  if (++dirty >= 20) saveCache();
  return out;
}

/* ---------- positions ---------- */
function boardAt(ucis) {
  const b = new ChessBoard(document.createElement("div"), { flipTurn: true });
  b.setPosition(START);
  ucis.forEach(u => b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined));
  return b;
}
const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
function material(b, white) {
  let s = 0;
  b.grid.flat().forEach(p => { if (p) s += (p === p.toUpperCase()) === white ? VALUE[p.toLowerCase()] : -VALUE[p.toLowerCase()]; });
  return s;
}
const fmtMove = (i, san) => (Math.floor(i / 2) + 1) + (i % 2 === 0 ? "." : "...") + san;
const pawns = cp => (cp / 100).toFixed(1);
const NAMES = { 1: "a pawn", 2: "two pawns", 3: "a piece", 4: "a piece and a pawn", 5: "a rook", 6: "a rook and a pawn", 8: "a rook and a piece", 9: "the queen" };

async function mistakesFor(id) {
  const spec = require(path.join(__dirname, "specs", id + ".js"));
  const SIDE = spec.side === "black" ? 1 : 0, ME = SIDE ? "Black" : "White", OPP = SIDE ? "White" : "Black";
  let gameData = null;
  try {
    const parts = [id + ".tree.json", id + ".json"].map(f => { try { return JSON.parse(fs.readFileSync(path.join(DATA, f), "utf8")); } catch (e) { return null; } }).filter(Boolean);
    if (parts.length) gameData = { lines: [].concat(...parts.map(p => p.lines)) };
  } catch (e) { /* none */ }
  const lines = specLines(spec, spec.useGameData === false ? null : gameData).map(s => ({ sans: s, mv: resolve(s, id) }));
  /* every position in the course with the opponent to move, and the moves the course already answers there */
  const covered = new Map();
  lines.forEach(L => L.mv.forEach((mv, i) => {
    if (i % 2 === SIDE || i >= MAX_PLY) return;
    const k = L.mv.slice(0, i).map(x => x.m).join(" ");
    if (!covered.has(k)) covered.set(k, { ucis: L.mv.slice(0, i).map(x => x.m), sans: L.sans.slice(0, i), moves: new Set() });
    covered.get(k).moves.add(mv.m);
  }));
  /* the position at the end of each line, when the student made the last move: the opponent is on their own */
  lines.forEach(L => {
    const n = L.mv.length;
    if (n === 0 || (n - 1) % 2 !== SIDE || n >= MAX_PLY + 2) return;
    const k = L.mv.map(x => x.m).join(" ");
    if (!covered.has(k)) covered.set(k, { ucis: L.mv.map(x => x.m), sans: L.sans.slice(), moves: new Set() });
  });
  /* candidates from Chess.com counts */
  const cands = [];
  for (const pos of covered.values()) {
    const ex = chesscom.explore(pos.ucis);
    if (ex.total < MIN_POS_GAMES) continue;
    ex.moves.forEach(m => {
      if (pos.moves.has(m.uci) || m.games < MIN_GAMES || m.games / ex.total < MIN_SHARE) return;
      cands.push({ pos, uci: m.uci, san: m.san, games: m.games, share: m.games / ex.total });
    });
  }
  /* the same mistake can be reached by several move orders: keep the most played */
  const seen = new Map();
  cands.sort((a, b) => b.games - a.games);
  const perPos = new Map();
  const found = [], why = { noEval: 0, fine: 0 };
  for (const c of cands) {
    const after = boardAt(c.pos.ucis.concat([c.uci]));
    const fenKey = KE.fenOf(after).split(" ").slice(0, 2).join(" ");
    if (seen.has(fenKey)) continue;
    seen.set(fenKey, true);
    const posKey = c.pos.ucis.join(" ");
    if ((perPos.get(posKey) || 0) >= 2) continue;
    const e1 = await engine(KE.fenOf(after));
    if (!e1 || !e1.pv.length) { why.noEval++; continue; }
    const mine = e => KE.score(e) * (SIDE ? -1 : 1);
    if (mine(e1) < MIN_EDGE) { why.fine++; continue; }
    const e0 = await engine(KE.fenOf(boardAt(c.pos.ucis)));
    if (!e0) { why.noEval++; continue; }
    if (mine(e1) - mine(e0) < MIN_LOSS) { why.fine++; continue; }
    /* the punishment: the engine line, ending on a student move */
    const b = boardAt(c.pos.ucis.concat([c.uci])), refute = [], refUci = [];
    for (const raw of e1.pv) {
      if (refute.length >= PV_PLIES) break;
      const u = KE.normUci(b, raw), a = { r: 8 - +u[1], c: "abcdefgh".indexOf(u[0]) };
      if (!b.grid[a.r][a.c] || !ChessBoard.legalMoves(b.grid, a.r, a.c, b.state()).includes(u.slice(2, 4))) break;
      refute.push(KE.san(b, u)); refUci.push(u);
      b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined);
      if (b.status().over) break;
    }
    while (refute.length && refute.length % 2 === 0) { refute.pop(); refUci.pop(); }   // end on the student's move
    if (!refute.length) continue;
    /* what the punishment wins: material after the engine line (a little further, so recaptures count) */
    const deep = boardAt(c.pos.ucis.concat([c.uci]));
    const deepLine = [], gains = [], base = material(boardAt(c.pos.ucis.concat([c.uci])), !SIDE);
    for (const raw of e1.pv.slice(0, 8)) {
      const u = KE.normUci(deep, raw), a = { r: 8 - +u[1], c: "abcdefgh".indexOf(u[0]) };
      if (!deep.grid[a.r][a.c] || !ChessBoard.legalMoves(deep.grid, a.r, a.c, deep.state()).includes(u.slice(2, 4))) break;
      deep.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined); deepLine.push(u);
      gains.push(material(deep, !SIDE) - base);
      if (deep.status().over) break;
    }
    /* only claim what is still won after the next reply, so a half-finished trade does not count */
    const gain = gains.length >= 2 ? Math.min(gains[gains.length - 1], gains[gains.length - 2]) : (gains[0] || 0);
    /* and only when the engine score agrees: a won rook with a score of +1.2 is a half-finished trade */
    const claim = gain >= 1 && (e1.mate != null || gain * 100 <= mine(e1) + 100) ? gain : 0;
    const ply = c.pos.ucis.length;
    perPos.set(posKey, (perPos.get(posKey) || 0) + 1);
    found.push({
      path: c.pos.sans.concat([c.san]), refute,
      games: c.games, share: +c.share.toFixed(3),
      before: e0.mate != null ? null : mine(e0), after: e1.mate != null ? null : mine(e1),
      mate: e1.mate != null ? Math.abs(e1.mate) : null, gain: claim,
      notes: {
        mistake: "Club players on Chess.com (rated 1000-2200) play " + fmtMove(ply, c.san) + " in " + Math.round(c.share * 100) + "% of " +
          "their games here (" + c.games + " games), but it is a mistake." + (e1.mate != null ? " It allows a forced mate." : " The engine now gives you +" + pawns(mine(e1)) + "."),
        first: fmtMove(ply + 1, refute[0]) + " punishes it." + (e1.mate != null && mine(e1) > 0 ? " It starts a forced mate." : claim >= 1 ? " With best play you win " + (NAMES[claim] || claim + " points of material") + "." : " Play on accurately and the advantage stays with you.")
      }
    });
    if (found.length >= MAX_MISTAKES) break;
  }
  saveCache();
  const file = path.join(DATA, id + ".mistakes.json");
  if (found.length) fs.writeFileSync(file, JSON.stringify({ source: "Chess.com games (1000-2200) and Stockfish 19", built: new Date().toISOString().slice(0, 10), mistakes: found }, null, 1));
  else if (fs.existsSync(file)) fs.unlinkSync(file);
  console.log(id + ": " + covered.size + " positions, " + cands.length + " candidates (" + why.noEval + " unknown to the engine, " + why.fine + " not mistakes), " + found.length + " mistakes" + found.map(f => "\n    " + f.path.map((s, i) => fmtMove(i, s)).slice(-2).join(" ") + "? (" + Math.round(f.share * 100) + "%, " + f.games + " games) " + f.refute.join(" ") + "  " + (f.mate ? "mate" : "+" + pawns(f.after)) + (f.gain ? ", wins " + f.gain : "")).join(""));
}

(async () => {
  let ids = process.argv.slice(2);
  if (ids[0] === "--all") ids = fs.readdirSync(path.join(__dirname, "specs")).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
  if (!chesscom.available()) { console.log("No Chess.com index: run tools/chesscom-index.js first."); process.exitCode = 1; return; }
  let failed = 0;
  for (const id of ids) {
    try { await mistakesFor(id); } catch (e) { failed++; saveCache(); console.log(id + ": FAILED " + e.message + (process.env.DEBUG ? "\n" + e.stack : "")); }
  }
  saveCache();
  if (sf) send("quit");
  process.exitCode = failed ? 1 : 0;
})();
