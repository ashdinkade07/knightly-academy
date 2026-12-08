/* The Queen's Gambit Accepted: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "qga",
 "title": "The Queen's Gambit Accepted",
 "catalog": "The Queen's Gambit Accepted",
 "side": "black",
 "art": "2...dxc4",
 "blurb": "Take the c4 pawn, then give it back at the right time with ...e6, ...c5 and fast development.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 d5 c4 dxc4"
  ],
  "prefer": [
   "Nf6",
   "e6",
   "c5",
   "a6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "The Queen's Gambit Accepted: you take on c4, but you do not try to keep the pawn. You use the time to develop and hit the centre with ...c5, ...e6 and ...Nf6.",
 "sanNotes": {
  "dxc4": "Take the pawn.",
  "Nf6": "Develop the knight.",
  "e6": "Open the bishop and support ...c5.",
  "c5": "Hit the centre.",
  "a6": "Prepare ...b5 and keep a piece off b5.",
  "e5": "Hit the centre with the e-pawn.",
  "cxd4": "Trade in the centre.",
  "b5": "Gain space on the queenside.",
  "Nc6": "Develop and pressure d4.",
  "Be7": "Develop the bishop and prepare to castle.",
  "O-O": "Castle."
 }
};
