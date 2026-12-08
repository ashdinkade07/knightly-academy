/* The Ruy Lopez: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "ruy-lopez",
 "title": "The Ruy Lopez",
 "catalog": "The Ruy Lopez",
 "side": "white",
 "art": "3.Bb5",
 "blurb": "3.Bb5, the oldest opening at the top level. Learn the Morphy Defence, the Berlin and Black's other main tries.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 e5 Nf3 Nc6 Bb5"
  ],
  "prefer": [],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.08,
  "branchGames": 100
 },
 "intro": "The Ruy Lopez: the bishop goes to b5 and puts pressure on the knight that guards e5. It is slow pressure rather than a quick attack, and it has been the main line at the top for centuries.",
 "sanNotes": {
  "Bb5": "Pin pressure: the bishop hits the knight that guards e5.",
  "Ba4": "Keep the bishop and the pressure.",
  "O-O": "Castle first. The e4 pawn is safe for now.",
  "Re1": "Guard e4 with the rook.",
  "Bb3": "Step back to the strong a2-g8 diagonal.",
  "c3": "Prepare d4.",
  "h3": "Stop ...Bg4.",
  "d4": "Hit the centre.",
  "d3": "Guard e4 calmly.",
  "Bxc6": "Give up the bishop for the knight and damage Black's pawns.",
  "Nc3": "Develop the knight.",
  "a4": "Pressure the b5 pawn."
 }
};
