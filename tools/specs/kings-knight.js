/* The King's Knight Opening: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "kings-knight",
 "title": "The King's Knight Opening",
 "catalog": "King's Knight Opening",
 "side": "white",
 "art": "2.Nf3",
 "blurb": "A flexible start to 1.e4 e5 2.Nf3 that handles the most common replies.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 e5 Nf3"
  ],
  "prefer": [
   "Bc4",
   "c3",
   "d4",
   "Nxe5",
   "d3",
   "O-O"
  ],
  "depth": 12,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 24,
  "minGames": 30,
  "branchShare": 0.07,
  "branchGames": 80
 },
 "intro": "After 1.e4 e5 2.Nf3 you attack the e5 pawn at once. Most players defend it with ...Nc6, and then the bishop goes to c4, aiming at f7. This course also shows what to do against the Petrov (...Nf6), the Philidor (...d6) and the other replies you will meet.",
 "sanNotes": {
  "Nf3": "Develop the knight and attack the e5 pawn.",
  "Bc4": "Put the bishop on c4. It aims at f7, the weakest square near Black's king.",
  "c3": "Prepare d4 with pawn support.",
  "O-O": "Castle and get your king safe.",
  "Nc3": "Develop the knight."
 }
};
