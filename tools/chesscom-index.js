"use strict";
/* Turns the Chess.com games from chesscom-games.js into move counts for every position in the first MAX_PLY half-moves.
   Only games where both players are rated RATING_LO..RATING_HI count, so the numbers describe everyday club play.
   Positions reached in fewer than MIN_GAMES games are left out to keep the file small.
   Writes tools/data/chesscom/index.json: { meta, pos: { "<placement> <side>": [[uci, san, whiteWins, draws, blackWins], ...] } }
   Big samples are counted in several passes (SHARDS, about one per 200,000 games): each pass keeps only the positions
   whose key falls in its slice, so memory stays bounded and the counts stay exact.
   Usage: node --max-old-space-size=12288 tools/chesscom-index.js */
const fs = require("fs"), path = require("path"), readline = require("readline");
const realTimeout = setTimeout;
require("./build-course.js");
global.setTimeout = realTimeout;
const { key, START } = require("./chesscom.js");
const DIR = path.join(__dirname, "data", "chesscom");
const RATING_LO = 1000, RATING_HI = 2200, MAX_PLY = 30, MIN_GAMES = 8;
const FILES = "abcdefgh";

/* play SAN moves on a board; stops at the first move it cannot read */
function play(sans, visit) {
  const b = new ChessBoard(document.createElement("div"), { flipTurn: true }); b.setPosition(START);
  for (let i = 0; i < sans.length && i < MAX_PLY; i++) {
    const san = sans[i], white = i % 2 === 0, c0 = san.replace(/[+#!?]/g, "");
    let from, to, promo = "";
    if (c0 === "O-O" || c0 === "O-O-O") { const r = white ? "1" : "8"; from = "e" + r; to = (c0 === "O-O" ? "g" : "c") + r; }
    else {
      const m = c0.match(/^([NBRQK])?([a-h])?([1-8])?x?([a-h][1-8])(=?[NBRQ])?$/);
      if (!m) return;
      const piece = m[1] || "P"; to = m[4]; promo = m[5] ? m[5].replace("=", "").toLowerCase() : "";
      const want = white ? piece : piece.toLowerCase(), st = b.state(), cands = [];
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        if (b.grid[r][c] !== want) continue;
        const sq = FILES[c] + (8 - r);
        if (m[2] && m[2] !== sq[0]) continue; if (m[3] && m[3] !== sq[1]) continue;
        if (ChessBoard.legalMoves(b.grid, r, c, st).includes(to)) cands.push(sq);
      }
      if (cands.length !== 1) return;
      from = cands[0];
    }
    visit(key(b.grid, i), from + to + promo, san);
    b.move(from, to, promo || undefined);
  }
}

/* FNV-1a hash of a position key, to split positions between passes */
function slice(k, n) {
  let h = 2166136261;
  for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % n;
}

(async () => {
  const file = path.join(DIR, "games.ndjson");
  const SHARDS = +process.env.SHARDS || Math.max(1, Math.ceil(fs.statSync(file).size / 45e6));
  const out = {};
  let games = 0, skipped = 0, first = Infinity, last = 0, seen = 0;
  for (let s = 0; s < SHARDS; s++) {
    const pos = new Map();
    games = 0; skipped = 0;
    const rl = readline.createInterface({ input: fs.createReadStream(file) });
    for await (const line of rl) {
      if (!line) continue;
      let g; try { g = JSON.parse(line); } catch (e) { continue; }
      if (g.w < RATING_LO || g.w > RATING_HI || g.b < RATING_LO || g.b > RATING_HI) { skipped++; continue; }
      games++; first = Math.min(first, g.t); last = Math.max(last, g.t);
      const res = g.r === 1 ? 2 : g.r === 0 ? 4 : 3;           // slot for white win / draw / black win
      play(g.m.split(" "), (k, uci, san) => {
        if (SHARDS > 1 && slice(k, SHARDS) !== s) return;
        let p = pos.get(k); if (!p) pos.set(k, p = {});
        const e = p[uci] || (p[uci] = [uci, san.replace(/[!?]/g, ""), 0, 0, 0]);
        e[res]++;
      });
      if (games % 100000 === 0) console.log("pass " + (s + 1) + "/" + SHARDS + ": " + games + " games, " + pos.size + " positions");
    }
    seen += pos.size;
    for (const [k, p] of pos) {
      const rows = Object.values(p);
      const n = rows.reduce((a, e) => a + e[2] + e[3] + e[4], 0);
      if (n < MIN_GAMES) continue;
      out[k] = rows.filter(e => e[2] + e[3] + e[4] >= 2).sort((a, b) => (b[2] + b[3] + b[4]) - (a[2] + a[3] + a[4]));
    }
  }
  const pos = { size: seen };
  const day = t => new Date(t * 1000).toISOString().slice(0, 10);
  const meta = { source: "Chess.com public games (api.chess.com/pub)", games, ratings: RATING_LO + "-" + RATING_HI, speeds: "blitz, rapid and daily", from: day(first), to: day(last), built: new Date().toISOString().slice(0, 10) };
  fs.writeFileSync(path.join(DIR, "index.json"), JSON.stringify({ meta, pos: out }));
  console.log("index: " + games + " games (" + skipped + " outside the ratings), " + Object.keys(out).length + " positions kept of " + pos.size);
})();
