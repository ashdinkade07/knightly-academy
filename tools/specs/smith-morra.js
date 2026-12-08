/* The Smith-Morra Gambit: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "smith-morra",
 "title": "The Smith-Morra Gambit",
 "catalog": "The Smith-Morra Gambit",
 "side": "white",
 "art": "3.c3",
 "blurb": "Give a pawn against the Sicilian with 3.c3 for fast development and open lines.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c5 d4 cxd4 c3"
  ],
  "prefer": [
   "Nxc3",
   "Nf3",
   "Bc4",
   "O-O",
   "Qe2"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 15,
  "branchShare": 0.08,
  "branchGames": 60
 },
 "intro": "The Smith-Morra Gambit: against the Sicilian you offer a pawn with c3. If Black takes, you recapture with the knight and get a big lead in development with open files for your rooks.",
 "sanNotes": {
  "c3": "Offer the pawn.",
  "Nxc3": "Take back with the knight. You are a pawn down but far ahead in development.",
  "Nf3": "Develop the knight.",
  "Bc4": "Aim the bishop at f7.",
  "O-O": "Castle and get the rooks ready.",
  "Qe2": "The queen leaves d1 so a rook can come to d1.",
  "Rd1": "The rook goes to the open d-file.",
  "e5": "Push the pawn and open lines.",
  "cxd4": "Take back and keep a strong centre."
 }
};
