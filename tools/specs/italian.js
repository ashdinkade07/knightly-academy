/* The Italian Game: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "italian",
 "title": "The Italian Game",
 "catalog": "The Italian Game",
 "side": "white",
 "art": "3.Bc4",
 "blurb": "3.Bc4 with the aggressive c3 and d4 plan. See how to meet ...Bc5, the Two Knights and Black's other replies.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 e5 Nf3 Nc6 Bc4"
  ],
  "prefer": [
   "c3",
   "d4"
  ],
  "depth": 14,
  "branchDepth": 12,
  "maxBranches": 4,
  "maxLines": 28,
  "minGames": 30,
  "branchShare": 0.05,
  "branchGames": 80
 },
 "intro": "The Italian: the bishop goes to c4 and aims at f7, Black's weakest square. In this course White plays the active plan of c3 and d4, building a big centre whenever Black allows it.",
 "sanNotes": {
  "Bc4": "Put the bishop on c4, aiming at f7.",
  "c3": "Prepare d4 with a pawn so you can take back with a pawn.",
  "d4": "Hit the centre.",
  "O-O": "Castle and connect your rooks.",
  "d3": "Hold e4 calmly.",
  "cxd4": "Take back with the pawn to build a big centre.",
  "e5": "Gain space and kick the knight.",
  "Re1": "Bring the rook to the e-file.",
  "Nbd2": "Develop the knight, heading for f1 and g3.",
  "a4": "Grab space on the queenside.",
  "h3": "Stop a pin on g4.",
  "Ng5": "Jump at f7.",
  "Nc3": "Develop the knight."
 }
};
