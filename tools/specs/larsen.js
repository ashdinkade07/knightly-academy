/* Larsen's Opening: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "larsen",
 "title": "Larsen's Opening",
 "catalog": "Larsen's Opening",
 "side": "white",
 "art": "1.b3",
 "blurb": "1.b3 and Bb2: aim the bishop down the long diagonal and play a flexible setup.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "b3"
  ],
  "prefer": [
   "Bb2"
  ],
  "depth": 14,
  "branchDepth": 8,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "Larsen's Opening: 1.b3 puts the bishop on b2, where it aims at e5 and Black's kingside. You play e3, Nf3 and a light setup and react to Black's centre.",
 "sanNotes": {
  "b3": "Prepare Bb2.",
  "Bb2": "The bishop takes the long diagonal.",
  "e3": "Open the other bishop and support the centre.",
  "Nf3": "Develop the knight.",
  "Bb5": "Pin the knight on c6 so ...e5 is weaker.",
  "c4": "Hit the centre from the side.",
  "Be2": "Develop and prepare to castle.",
  "d4": "Take the centre."
 }
};
