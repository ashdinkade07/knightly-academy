/* The Queen's Gambit Declined: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "qgd",
 "title": "The Queen's Gambit Declined",
 "catalog": "The Queen's Gambit Declined",
 "side": "black",
 "art": "2...e6",
 "blurb": "2...e6: the solid answer to the Queen's Gambit. Hold d5, castle and free your game with ...c5 or ...e5.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 d5 c4 e6"
  ],
  "prefer": [
   "Nf6",
   "Be7",
   "O-O",
   "h6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "The Queen's Gambit Declined: you keep a pawn on d5 with ...e6. It is one of the most solid openings in chess. Develop with ...Nf6, ...Be7 and castle, then free your position later.",
 "sanNotes": {
  "e6": "Support d5.",
  "Nf6": "Develop the knight.",
  "Be7": "Develop the bishop and prepare to castle.",
  "O-O": "Castle.",
  "h6": "Ask the bishop on g5 what it wants.",
  "b6": "Prepare ...Bb7.",
  "Nbd7": "Develop the knight.",
  "c6": "Hold d5.",
  "dxc4": "Take on c4 when it helps your development.",
  "c5": "Hit the centre.",
  "Bb4": "Pin the knight on c3.",
  "Nxd5": "Take back with the knight."
 }
};
