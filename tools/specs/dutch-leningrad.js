/* Dutch Defense: Leningrad: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "dutch-leningrad",
 "title": "Dutch Defense: Leningrad",
 "catalog": "Dutch Defense: Leningrad",
 "side": "black",
 "art": "...g6",
 "blurb": "A dynamic fianchetto against 1.d4 with chances to attack.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 f5"
  ],
  "prefer": [
   "Nf6",
   "g6",
   "Bg7",
   "O-O",
   "d6",
   "Qe8",
   "Nc6",
   "c6",
   "a5"
  ],
  "depth": 16,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 24,
  "minGames": 30,
  "branchShare": 0.07,
  "branchGames": 80
 },
 "intro": "The Leningrad Dutch: ...f5, ...Nf6, ...g6, ...Bg7 and ...d6. The bishop on g7 and the pawn on f5 work together against the e4 square and the long diagonal. Later you aim for ...e5 or a kingside attack.",
 "sanNotes": {
  "f5": "Grab the e4 square with the f-pawn.",
  "g6": "Prepare to put the bishop on g7.",
  "Bg7": "The bishop on the long diagonal is the key piece of the Leningrad.",
  "d6": "Support ...e5 later.",
  "O-O": "Castle and get your king safe.",
  "Qe8": "The queen heads for h5 or f7 and supports ...e5."
 }
};
