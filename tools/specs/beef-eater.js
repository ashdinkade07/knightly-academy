/* Source: GothamChess, "THE BEEF EATER | Epic Opening for Black" (P0KL1FF2zOw). Moves: the PGN in the description.
   Notes: my own words, from the theory part of the video. */
const T = "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+ bxc3 f5";
module.exports = {
  id: "beef-eater",
  title: "The Beef Eater (Pterodactyl Modern)",
  catalog: "The Beef Eater",
  side: "black",
  art: "...Bxc3+",
  blurb: "A Modern Defence setup against 1.d4: trade your bishop on c3 to wreck White's pawns, then ...f5, ...Nf6, ...Qa5 and ...Nbd7.",
  videos: [{ id: "P0KL1FF2zOw", title: "THE BEEF EATER | Epic Opening for Black" }],
  pgn: `1. d4 g6 2. c4 (2. e4 Bg7) 2... Bg7 3. Nc3 (3. e4 d6) (3. Nf3 c5 4. d5 f5) 3... c5 4. d5 Bxc3+ 5. bxc3 f5 6. Nf3 (6. h4 Qa5) (6. e4 fxe4 7. f3 e5 8. dxe6 (8. Nh3 d6) 8... Nc6 9. exd7+ Bxd7) (6. Bf4 d6 7. e3 Qa5 8. Qc2 Nf6) 6... Nf6 7. Bf4 (7. g3 Qa5 8. Qb3) (7. Bh6 Qa5 8. Qc2 d6 9. e3 Nbd7 10. Bd3) 7... d6 8. e3 Qa5 9. Qc2 Nbd7 *`,
  intro: "The Beef Eater is a Modern Defence idea. Against 1.d4 you play ...g6, ...Bg7 and ...c5, and after d5 you give up your dark-squared bishop on c3 to double White's pawns, then lock them in with ...f5.",
  chapterRoots: [T],
  names: {
    [T]: "The Beef Eater: 4.d5 Bxc3+ and ...f5",
    [T + " Nf3"]: "6.Nf3",
    [T + " e4"]: "6.e4, the critical line",
    [T + " h4"]: "6.h4",
    [T + " Bf4"]: "6.Bf4",
    ["d4 g6 c4 Bg7 Nf3"]: "3.Nf3",
    ["d4 g6 c4 Bg7 e4"]: "3.e4",
    ["d4 g6 e4"]: "2.e4"
  },
  notes: {
    "d4 g6": "Play ...g6, getting ready for ...Bg7. It fits with a King's Indian or a Dutch later.",
    "d4 g6 c4 Bg7": "Fianchetto the bishop.",
    "d4 g6 c4 Bg7 Nc3 c5": "...c5 activates the bishop on the long diagonal and hits d4.",
    "d4 g6 c4 Bg7 Nc3 c5 d5 Bxc3+": "When White pushes, take on c3 with check.",
    [T]: "...f5! This is the Pterodactyl Beef Eater. You gave up the bishop, but White's c-pawns are doubled and stuck, and ...f5 fights for e4.",
    [T + " Nf3 Nf6"]: "Develop the knight. It and the f-pawn both control e4.",
    [T + " Nf3 Nf6 Bf4 d6"]: "...d6 makes a chain of pawns on dark squares.",
    [T + " Nf3 Nf6 Bf4 d6 e3 Qa5"]: "...Qa5 attacks the weak pawn on c3.",
    [T + " Nf3 Nf6 Bf4 d6 e3 Qa5 Qc2 Nbd7"]: "...Nbd7. Next you choose a plan: ...Ne4 in the middle, ...h6 and ...g5 on the kingside, or ...Nb6 and ...Na4 against c3.",
    [T + " Nf3 Nf6 g3 Qa5"]: "Against g3, the queen still goes to a5 and hits c3.",
    [T + " Nf3 Nf6 Bh6 Qa5"]: "Against Bh6, ...Qa5 as always.",
    [T + " Nf3 Nf6 Bh6 Qa5 Qc2 d6"]: "Then ...d6.",
    [T + " Nf3 Nf6 Bh6 Qa5 Qc2 d6 e3 Nbd7"]: "And ...Nbd7, ready for ...Ne4 or ...Nb6.",
    [T + " e4 fxe4"]: "Take on e4.",
    [T + " e4 fxe4 f3 e5"]: "Against f3, play ...e5. If White takes on e4, you get ...Qh4+.",
    [T + " e4 fxe4 f3 e5 dxe6 Nc6"]: "...Nc6! Develop instead of grabbing back at once.",
    [T + " e4 fxe4 f3 e5 dxe6 Nc6 exd7+ Bxd7"]: "Take back with the bishop. White cannot take on e4 because of ...Qh4+, and you will play ...Qe7 and castle long. White has not developed one piece.",
    [T + " e4 fxe4 f3 e5 Nh3 d6"]: "If Nh3, just ...d6.",
    [T + " h4 Qa5"]: "Against h4, ...Qa5 is perfectly reasonable.",
    [T + " Bf4 d6"]: "Against Bf4, play ...d6 first.",
    [T + " Bf4 d6 e3 Qa5"]: "Then ...Qa5.",
    [T + " Bf4 d6 e3 Qa5 Qc2 Nf6"]: "Then ...Nf6.",
    "d4 g6 c4 Bg7 Nf3 c5": "If White plays Nf3 instead of Nc3, still play ...c5.",
    "d4 g6 c4 Bg7 Nf3 c5 d5 f5": "After d5, ...f5 hopes for Nc3, which would bring you back into the Beef Eater. A Dutch-style game also works.",
    "d4 g6 c4 Bg7 e4 d6": "If White plays e4, play ...d6 and you are in a King's Indian setup.",
    "d4 g6 e4 Bg7": "Against 2.e4, play ...Bg7: a Modern Defence."
  }
};
