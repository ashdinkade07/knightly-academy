/* Dutch Defense: Sidelines: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "dutch-sidelines",
 "title": "Dutch Defense: Sidelines",
 "catalog": "Dutch Defense: Sidelines",
 "side": "black",
 "art": "2.e4!?",
 "blurb": "Handle White's early gambits and off-beat tries against the Dutch.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 f5 e4",
   "d4 f5 Bg5",
   "d4 f5 Nc3",
   "d4 f5 Bf4",
   "d4 f5 h3"
  ],
  "prefer": [
   "fxe4",
   "Nf6",
   "e6",
   "d5",
   "g6",
   "Bg7",
   "c6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 24,
  "minGames": 20,
  "branchShare": 0.07,
  "branchGames": 50
 },
 "intro": "White does not always play the main lines against the Dutch. The Staunton Gambit (2.e4), 2.Bg5, 2.Nc3 and 2.h3 with g4 try to punish ...f5 early. Here is a calm way to meet each one.",
 "sanNotes": {
  "fxe4": "Take the gambit pawn.",
  "e6": "Solid: guard the e-file and open the f8 bishop.",
  "d5": "Put a pawn on d5 to hold the centre."
 }
};
