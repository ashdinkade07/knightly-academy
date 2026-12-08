/* Owen's Defense: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "owen",
 "title": "Owen's Defense",
 "catalog": "Owen's Defense",
 "side": "black",
 "art": "1...b6",
 "blurb": "1...b6 and ...Bb7: aim the bishop at e4 and play flexibly.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 b6"
  ],
  "prefer": [
   "Bb7",
   "e6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 15,
  "branchShare": 0.08,
  "branchGames": 60
 },
 "intro": "Owen's Defence: you fianchetto the queen's bishop at once and point it at e4. Then ...e6 and ...c5 hit the centre. It is offbeat and takes White out of their preparation.",
 "sanNotes": {
  "b6": "Prepare ...Bb7.",
  "Bb7": "The bishop hits e4.",
  "e6": "Open the other bishop and prepare ...c5 or ...Bb4.",
  "c5": "Hit d4.",
  "Nf6": "Attack e4 again.",
  "Bb4": "Pin the knight that guards e4.",
  "d6": "Hold e5."
 }
};
