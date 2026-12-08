/* Alekhine's Defense: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "alekhine",
 "title": "Alekhine's Defense",
 "catalog": "Alekhine's Defense",
 "side": "black",
 "art": "1...Nf6",
 "blurb": "1...Nf6: invite White's pawns forward, then attack the big centre.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 Nf6"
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
 "intro": "Alekhine's Defence: you put the knight on f6 at once and let White chase it with pawns. White gets a big centre, and your plan is to attack it before it can be supported.",
 "sanNotes": {
  "Nf6": "Attack e4 at once.",
  "Nd5": "Hop to d5.",
  "d6": "Hit White's pawn on e5.",
  "Nb6": "Retreat to b6, where the knight hits c4.",
  "Bg4": "Pin the knight that defends d4.",
  "g6": "Prepare ...Bg7 on the long diagonal.",
  "Bg7": "The bishop presses on d4 and e5.",
  "dxe5": "Take on e5.",
  "e6": "Solid: open the bishop.",
  "Nc6": "Pile up on the centre.",
  "c6": "Give the knight on d5 support."
 }
};
