/* The Center Game: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "center-game",
 "title": "The Center Game",
 "catalog": "The Center Game",
 "side": "white",
 "art": "3.Qxd4",
 "blurb": "2.d4 and 3.Qxd4: bring the queen out early, castle queenside and attack.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 e5 d4 exd4 Qxd4"
  ],
  "prefer": [
   "Qe3",
   "Nc3",
   "Bd2",
   "O-O-O"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 10,
  "branchShare": 0.05,
  "branchGames": 25
 },
 "intro": "The Center Game: you open the centre and take back with the queen. She has to move again after ...Nc6, but you develop quickly, castle queenside and go for an attack.",
 "sanNotes": {
  "d4": "Open the centre.",
  "Qxd4": "Take back with the queen.",
  "Qe3": "The queen steps to e3, out of the knight's reach.",
  "Nc3": "Develop the knight.",
  "Bd2": "Develop and prepare to castle queenside.",
  "O-O-O": "Castle queenside. Now the rook is on the d-file.",
  "Bc4": "Develop the bishop.",
  "f3": "Guard e4."
 }
};
