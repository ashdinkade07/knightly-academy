/* Checkmate Patterns: the shapes behind the most common mates. All positions and words are my own;
   tools/build-skill.js checks every answer with the Lichess endgame tablebase. */
module.exports = {
  id: "checkmate-patterns",
  title: "Checkmate Patterns",
  level: "Beginner",
  blurb: "Learn the shapes behind back-rank, smothered and corner mates.",
  intro: "Most checkmates in real games follow a few shapes. Once you know them, you spot them in a second. Each chapter shows one pattern and then lets you find it yourself.",
  chapters: [
    {
      id: "back-rank", title: "The back-rank mate",
      intro: "A castled king behind its own pawns has no way out. A rook or queen that reaches the back rank gives check, and the pawns block every escape.",
      puzzles: [
        { title: "Trapped behind the pawns", fen: "6k1/5ppp/8/8/8/8/8/R5K1 w", goal: "mate", line: ["a1a8"],
          text: "Black's king is boxed in by its own pawns. Find the check that ends the game.",
          hints: ["Which of your pieces can reach Black's back rank?", "Move your rook.", "Play Ra8."],
          why: "Ra8 checks along the eighth rank. The pawns on f7, g7 and h7 block every square in front of the king. Checkmate." },
        { title: "The queen does it too", fen: "6k1/5ppp/8/8/8/8/8/4Q1K1 w", goal: "mate", line: ["e1e8"],
          text: "The same shape works with a queen.",
          hints: ["Look at the open e-file.", "Move your queen.", "Play Qe8."],
          why: "Qe8 checks along the back rank and the king cannot step forward through its own pawns. Checkmate." },
        { title: "Remove the guard", fen: "2r4k/6pp/8/8/8/8/8/2R1R1K1 w", goal: "mate", line: ["c1c8"],
          text: "Black's rook guards the back rank. Can you take it with check?",
          hints: ["Black's back rank has only one guard.", "Take with the rook on c1.", "Play Rxc8."],
          why: "Rxc8 takes the only defender with check. The king cannot go to g8, because the rook covers the whole eighth rank, and g7 and h7 hold its own pawns. Checkmate." }
      ]
    },
    {
      id: "smothered", title: "The smothered mate",
      intro: "When a king is surrounded by its own pieces, a single knight can mate it. The knight's check cannot be blocked, and the king has no free square.",
      puzzles: [
        { title: "No room to breathe", fen: "6rk/6pp/8/6N1/8/8/8/6K1 w", goal: "mate", line: ["g5f7"],
          text: "Black's king is surrounded by its own rook and pawns. Which knight jump gives check?",
          hints: ["A knight check cannot be blocked.", "Move your knight.", "Play Nf7."],
          why: "Nf7 checks the king on h8. Its own rook and pawns fill g8, g7 and h7, and nothing can take the knight. The king is smothered." },
        { title: "Philidor's sacrifice", fen: "r6k/6pp/7N/8/8/1Q6/8/6K1 w", goal: "mate", line: ["b3g8", "a8g8", "h6f7"],
          text: "First give up your queen to force Black's rook next to its king. Then the knight finishes.",
          hints: ["Check with the queen on a square Black's king cannot take.", "Move your queen to g8.", "Play Qg8."],
          why: "Qg8+ cannot be taken by the king, because your knight on h6 guards g8. The rook must take, and now the king is boxed in by its own rook and pawns. Nf7 is smothered mate." }
      ]
    },
    {
      id: "rook-knight", title: "Rook and knight mates",
      intro: "A rook and a knight make a strong team near the edge. The knight guards the squares the rook cannot, and protects the rook next to the king.",
      puzzles: [
        { title: "The Arabian mate", fen: "7k/1R6/5N2/8/8/8/8/6K1 w", goal: "mate", line: ["b7h7"],
          text: "Black's king is in the corner. Put the rook right next to it, where the knight protects it.",
          hints: ["Which square next to the king does your knight guard?", "Move your rook along the seventh rank.", "Play Rh7."],
          why: "Rh7 checks the king. The king cannot take the rook, because the knight on f6 guards h7, and the knight also covers g8. The rook covers g7. Checkmate." },
        { title: "Anastasia's mate", fen: "8/4N1pk/8/8/8/1K6/8/R7 w", goal: "mate", line: ["a1h1"],
          text: "The knight on e7 takes away g8 and g6. Black's own pawn blocks g7. Check along the h-file.",
          hints: ["The king is on the h-file.", "Move your rook along the first rank.", "Play Rh1."],
          why: "Rh1 checks along the h-file. The knight covers g8 and g6, and Black's own pawn sits on g7. Checkmate." }
      ]
    },
    {
      id: "queen-corner", title: "Queen mates near the corner",
      intro: "A queen needs one helper to mate next to the king. A pawn or a bishop that protects her is enough.",
      puzzles: [
        { title: "The pawn's support", fen: "5rk1/5p2/6P1/8/8/8/8/6KQ w", goal: "mate", line: ["h1h7"],
          text: "Your pawn on g6 can protect the queen. Find the square.",
          hints: ["Which square does the pawn on g6 guard next to Black's king?", "Move your queen up the h-file.", "Play Qh7."],
          why: "Qh7 checks the king, and the pawn on g6 protects the queen so the king cannot take her. The king's other squares are covered by the queen or filled by Black's own rook and pawn. Checkmate." },
        { title: "Queen and bishop", fen: "6k1/5p1p/6pB/8/3Q4/8/8/6K1 w", goal: "mate", line: ["d4g7"],
          text: "The bishop on h6 guards g7. Land the queen there.",
          hints: ["Which square next to the king does your bishop guard?", "Move your queen along the long diagonal.", "Play Qg7."],
          why: "Qg7 is checkmate. The bishop on h6 protects the queen, and the queen covers f8 and h8. (Qd8 also mates here, because the bishop guards g7.)" }
      ]
    },
    {
      id: "bishops", title: "Mates with bishops",
      intro: "Bishops mate along diagonals. Two bishops can cross their lines in front of the king, and a bishop can guard a rook that checks on the back rank.",
      puzzles: [
        { title: "Boden's mate", fen: "2kr4/3p4/8/8/5B2/8/8/5BK1 w", goal: "mate", line: ["f1a6"],
          text: "Black's king on c8 is hemmed in by its own rook and pawn. The bishop on f4 covers b8 and c7. Check with the other bishop.",
          hints: ["Which diagonal leads to the king?", "Move the bishop on f1.", "Play Ba6."],
          why: "Ba6 checks along the diagonal a6-b7-c8. The other bishop covers b8 and c7, and the king's own rook and pawn fill d8 and d7. The two bishops cross in front of the king. Checkmate." },
        { title: "The Opera mate", fen: "4k3/5p2/8/6B1/8/8/8/3R2K1 w", goal: "mate", line: ["d1d8"],
          text: "The bishop on g5 controls d8 and e7. Your rook can check next to the king.",
          hints: ["The rook can go all the way up the d-file.", "Move your rook.", "Play Rd8."],
          why: "Rd8 checks along the back rank. The bishop protects the rook and covers e7, the rook covers d7 and f8, and Black's own pawn sits on f7. Checkmate." }
      ]
    }
  ]
};
