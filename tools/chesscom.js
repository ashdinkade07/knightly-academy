"use strict";
/* Chess.com move counts, read from tools/data/chesscom/index.json (made by chesscom-index.js).
   explore(ucis) answers like the Lichess explorer: { total, opening: null, moves: [{ uci, san, games, white, draws, black }] }
   for the position after the moves, so move orders that reach the same position count together.
   available() is false when no index has been built, and the course scripts then use master games only. */
const fs = require("fs"), path = require("path");
const FILE = path.join(__dirname, "data", "chesscom", "index.json");
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
let IDX = null;
function load() {
  if (IDX !== null) return IDX;
  try { IDX = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) { IDX = false; }
  return IDX;
}
/* piece placement and side to move, like the first two fields of a FEN */
function key(grid, ply) {
  return grid.map(r => { let s = "", e = 0; for (const p of r) { if (p) { if (e) s += e; e = 0; s += p; } else e++; } return s + (e || ""); }).join("/") + (ply % 2 ? " b" : " w");
}
function keyOf(ucis) {
  const b = new ChessBoard(document.createElement("div"), { flipTurn: true }); b.setPosition(START);
  ucis.forEach(u => b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined));
  return key(b.grid, ucis.length);
}
module.exports = {
  key, START,
  available: () => !!load(),
  meta: () => (load() || {}).meta,
  explore(ucis) {
    const idx = load();
    const rows = (idx && idx.pos[keyOf(ucis)]) || [];
    const moves = rows.map(([uci, san, w, d, b]) => ({ uci, san, games: w + d + b, white: w, draws: d, black: b, opening: null }));
    return { total: moves.reduce((a, m) => a + m.games, 0), opening: null, moves };
  }
};
