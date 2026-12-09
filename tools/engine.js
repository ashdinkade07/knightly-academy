"use strict";
/* A small wrapper around Stockfish on this computer (brew install stockfish).
   analyse(fen, ms, only) -> { cp, mate, best, pv } with the score from the side to move's point of view.
   `only` (a move such as "e2e4") searches just that move, so its score can be compared with the best move.
   Answers are cached in tools/data/puzzle-engine-cache.json. THREADS (default 4) and STOCKFISH (path) can be set. */
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const FILE = path.join(__dirname, "data", "puzzle-engine-cache.json");
let cache = {}; try { cache = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) { /* first run */ }
let dirty = 0;
const save = () => { if (dirty) { fs.writeFileSync(FILE, JSON.stringify(cache)); dirty = 0; } };
let sf = null, buf = "", listener = null;
function start() {
  if (sf) return;
  sf = spawn(process.env.STOCKFISH || "stockfish", [], { stdio: ["pipe", "pipe", "inherit"] });
  sf.on("error", e => { console.log("Could not start Stockfish (" + e.message + "). Install it with: brew install stockfish"); process.exit(1); });
  sf.stdout.on("data", d => {
    buf += d;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (listener) listener(line); }
  });
  sf.stdin.write("uci\nsetoption name Threads value " + (+process.env.THREADS || 4) + "\nsetoption name Hash value 256\n");
}
function ask(cmd, done) {
  return new Promise(res => {
    const lines = [];
    listener = line => { lines.push(line); if (done(line)) { listener = null; res(lines); } };
    sf.stdin.write(cmd + "\n");
  });
}
async function analyse(fen, ms, only) {
  const key = fen.split(" ").slice(0, 4).join(" ") + "|" + ms + "|" + (only || "");
  if (cache[key]) return cache[key];
  start();
  await ask("isready", l => l === "readyok");
  sf.stdin.write("position fen " + fen + "\n");
  const lines = await ask("go movetime " + ms + (only ? " searchmoves " + only : ""), l => l.startsWith("bestmove"));
  let info = null;
  for (const l of lines) if (l.startsWith("info") && / score /.test(l) && / pv /.test(l)) info = l;
  const out = { cp: null, mate: null, best: lines[lines.length - 1].split(" ")[1], pv: [] };
  if (info) {
    const m = info.match(/score (cp|mate) (-?\d+)/);
    if (m) { if (m[1] === "cp") out.cp = +m[2]; else out.mate = +m[2]; }
    out.pv = info.split(" pv ")[1].trim().split(" ");
  }
  cache[key] = out;
  if (++dirty >= 25) save();
  return out;
}
/* one number for comparing scores: mates count as huge */
const value = a => a.mate != null ? (a.mate > 0 ? 100000 - a.mate : -100000 - a.mate) : a.cp;
function quit() { save(); if (sf) { sf.stdin.write("quit\n"); sf = null; } }
module.exports = { analyse, value, save, quit };
