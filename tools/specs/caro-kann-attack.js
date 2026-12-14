/* Attacking the Caro-Kann (White): grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays the most popular move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "caro-kann-attack",
 "title": "Attacking the Caro-Kann",
 "catalog": "Attacking the Caro-Kann",
 "side": "white",
 "art": "1.e4 c6",
 "blurb": "How White plays against 1...c6: the Advance, the Exchange and Panov, 3.Nc3, the Fantasy and the Two Knights.",
 "videos": [],
 "chapterRoots": ["e4 c6 d4 d5 e5", "e4 c6 d4 d5 exd5", "e4 c6 d4 d5 Nc3", "e4 c6 d4 d5 f3", "e4 c6 Nf3"],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c6 d4 d5 e5",
   "e4 c6 d4 d5 exd5",
   "e4 c6 d4 d5 Nc3",
   "e4 c6 d4 d5 f3",
   "e4 c6 Nf3",
   "e4 c6 Nc3"
  ],
  "prefer": ["Nf3", "Be2", "Bd3", "c3", "Nc3", "O-O"],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 40,
  "minGames": 30,
  "branchShare": 0.1,
  "branchGames": 100
 },
 "intro": "The Caro-Kann is solid, so you need a plan for each way Black can reply. Against the Advance (3.e5) you gain space and aim for the short system with Nf3, Be2 and c3. Against ...dxe4 you take back with a knight and develop quickly. In the Exchange you trade the d-pawn and play for an open centre. Learn the plan first, then the move orders.",
 "sanNotes": {
  "e5": "Gain space and cramp Black's light-squared bishop.",
  "exd5": "Open the centre and head for the Exchange or Panov structure.",
  "Nc3": "Defend the e4 pawn with a developing move.",
  "Nf3": "Develop and keep the centre flexible.",
  "Be2": "Develop the bishop and prepare to castle.",
  "Bd3": "Put the bishop on its best diagonal.",
  "O-O": "Castle and get the king safe."
 }
};
