/* The Grünfeld Defense: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "grunfeld",
 "title": "The Grünfeld Defense",
 "catalog": "The Grünfeld Defense",
 "side": "black",
 "art": "3...d5",
 "blurb": "Let White build a big centre, then hit it with ...Bg7, ...c5 and ...Nc6.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "d4 Nf6 c4 g6 Nc3 d5"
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
 "intro": "The Grünfeld: after ...g6 and ...d5 you let White take the centre and then attack it from the side. The bishop on g7 and the ...c5 break are the key ideas.",
 "sanNotes": {
  "d5": "Challenge the centre.",
  "Nxd5": "Take back with the knight.",
  "Nxc3": "Trade knights. White gets a big centre, which is your target.",
  "Bg7": "The bishop on g7 aims at d4 and c3.",
  "c5": "Hit the centre from the side.",
  "O-O": "Castle.",
  "Nc6": "Pile up on d4.",
  "Bg4": "Pin the knight that guards d4.",
  "Qa5": "Pin the c3 pawn and pressure the queenside.",
  "cxd4": "Trade on d4.",
  "b6": "Open the bishop's diagonal on b7."
 }
};
