/* Your First Checkmates: mating with a queen, a rook and two rooks.
   The taught positions and all words are my own. Practice puzzles are random positions picked by
   tools/build-skill.js where exactly one first move mates fastest (checked with the Lichess tablebase). */
module.exports = {
  id: "first-checkmates",
  title: "Your First Checkmates",
  level: "Beginner",
  blurb: "Deliver mate with a queen, a rook and two rooks working together.",
  intro: "Checkmate means the king is attacked and has no way out. Here you learn the three mates every player must know: with a queen, with a rook, and with two rooks. Each chapter shows the idea, then gives you practice positions.",
  chapters: [
    {
      id: "queen", title: "Mate with the queen",
      intro: "A queen and king mate a lone king easily, as long as the king is pushed to the edge. Your king stands close and guards the escape squares, and the queen gives the final check.",
      puzzles: [
        { title: "The queen on the back rank", fen: "6k1/8/6K1/8/8/8/8/Q7 w", goal: "mate", line: ["a1a8"],
          text: "Black's king is on the edge, and your king on g6 covers f7, g7 and h7. Give a check along the back rank.",
          hints: ["Which move checks the king along the eighth rank?", "Move your queen.", "Play Qa8."],
          why: "Qa8 checks along the eighth rank. The king cannot go up, because your king covers f7, g7 and h7. That is checkmate." },
        { title: "The kiss of death", fen: "7k/3Q4/6K1/8/8/8/8/8 w", goal: "mate", line: ["d7g7"],
          text: "The queen can mate right next to the king when your own king protects her. Find that square.",
          hints: ["Look for a square next to Black's king that your king also guards.", "Move your queen along the seventh rank.", "Play Qg7."],
          why: "Qg7 is checkmate. The queen touches the king, but the king cannot take her because your king on g6 guards g7. (Qh7 and Qd8 mate too.)" },
        { generate: { material: "KQk", mateIn: 1, count: 4, seed: 11, hint: "Check the squares around the king. Your queen must cover every one of them." } },
        { generate: { material: "KQk", mateIn: 2, count: 3, seed: 12, title: "Queen mate in 2", hint: "First take away squares with a quiet move, or bring your king closer." } }
      ]
    },
    {
      id: "rook", title: "Mate with the rook",
      intro: "A rook can only mate on the edge of the board. Your king must stand opposite Black's king, so the rook's check along the edge leaves no way out.",
      puzzles: [
        { title: "The back-rank mate", fen: "6k1/8/6K1/8/8/8/8/R7 w", goal: "mate", line: ["a1a8"],
          text: "The kings face each other with one square between them. Now the rook can check along the edge.",
          hints: ["The rook needs to check along the eighth rank.", "Move your rook.", "Play Ra8."],
          why: "Ra8 checks along the back rank. Your king on g6 covers f7, g7 and h7, so the king has nowhere to go. Checkmate." },
        { title: "Mate on the side", fen: "8/8/8/k1K5/8/8/8/7R w", goal: "mate", line: ["h1a1"],
          text: "The same idea works on any edge. Black's king is on the a-file and your king is opposite it.",
          hints: ["Which file is Black's king on?", "Move your rook along the first rank.", "Play Ra1."],
          why: "Ra1 checks along the a-file. Your king on c5 covers b4, b5 and b6. Checkmate." },
        { generate: { material: "KRk", mateIn: 1, count: 4, seed: 21, hint: "The rook checks along the edge. Your king must cover the squares in front." } },
        { generate: { material: "KRk", mateIn: 2, count: 3, seed: 22, title: "Rook mate in 2", hint: "Sometimes a waiting move with the rook forces the king into the right square." } }
      ]
    },
    {
      id: "two-rooks", title: "Two rooks: the ladder",
      intro: "Two rooks mate without any help from the king. One rook cuts off a rank, the other gives check on the next one, and they take turns climbing like the rungs of a ladder until the king reaches the edge.",
      puzzles: [
        { title: "The last rung", fen: "4k3/R7/8/8/8/8/8/1R4K1 w", goal: "mate", line: ["b1b8"],
          text: "Black's king is already on the edge. The rook on a7 guards the seventh rank, so the other rook can check on the eighth.",
          hints: ["Which rook can check on the eighth rank?", "Move the rook on b1.", "Play Rb8."],
          why: "Rb8 checks along the eighth rank. The king cannot step down to the seventh, because the rook on a7 controls it. Checkmate." },
        { title: "Climb the ladder", fen: "8/3k4/R7/8/8/8/8/6KR w", goal: "mate", line: ["h1h7", "d7e8", "a6a8"],
          text: "The rook on a6 stops the king from coming down. Check on the seventh rank to push it to the edge, then the other rook finishes the job.",
          hints: ["Check the king on the seventh rank.", "Move the rook on h1.", "Play Rh7."],
          why: "Rh7+ pushes the king to the eighth rank, because the rook on a6 guards the sixth. Then Ra8 checks on the eighth while the rook on h7 guards the seventh. Checkmate. The rooks take turns, like climbing a ladder." },
        { generate: { material: "KRRk", mateIn: 1, count: 3, seed: 31, hint: "One rook checks, the other guards the rank next to it." } },
        { generate: { material: "KRRk", mateIn: 2, count: 3, seed: 32, title: "Two rooks: mate in 2", hint: "Keep one rook on the rank next to the king and check with the other." } }
      ]
    },
    {
      id: "practice", title: "Mixed practice",
      intro: "Now mix them up. Some positions need a queen, some a rook. Look for checks first, and remember that the defending king must have no square left.",
      puzzles: [
        { generate: { material: "KQk", mateIn: 2, count: 3, seed: 41, title: "Queen mate in 2" } },
        { generate: { material: "KRk", mateIn: 2, count: 3, seed: 42, title: "Rook mate in 2" } },
        { generate: { material: "KRRk", mateIn: 2, count: 2, seed: 43, title: "Two rooks: mate in 2" } }
      ]
    }
  ]
};
