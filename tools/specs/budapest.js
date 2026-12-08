/* The Budapest Gambit: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "budapest",
 "title": "The Budapest Gambit",
 "catalog": "Budapest Gambit",
 "side": "black",
 "art": "2...e5!?",
 "blurb": "A counterpunch to 1.d4 with a handful of quick traps.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 Nf6 c4 e5"
  ],
  "prefer": [
   "Ng4",
   "Bb4+",
   "Nc6",
   "Qe7",
   "Ngxe5",
   "Bc5",
   "d6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 24,
  "minGames": 20,
  "branchShare": 0.05,
  "branchGames": 30,
  "onlineShare": 0.12,
  "onlineGames": 60
 },
 "intro": "The Budapest Gambit: after 1.d4 Nf6 2.c4 you push ...e5 and offer a pawn. If White takes, ...Ng4 goes after the e5 pawn, and your pieces come out fast with ...Nc6 and ...Bb4+. White has to be careful, because there are traps.",
 "sanNotes": {
  "e5": "Offer a pawn to open lines for your pieces.",
  "Ng4": "Attack the e5 pawn. You plan to win it back.",
  "Bb4+": "Check, and develop the bishop with tempo.",
  "Ngxe5": "Win the pawn back."
 }
};
