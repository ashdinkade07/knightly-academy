/* The Hillbilly Attack: grown from master games with tools/tree-from-games.js (the "tree" settings below).
   Source: the Lichess masters database (explorer.lichess.ovh/masters). The opponent plays the moves masters play most;
   our side plays the most popular master move, or a move from "prefer" when masters also play it.
   Not taken from any paid course. Notes and explanations: my own words. */
module.exports = {
 "id": "hillbilly",
 "title": "The Hillbilly Attack",
 "catalog": "The Hillbilly Attack",
 "side": "white",
 "art": "2.Bc4",
 "blurb": "2.Bc4 against the Caro-Kann: a cheeky bishop move that invites ...d5 and sets traps.",
 "videos": [],
 "pgn": "*",
 /* Only about 20 master games reach 2.Bc4, too few to grow a full tree. The tree follows Chess.com games there
    (3.exd5 is the usual choice online). These extra lines are added by hand: the 3.Bb3 ideas, with natural moves
    of my own choosing (the Qh5 g6 Qh4 line is the one masters played). */
 "extraLines": [
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 e6 Nc3 Nf6 Qe2",
  "e4 c6 Bc4 d5 Bb3 Nf6 e5 Nfd7 d4 e6 Nf3",
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 g6 Qh4 Nf6 Nc3"
 ],
 "names": {
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5": "The main idea: ...dxe4 and Qh5",
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 e6": "Black guards f7 with ...e6",
  "e4 c6 Bc4 d5 Bb3 Nf6": "Black plays ...Nf6",
  "e4 c6 Bc4 d5 exd5": "The simple exd5, most popular online"
 },
 "notes": {
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5": "The queen and the bishop on b3 both aim at f7. Black has to deal with that before anything else.",
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 e6 Nc3": "Develop and attack the pawn on e4.",
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 e6 Nc3 Nf6 Qe2": "Step away from the knight and keep hitting e4. You will win the pawn back with Nxe4.",
  "e4 c6 Bc4 d5 Bb3 Nf6 e5": "Kick the knight and take space.",
  "e4 c6 Bc4 d5 Bb3 Nf6 e5 Nfd7 d4": "Support the e5 pawn. The structure looks like an Advance French or Caro-Kann.",
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 g6 Qh4": "The queen stays on the h4-d8 diagonal and keeps an eye on e4.",
  "e4 c6 Bc4 d5 Bb3 dxe4 Qh5 g6 Qh4 Nf6 Nc3": "Develop and win back the e4 pawn next."
 },
 "tree": {
  "roots": [
   "e4 c6 Bc4"
  ],
  "prefer": [],
  "depth": 14,
  "branchDepth": 10,
  "maxBranches": 3,
  "maxLines": 22,
  "minGames": 10,
  "branchShare": 0.18,
  "branchGames": 30
 },
 "intro": "The Hillbilly Attack: against 1...c6 you put the bishop on c4 straight away. If Black plays the natural ...d5, the bishop is hit and must decide where to go. The lines are offbeat, so few opponents know them.",
 "sanNotes": {
  "Bc4": "Put the bishop on c4.",
  "Bb3": "Step back to b3. The bishop keeps an eye on f7.",
  "exd5": "Take the pawn.",
  "d4": "Take the centre.",
  "Qe2": "Move the queen to safety and keep an eye on e4.",
  "Nc3": "Develop the knight.",
  "Nf3": "Develop the knight."
 }
};
