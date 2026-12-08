/* The Four Knights Sicilian: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "four-knights-sicilian",
 "title": "The Four Knights Sicilian",
 "catalog": "The Four Knights Sicilian",
 "side": "black",
 "art": "5...Nc6",
 "blurb": "...e6, ...Nf6 and ...Nc6: develop quickly and use ...Bb4 to pin the knight.",
 "videos": [],
 "pgn": "*",
 "tree": {
  "roots": [
   "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6"
  ],
  "prefer": [
   "Bb4",
   "Bxc3+",
   "d5"
  ],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 4,
  "maxLines": 22,
  "minGames": 30,
  "branchShare": 0.06,
  "branchGames": 100
 },
 "intro": "The Four Knights Sicilian: both sides bring out their knights quickly. The ...Bb4 pin and the ...d5 break make it lively and active for Black.",
 "sanNotes": {
  "Nc6": "Develop the knight.",
  "Bb4": "Pin the knight on c3.",
  "d5": "Break in the centre.",
  "bxc6": "Take back towards the centre.",
  "Nd5": "The knight jumps to d5.",
  "Qa5": "Pin and pressure the queenside.",
  "O-O": "Castle.",
  "Bc5": "Hit the knight on d4.",
  "d6": "Hold e5 and open the bishop."
 }
};
