/* Anti-Sicilian with 3.Nc3: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "anti-sicilian-nc3",
 "title": "Anti-Sicilian with 3.Nc3",
 "catalog": "Anti-Sicilian with 3.Nc3",
 "side": "white",
 "art": "3.Nc3",
 "blurb": "Sidestep the heaviest Sicilian theory with a setup you can learn quickly.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c5 Nf3 d6 Nc3",
   "e4 c5 Nf3 Nc6 Nc3",
   "e4 c5 Nf3 e6 Nc3"
  ],
  "prefer": [
   "Bb5",
   "Bb5+",
   "g3",
   "Bg2",
   "O-O",
   "d3",
   "Bc4",
   "a3",
   "Re1"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.07,
  "branchGames": 80
 },
 "intro": "Instead of opening the centre with d4, you play 2.Nf3 and 3.Nc3 and develop calmly. Black's usual Sicilian plans need d4 to happen, so many of them do not work. Your main ideas are a quick Bb5 pin or check, and a kingside fianchetto with g3 and Bg2.",
 "sanNotes": {
  "Nc3": "Develop the knight. You keep d4 for later, or never.",
  "g3": "Prepare to put the bishop on g2.",
  "Bg2": "The bishop on the long diagonal backs up your e4 pawn.",
  "O-O": "Castle and get your king safe."
 }
};
