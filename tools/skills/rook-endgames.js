/* Rook Endgames: the Lucena (how to win) and the Philidor (how to draw). All positions and words are my own;
   tools/build-skill.js checks every answer with the Lichess endgame tablebase. */
module.exports = {
  id: "rook-endgames",
  title: "Rook Endgames",
  level: "Intermediate",
  blurb: "The most common endgame, with the key positions you must know.",
  intro: "Rook and pawn against rook is the endgame you will meet most often. Two positions explain most of it: the Lucena, where the pawn wins, and the Philidor, where the defender draws.",
  chapters: [
    {
      id: "lucena", title: "The Lucena: building a bridge",
      intro: "Your pawn is on the seventh rank and your king stands in front of it. To get the king out, first push the enemy king away with a check, then put your rook on the fourth rank. It will block the enemy rook's checks like a bridge.",
      puzzles: [
        { title: "Build the bridge", fen: "1K6/1P1k4/8/8/8/8/r7/2R5 w", goal: "win", strict: true, line: ["c1d1", "d7e7", "d1d4"],
          text: "First drive Black's king one more file away, then lift your rook to the fourth rank.",
          hints: ["Check the king along the d-file.", "Move your rook to d1.", "Play Rd1+."],
          why: "Rd1+ pushes the king to the e-file, and Rd4 prepares the bridge. When your king steps out, Black's rook checks from the side, and your rook on the fourth rank blocks the checks." },
        { title: "Walk out and block", fen: "1K6/1P2k3/8/8/3R4/8/8/r7 w", goal: "win", strict: true, line: ["b8c7", "a1c1", "c7b6", "c1b1", "b6c6", "b1c1", "c6b5", "c1b1", "d4b4"],
          text: "The bridge is ready. Step out with the king, walk toward your rook, and block the last check.",
          hints: ["Leave the corner with your king.", "Move your king to c7.", "Play Kc7."],
          why: "The king walks down toward the rook, and when it reaches b5, Rb4 blocks the check. Black has no more useful checks and the pawn promotes." },
        { title: "The same idea on the other side", fen: "6K1/4k1P1/8/8/8/8/7r/5R2 w", goal: "win", strict: true, line: ["f1e1", "e7d7", "e1e4"],
          text: "The same position, mirrored. Push Black's king away, then build the bridge.",
          hints: ["Check the king along the e-file.", "Move your rook to e1.", "Play Re1+."],
          why: "Re1+ pushes Black's king further away, and Re4 is the bridge on the fourth rank." }
      ]
    },
    {
      id: "philidor", title: "The Philidor: checks from behind",
      intro: "When the attacker's pawn reaches the sixth rank, the white king has no shelter left in front of it. Drop your rook to the far end of the board and check from behind. The king cannot hide.",
      puzzles: [
        { title: "Drop the rook back", fen: "4k3/7R/r3P3/4K3/8/8/8/8 b", goal: "draw", line: ["a6a1"],
          text: "You defend with Black. White's pawn just reached e6. Where does your rook belong now?",
          hints: ["Your rook should check White's king from far away.", "Move your rook down the a-file.", "Play Ra1."],
          why: "With the pawn on e6, White's king has no cover from checks from behind. After Ra1 your rook checks over and over, and the king cannot escape without leaving the pawn. Ra2, Ra3 and Ra4 also hold." },
        { title: "Mirror image", fen: "3k4/R7/3P3r/3K4/8/8/8/8 b", goal: "draw", line: ["h6h1"],
          text: "The same defence on the other side of the board.",
          hints: ["Check from behind.", "Move your rook down the h-file.", "Play Rh1."],
          why: "Rh1 gets ready to check from behind. White's king cannot hide in front of the pawn, so it is a draw." }
      ]
    }
  ]
};
