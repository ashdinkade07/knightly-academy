/* King and Pawn Endgames: the rule of the square, key squares and the opposition. All positions and words are
   my own; tools/build-skill.js checks every answer with the Lichess endgame tablebase. */
module.exports = {
  id: "king-pawn-endgames",
  title: "King and Pawn Endgames",
  level: "Beginner",
  blurb: "Opposition, key squares and when a pawn can promote.",
  intro: "With only kings and pawns left, one tempo decides the game. These three ideas tell you whether a pawn will promote, and how to make it happen or stop it.",
  chapters: [
    {
      id: "square", title: "The rule of the square",
      intro: "Draw a square from the pawn to its promotion rank. If the defending king can step into that square, it catches the pawn. If not, the pawn promotes on its own.",
      puzzles: [
        { title: "Use the double step", fen: "K7/8/8/8/k7/8/6P1/8 w", goal: "win", line: ["g2g4"],
          text: "Your king is too far away to help. Can the pawn run on its own? Pick the pawn move that keeps Black's king out of the square.",
          hints: ["Picture the square from the pawn to the eighth rank. Which pawn move makes it smaller?", "Move your pawn.", "Play g4."],
          why: "After g4 the square runs from c4 to g8. Black's king on a4 can reach b5 or b4 at best, still outside, so the pawn promotes. After g3, the square is bigger and Kb4 catches the pawn." },
        { title: "Catch the pawn", fen: "K7/8/8/8/k7/6P1/8/8 b", goal: "draw", line: ["a4b4"],
          text: "Now you defend with Black. Step into the pawn's square.",
          hints: ["The pawn on g3 needs five moves. Draw its square.", "Move your king toward the pawn.", "Play Kb4."],
          why: "The square of the g3 pawn runs from b3 to g8. Kb4 steps inside it, so your king can follow the pawn all the way and take it. Kb3 and Kb5 also enter the square." }
      ]
    },
    {
      id: "key-squares", title: "Key squares",
      intro: "Each pawn has key squares. If your king reaches one of them, the pawn promotes no matter whose move it is. For a pawn on the fourth rank or lower, they are the three squares two ranks in front of it.",
      puzzles: [
        { title: "Step onto a key square", fen: "4k3/8/8/4K3/4P3/8/8/8 w", goal: "win", line: ["e5e6"],
          text: "The key squares of the e4 pawn are d6, e6 and f6. Your king is next to all three.",
          hints: ["Which squares are two ranks in front of the pawn?", "Move your king forward.", "Play Ke6."],
          why: "Ke6 reaches a key square, so the pawn will promote whatever Black does. Kd6 and Kf6 win too. Moving sideways would let Black's king come back and guard them." },
        { title: "King in front of the pawn", fen: "8/8/8/2k5/8/8/1K1P4/8 w", goal: "win", line: ["b2c3"],
          text: "Only one move wins. Bring the king in front of the pawn before Black's king gets there.",
          hints: ["Your king must lead the pawn, not follow it.", "Move your king toward the d4 square.", "Play Kc3."],
          why: "Kc3 stops Black's king from reaching d4 and c4, and next your king heads for the key squares in front of the pawn. Pushing the pawn first lets Black's king block it, and that is a draw." }
      ]
    },
    {
      id: "opposition", title: "The opposition",
      intro: "When two kings stand on the same file with one square between them, the side that does NOT have to move holds the opposition. The other king must step aside and let it through.",
      puzzles: [
        { title: "Take the opposition", fen: "8/8/3k4/8/8/3K4/3P4/8 w", goal: "win", line: ["d3d4"],
          text: "Face Black's king with one square between, so Black has to give way.",
          hints: ["Put your king on the same file as Black's king, one square apart.", "Move your king forward.", "Play Kd4."],
          why: "After Kd4 the kings face each other and Black must move. Whichever way Black steps aside, your king goes forward to a key square. Kc4 and Ke4 also win, but Kd4 is the quickest." },
        { title: "The spare pawn move", fen: "8/8/3k4/8/3K4/8/3P4/8 w", goal: "win", line: ["d2d3"],
          text: "The kings already face each other, but it is your move. Use the pawn to pass the move back to Black.",
          hints: ["Can you make a move that changes nothing for your king?", "Move your pawn one square.", "Play d3."],
          why: "d3 is a waiting move. Now Black must step aside, and your king goes forward to a key square. A pawn that can still move one or two squares is a spare tempo." },
        { title: "Hold the opposition", fen: "8/5k2/8/4K3/5P2/8/8/8 b", goal: "draw", line: ["f7e7"],
          text: "You defend with Black. White's king wants to reach e6, f6 or g6. Only one move holds.",
          hints: ["Face White's king on the same file.", "Move your king to the e-file.", "Play Ke7."],
          why: "Ke7 takes the opposition: the kings face each other and White must step aside. Every other move lets White's king reach a key square in front of the pawn." }
      ]
    }
  ]
};
