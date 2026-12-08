/* The Sicilian Dragon: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "dragon",
 "title": "The Sicilian Dragon",
 "catalog": "The Sicilian Dragon",
 "side": "black",
 "art": "5...g6",
 "blurb": "The sharpest Sicilian: ...g6 and ...Bg7, castle, and race White's attack on the other wing.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6"
  ],
  "prefer": [
   "Bg7",
   "Nc6",
   "O-O",
   "Bd7",
   "d5"
  ],
  "depth": 16,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "The Dragon: the bishop on g7 breathes fire down the long diagonal. White often castles queenside and attacks with h4-h5, so you race on the queenside with ...Rc8, ...Ne5 and ...Nc4.",
 "sanNotes": {
  "g6": "The Dragon setup.",
  "Bg7": "The Dragon bishop on the long diagonal.",
  "Nc6": "Develop and pressure d4.",
  "O-O": "Castle kingside.",
  "Bd7": "Develop and prepare ...Rc8.",
  "Rc8": "The rook goes to the half-open c-file.",
  "Ne5": "The knight heads for c4.",
  "d5": "Strike the centre and free your position.",
  "Nxd4": "Trade the strong knight.",
  "a5": "Push the a-pawn towards White's king.",
  "Qa5": "The queen joins the attack.",
  "h5": "Stop White's h4-h5."
 }
};
