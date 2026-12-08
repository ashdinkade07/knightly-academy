/* d4 Sidelines for Black: grown from master games and Chess.com games with tools/tree-from-games.js (the "tree" settings below).
   Sources: the Lichess masters database (explorer.lichess.ovh/masters) and public Chess.com games, 1000-2200 (api.chess.com).
   The opponent plays the moves played most; our side plays a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "d4-sidelines-black",
 "title": "d4 Sidelines for Black",
 "catalog": "d4 Sidelines for Black",
 "side": "black",
 "art": "2.Bg5",
 "blurb": "Meet the London, Trompowsky and other early deviations with confidence.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 Nf6 Bg5",
   "d4 Nf6 Bf4",
   "d4 d5 Nc3 Nf6 Bg5",
   "d4 d5 e3",
   "d4 Nf6 Nf3 e6 Bg5"
  ],
  "prefer": [
   "Ne4",
   "e6",
   "c5",
   "d5",
   "Nbd7",
   "Be7",
   "Qb6",
   "Nc6"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 24,
  "minGames": 25,
  "branchShare": 0.07,
  "branchGames": 80
 },
 "intro": "Not everyone plays c4 after 1.d4. The Trompowsky (2.Bg5), the London (Bf4), the Veresov (Nc3 with Bg5), the Colle (e3) and the Torre (Nf3 with Bg5) are all popular in club play. You answer them with ...e6, ...d5 and ...c5, or by kicking the bishop with ...Ne4.",
 "sanNotes": {
  "Ne4": "Hop forward and attack the bishop.",
  "c5": "Hit the d4 pawn from the side.",
  "e6": "A solid move that opens the f8 bishop."
 }
};
