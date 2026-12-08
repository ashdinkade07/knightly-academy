/* The Scotch Game: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "scotch",
 "title": "The Scotch Game",
 "catalog": "The Scotch Game",
 "side": "white",
 "art": "3.d4",
 "blurb": "Open the centre at once with 3.d4. Learn the main answers 4...Nf6 and 4...Bc5, with the lines masters play most.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 e5 Nf3 Nc6 d4 exd4 Nxd4"
  ],
  "prefer": [],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "The Scotch: instead of slow moves, you hit the centre with d4 on move three and take back with the knight. Your pieces come out fast and the position opens. Black's main answers are ...Nf6 and ...Bc5, and the course covers both.",
 "sanNotes": {
  "d4": "Strike the centre straight away.",
  "Nxd4": "Take back with the knight. It sits in the centre and eyes c6 and f5.",
  "Nxc6": "Trade on c6. Black's pawns are pulled out of shape.",
  "e5": "Push the pawn and kick the knight away.",
  "Qe2": "Guard the e5 pawn and face Black's queen on the e-file.",
  "c4": "Kick the knight from d5.",
  "Be3": "Develop and guard the knight on d4.",
  "c3": "Support the knight on d4.",
  "Bc4": "Bring the bishop to its active diagonal.",
  "Nc3": "Develop the knight.",
  "O-O": "Castle and connect your rooks.",
  "b3": "Guard c4 and open the b2 square for the bishop.",
  "Nb3": "Step back with the knight and hit the bishop.",
  "Be2": "Develop the bishop and get ready to castle."
 }
};
