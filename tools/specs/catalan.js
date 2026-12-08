/* Source: GothamChess, "How to play the Catalan | 10-Minute Chess Openings" (nMuvv1HksL4).
   The video has no move list: every line is built from moves spoken in it. Filler moves (my choice):
   5...Be7 6.O-O O-O in the open Catalan, 2...Nf6 after 2.d5, and Black's King's Indian moves. Notes: my own words. */
module.exports = {
  id: "catalan",
  title: "The Catalan",
  catalog: "The Catalan",
  side: "white",
  art: "c4 g3 Bg2",
  blurb: "A solid system for White: d4 and c4, a knight on f3, the bishop on g2 and castle. Gambit c4, then win it back with Ne5 or Qc2 and take the centre.",
  videos: [{ id: "nMuvv1HksL4", title: "How to play the Catalan | 10-Minute Chess Openings" }],
  pgn: `1. d4 Nf6 (1... d5 2. Nf3 Nf6 3. g3 e6 4. Bg2 Bd6 5. O-O O-O 6. c4 dxc4 7. Qc2 (7. Nbd2)) (1... e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. e4) (1... c5 2. d5 Nf6 3. c4) 2. c4 e6 (2... g6 3. g3 Bg7 4. Bg2 O-O 5. Nf3 d6 6. O-O) 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Ne5 *`,
  intro: "The Catalan: two pawns in the centre (d4 and c4), knight to f3, bishop to g2 and castle. You often gambit the c-pawn: when Black takes, your g2 bishop's diagonal opens, and Ne5 or Qc2 wins the pawn back. Then you have two central pawns against one.",
  chapterRoots: ["d4 Nf6 c4 e6", "d4 d5"],
  otherTitle: "King's Indian, Englund and ...c5",
  names: {
    "d4 Nf6 c4 e6": "The open Catalan: Ne5",
    "d4 d5": "Against ...d5: the delayed Catalan",
    "d4 d5 Nf3 Nf6 g3 e6 Bg2 Bd6 O-O O-O c4 dxc4 Qc2": "7.Qc2",
    "d4 d5 Nf3 Nf6 g3 e6 Bg2 Bd6 O-O O-O c4 dxc4 Nbd2": "7.Nbd2",
    "d4 Nf6 c4 g6": "Against the King's Indian",
    "d4 e5": "The Englund Gambit: just take",
    "d4 c5": "1...c5: push d5"
  },
  notes: {
    "d4": "Start with the queen's pawn.",
    "d4 Nf6 c4": "c4: two pawns in the centre.",
    "d4 Nf6 c4 e6 g3": "g3: the bishop goes to g2.",
    "d4 Nf6 c4 e6 g3 d5 Bg2": "Fianchetto. The c4 pawn is now a gambit.",
    "d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3": "Black took. Your g2 bishop's diagonal is open. Develop.",
    "d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O": "Castle.",
    "d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Ne5": "Ne5 opens the bishop's diagonal and heads to c4 to win the pawn back. Then you have two central pawns.",
    "d4 d5 Nf3": "You can delay c4 with Nf3 first.",
    "d4 d5 Nf3 Nf6 g3": "Fianchetto.",
    "d4 d5 Nf3 Nf6 g3 e6 Bg2": "Bishop to g2.",
    "d4 d5 Nf3 Nf6 g3 e6 Bg2 Bd6 O-O": "Castle.",
    "d4 d5 Nf3 Nf6 g3 e6 Bg2 Bd6 O-O O-O c4": "Now c4.",
    "d4 d5 Nf3 Nf6 g3 e6 Bg2 Bd6 O-O O-O c4 dxc4 Qc2": "Here Ne5 doesn't work so well. Qc2 wins c4 back and prepares e4 to take the centre.",
    "d4 d5 Nf3 Nf6 g3 e6 Bg2 Bd6 O-O O-O c4 dxc4 Nbd2": "Nbd2, going to take on c4, is also reasonable. Plans: Qb3 when b7 is weak, e4, a queenside pawn storm.",
    "d4 Nf6 c4 g6 g3": "Against the King's Indian there is no gambit, but the setup still works.",
    "d4 Nf6 c4 g6 g3 Bg7 Bg2": "Fianchetto.",
    "d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3": "Develop.",
    "d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nf3 d6 O-O": "Castle. Take space on the queenside, or try to trade off Black's dark-squared bishop.",
    "d4 e5 dxe5": "Against the Englund Gambit, just take.",
    "d4 e5 dxe5 Nc6 Nf3": "Defend e5.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3": "Develop the other knight. Avoid the Bf4 traps.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 Nxe5 e4": "If Black takes back, e4. Then a bishop out and castle short. Simple.",
    "d4 c5 d5": "Against ...c5, push the pawn.",
    "d4 c5 d5 Nf6 c4": "Defend it with c4 and build the full centre."
  }
};
