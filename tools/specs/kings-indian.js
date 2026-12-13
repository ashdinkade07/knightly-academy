/* Source: GothamChess, "Learn the King's Indian Setup | 10-Minute Chess Openings" (kK0cq6UBt1Y), Black half.
   The video has no move list. Black's setup (...d6, ...Nf6, ...g6, ...Bg7, ...O-O, ...Bg4xf3, ...Nc6, ...e5,
   ...Nfd7, ...c6 and ...b5 against Be3/Qd2) is spoken in the video; most White moves after move 3 are my choice
   of normal moves. Notes: my own words. */
const P = "e4 d6 d4 Nf6 Nc3 g6";
const K = "d4 Nf6 c4 g6 Nc3 Bg7";
module.exports = {
  id: "kings-indian",
  title: "The King's Indian Setup",
  catalog: "King's Indian Defense",
  side: "black",
  art: "...g6 ...Bg7",
  blurb: "One setup against almost anything: ...Nf6, ...g6, ...Bg7, ...d6 and castle, then strike with ...e5 and attack with the f-pawn.",
  videos: [{ id: "kK0cq6UBt1Y", title: "Learn the King's Indian Setup | 10-Minute Chess Openings" }],
  pgn: `1. e4 d6 2. d4 Nf6 3. Nc3 (3. e5 dxe5 4. dxe5 Qxd1+) 3... g6 4. Nf3 (4. Be3 c6 5. Qd2 b5) 4... Bg7 5. Be2 O-O 6. O-O Bg4 7. h3 Bxf3 8. Bxf3 Nc6 9. Be3 e5 *`,
  extraLines: [K + " e3 d6 Nf3 O-O Be2 Bg4 O-O Nc6 h3 Bxf3 Bxf3 e5"],
  intro: "The King's Indian setup: knight to f6, fianchetto with ...g6 and ...Bg7, castle and ...d6. Then strike in the centre with ...e5, close it, and attack the king with ...f5. Against 1.e4, play ...d6 first (the Pirc), or ...Nf6 gets kicked by e5.",
  names: {
    [P]: "Against 1.e4: the Pirc setup",
    [P + " Nf3"]: "Normal development",
    [P + " Be3"]: "4.Be3 and Qd2",
    ["e4 d6 d4 Nf6 e5"]: "3.e5? dxe5",
    [K]: "Against 1.d4"
  },
  notes: {
    "e4 d6": "Against 1.e4, play ...d6 first. ...Nf6 at once would be kicked around by e5.",
    "e4 d6 d4 Nf6": "Now the knight.",
    [P]: "...g6, ready for ...Bg7. Know a weapon against the Austrian Attack (f4) too.",
    [P + " Nf3 Bg7"]: "Fianchetto the bishop.",
    [P + " Nf3 Bg7 Be2 O-O"]: "Castle.",
    [P + " Nf3 Bg7 Be2 O-O O-O Bg4"]: "Bring the bishop out.",
    [P + " Nf3 Bg7 Be2 O-O O-O Bg4 h3 Bxf3"]: "If it is attacked, take the knight.",
    [P + " Nf3 Bg7 Be2 O-O O-O Bg4 h3 Bxf3 Bxf3 Nc6"]: "The knight develops towards the centre.",
    [P + " Nf3 Bg7 Be2 O-O O-O Bg4 h3 Bxf3 Bxf3 Nc6 Be3 e5"]: "...e5: your stake in the centre.",
    [P + " Be3 c6"]: "Be3 and Qd2 go after your dark-squared bishop. Delay castling and play on the queenside: ...c6...",
    [P + " Be3 c6 Qd2 b5"]: "...and ...b5. Watch how White sets up; this opening is not autopilot.",
    "e4 d6 d4 Nf6 e5 dxe5": "White cannot push this early. Take.",
    "e4 d6 d4 Nf6 e5 dxe5 dxe5 Qxd1+": "Take the queen with check. This is not good for White.",
    "d4 Nf6": "Against 1.d4, start with the knight.",
    "d4 Nf6 c4 g6": "...g6.",
    [K]: "Fianchetto.",
    [K + " e3 d6"]: "...d6.",
    [K + " e3 d6 Nf3 O-O"]: "Castle.",
    [K + " e3 d6 Nf3 O-O Be2 Bg4"]: "The bishop comes out. You don't need to take on f3 unless you are attacked.",
    [K + " e3 d6 Nf3 O-O Be2 Bg4 O-O Nfd7"]: "Slide the knight back to d7: the bishop on g7 sees the centre, and ...e5 is ready.",
    [K + " e3 d6 Nf3 O-O Be2 Bg4 O-O Nc6 h3 Bxf3 Bxf3 e5"]: "...e5. Close the centre, then attack with ...f5. Never ...f5 on its own before the centre is closed."
  }
};
