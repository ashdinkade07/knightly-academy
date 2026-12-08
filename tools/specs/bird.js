/* The Bird Opening: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "bird",
 "title": "The Bird Opening",
 "catalog": "The Bird Opening",
 "side": "white",
 "art": "1.f4",
 "blurb": "1.f4: grab e5, fianchetto or build a Stonewall, and know how to meet From's Gambit.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "f4"
  ],
  "prefer": [],
  "depth": 14,
  "branchDepth": 8,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "The Bird: 1.f4 controls e5 and sets up a kingside attack. It is a Dutch Defence with an extra move. Black's main replies are ...d5, ...Nf6 and From's Gambit with ...e5.",
 "sanNotes": {
  "f4": "Take control of e5.",
  "Nf3": "Develop the knight and guard e5.",
  "e3": "Open the bishop and support d4.",
  "b3": "Prepare to put the bishop on b2.",
  "Bb2": "The bishop aims down the long diagonal at the kingside.",
  "g3": "Prepare to fianchetto the bishop.",
  "Bg2": "The bishop takes the long diagonal.",
  "Be2": "Develop and get ready to castle.",
  "O-O": "Castle.",
  "d3": "Hold e4.",
  "fxe5": "Take the pawn."
 }
};
