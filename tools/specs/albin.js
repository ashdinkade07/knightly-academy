/* The Albin Countergambit: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "albin",
 "title": "The Albin Countergambit",
 "catalog": "Albin Countergambit",
 "side": "black",
 "art": "2...e5!?",
 "blurb": "Hit back at the Queen's Gambit with an early pawn push to e5.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 d5 c4 e5"
  ],
  "prefer": [
   "d4",
   "Nc6",
   "Bg4",
   "Be6",
   "Nge7",
   "Qd7",
   "O-O-O",
   "f6"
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
 "intro": "The Albin Countergambit: against the Queen's Gambit you push ...e5 at once. After dxe5 d4 the pawn on d4 cramps White, and your pieces develop quickly. Watch out for the Lasker Trap idea, where ...dxe3 and ...exf2+ can win material.",
 "sanNotes": {
  "e5": "Hit back in the centre at once.",
  "d4": "Push the pawn to d4. It cramps White and makes development harder.",
  "Bg4": "Develop the bishop and put pressure on the knight on f3."
 }
};
