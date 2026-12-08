/* The Alapin Sicilian: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "alapin",
 "title": "The Alapin Sicilian",
 "catalog": "The Alapin Sicilian",
 "side": "white",
 "art": "2.c3",
 "blurb": "2.c3 against the Sicilian: build a centre with d4 and avoid Black's sharpest lines.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c5 c3"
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
 "intro": "The Alapin: you answer the Sicilian with c3 to prepare d4. Black's two main replies hit e4 at once, ...Nf6 or ...d5, and this course covers both.",
 "sanNotes": {
  "c3": "Prepare d4.",
  "d4": "Take the centre.",
  "e5": "Kick the knight away.",
  "exd5": "Take the pawn.",
  "Nf3": "Develop the knight.",
  "cxd4": "Take back with the pawn and keep a big centre.",
  "Bc4": "Develop the bishop with a hit on the piece on d5.",
  "Be2": "Develop and get ready to castle.",
  "Bd3": "Develop the bishop.",
  "O-O": "Castle.",
  "Na3": "The knight heads for c2 or b5."
 }
};
