/* 1.e4 Repertoire: Open Games: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "open-games",
 "title": "1.e4 Repertoire: Open Games",
 "catalog": "1.e4 Repertoire: Open Games",
 "side": "white",
 "art": "1.e4 e5",
 "blurb": "A complete plan against 1.e4 e5, built from the openings above.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 e5"
  ],
  "prefer": [
   "Nf3",
   "Bb5",
   "Ba4",
   "O-O",
   "Re1",
   "Nxe5",
   "d4",
   "Bc4"
  ],
  "depth": 14,
  "branchDepth": 8,
  "maxBranches": 4,
  "maxLines": 28,
  "minGames": 30,
  "branchShare": 0.07,
  "branchGames": 80
 },
 "intro": "A full repertoire against 1...e5, built around the Ruy Lopez: 2.Nf3 and 3.Bb5. You also get answers to the Petrov, the Philidor and Black's other second moves, so every common reply is covered.",
 "sanNotes": {
  "Nf3": "Bring the knight to f3, its best square.",
  "Bb5": "Attack the knight that defends e5.",
  "Ba4": "Keep the bishop on the a4-e8 diagonal.",
  "O-O": "Castle and get your king safe.",
  "Re1": "Put the rook on the e-file, where the centre will open."
 },
 "notes": {
  "e4 e5 Nf3": "Develop the knight and attack the e5 pawn."
 }
};
