/* The Ponziani: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "ponziani",
 "title": "The Ponziani",
 "catalog": "The Ponziani",
 "side": "white",
 "art": "3.c3",
 "blurb": "3.c3: prepare d4 and build the centre. An old idea that sets problems for unprepared players.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 e5 Nf3 Nc6 c3"
  ],
  "prefer": [],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 22,
  "minGames": 20,
  "branchShare": 0.06,
  "branchGames": 40
 },
 "intro": "The Ponziani: c3 on move three prepares d4 with a pawn. Black's main answers are ...Nf6 and ...d5, both hitting e4 at once.",
 "sanNotes": {
  "c3": "Prepare d4.",
  "d4": "Strike the centre.",
  "e5": "Kick the knight away.",
  "cxd4": "Take back with the pawn to keep a big centre.",
  "Bb5": "Pin the knight.",
  "Qa4": "Pin the knight on c6 and hit e4's attacker.",
  "Bd3": "Develop and guard e4.",
  "O-O": "Castle.",
  "Nbd2": "Develop the knight."
 }
};
