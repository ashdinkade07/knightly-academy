/* Anti-Sicilians for Black: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "anti-sicilians-black",
 "title": "Anti-Sicilians for Black",
 "catalog": "Anti-Sicilians for Black",
 "side": "black",
 "art": "2.c3?",
 "blurb": "Answers to the Alapin, Smith-Morra, Rossolimo and other side lines.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c5 c3",
   "e4 c5 d4 cxd4 c3",
   "e4 c5 Nf3 Nc6 Bb5",
   "e4 c5 Nc3",
   "e4 c5 f4"
  ],
  "prefer": [
   "Nf6",
   "d5",
   "dxc3",
   "Nc6",
   "g6",
   "Bg7",
   "e6",
   "Nd4"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 24,
  "minGames": 30,
  "branchShare": 0.07,
  "branchGames": 80
 },
 "intro": "Many players avoid the Open Sicilian. This course gives you a plan against each side line: ...Nf6 or ...d5 against the Alapin, taking the pawn against the Smith-Morra, and quick development against the Rossolimo, the Closed Sicilian and the Grand Prix.",
 "sanNotes": {
  "dxc3": "Take the gambit pawn. Accepting is the most testing answer.",
  "g6": "Prepare to put the bishop on g7.",
  "Bg7": "The bishop on the long diagonal is strong in these lines."
 }
};
