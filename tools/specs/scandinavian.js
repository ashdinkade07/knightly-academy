/* The Scandinavian Defense: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "scandinavian",
 "title": "The Scandinavian Defense",
 "catalog": "The Scandinavian Defense",
 "side": "black",
 "art": "1...d5",
 "blurb": "1...d5: hit e4 at once, take back with the queen and set up quickly with ...Qa5, ...Nf6 and ...c6.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 d5"
  ],
  "prefer": [
   "Qxd5",
   "Qa5",
   "Nf6",
   "c6",
   "Bf5"
  ],
  "depth": 14,
  "branchDepth": 12,
  "maxBranches": 4,
  "maxLines": 28,
  "minGames": 30,
  "branchShare": 0.05,
  "branchGames": 80
 },
 "intro": "The Scandinavian: you hit e4 on move one. After the trade you take back with the queen. She moves again when White plays Nc3, but you get a simple, solid setup with ...Qa5, ...Nf6, ...c6 and ...Bf5.",
 "sanNotes": {
  "d5": "Hit e4 right away.",
  "Qxd5": "Take back with the queen.",
  "Qa5": "The queen goes to a5. She pins the knight and stays safe.",
  "Qd6": "The queen goes to d6, safe from attack.",
  "Nf6": "Develop the knight.",
  "c6": "Give the queen a retreat square and hold the centre.",
  "Bf5": "Develop the bishop outside the pawn chain.",
  "Bg4": "Pin the knight.",
  "e6": "Solid: open the other bishop.",
  "Nbd7": "Develop the other knight."
 }
};
