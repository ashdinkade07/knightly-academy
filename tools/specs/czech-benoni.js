/* The Czech Benoni: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "czech-benoni",
 "title": "The Czech Benoni",
 "catalog": "The Czech Benoni",
 "side": "black",
 "art": "3...e5",
 "blurb": "...c5 and ...e5 lock the centre. A solid, slow setup with a plan of ...f5 or ...b5.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 Nf6 c4 c5 d5 e5"
  ],
  "prefer": [
   "d6",
   "Be7",
   "O-O",
   "Nbd7",
   "Ne8",
   "g6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 5,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "The Czech Benoni: with ...c5 and ...e5 you close the centre. The position is quiet and solid. Your plans are ...f5 on the kingside or ...a6 and ...b5 on the queenside.",
 "sanNotes": {
  "e5": "Close the centre.",
  "d6": "Fix the pawn chain.",
  "Be7": "Develop the bishop.",
  "O-O": "Castle.",
  "Nbd7": "Develop the knight towards f6 and e8.",
  "Ne8": "The knight makes room for ...f5.",
  "g6": "Prepare ...Bg7 or ...f5.",
  "Na6": "The knight heads for c7.",
  "a6": "Prepare ...b5."
 }
};
