/* Caro-Kann Bonus Lines: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "caro-kann-bonus",
 "mergedInto": "caro-kann",
 "title": "Caro-Kann Bonus Lines",
 "catalog": "Caro-Kann Bonus Lines",
 "side": "black",
 "art": "1...c6",
 "blurb": "Extra variations to widen your Caro-Kann repertoire.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c6 Nc3 d5 Nf3",
   "e4 c6 Nf3 d5 Nc3",
   "e4 c6 c4",
   "e4 c6 d3",
   "e4 c6 d4 d5 Nd2"
  ],
  "prefer": [
   "Bg4",
   "d5",
   "Nf6",
   "e5",
   "Bxf3",
   "dxe4",
   "Nd7",
   "cxd5",
   "e6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.07,
  "branchGames": 80
 },
 "intro": "The main Caro-Kann course covers the Advance, the Exchange, 3.Nc3 and the Fantasy. These bonus lines fill the gaps: the Two Knights, 2.c4, the quiet 2.d3 setup and 3.Nd2. In most of them the plan is the same: ...d5, develop the light-squared bishop, then ...e6.",
 "sanNotes": {
  "Bg4": "Pin the knight. Trading it for the bishop is often fine here.",
  "Bxf3": "Take the knight. White's queen recaptures and the light squares are yours."
 }
};
