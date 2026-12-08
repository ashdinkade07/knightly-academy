/* The Kalashnikov Sicilian: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "kalashnikov",
 "title": "The Kalashnikov Sicilian",
 "catalog": "The Kalashnikov Sicilian",
 "side": "black",
 "art": "4...e5",
 "blurb": "A fighting Sicilian with ...e5 and ...d6: kick the knight away and take space.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 d6"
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
 "intro": "The Kalashnikov: you play ...e5 against the knight on d4, and after Nb5 ...d6 you hold the centre. The d5 square is weak, but your pieces are active.",
 "sanNotes": {
  "e5": "Kick the knight from d4.",
  "d6": "Stop Nd6+ and hold e5.",
  "a6": "Kick the knight from b5.",
  "Nf6": "Develop the knight.",
  "Be7": "Develop the bishop.",
  "O-O": "Castle.",
  "Be6": "Fight for d5.",
  "b5": "Gain space and push the knight away."
 }
};
