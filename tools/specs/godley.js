/* Source: GothamChess, "Win FAST With This Godly Gambit" (q-D_2hpqnds). Moves: the PGN in the description.
   Notes: my own words, from the theory part of the video. */
const T = "e4 c6 d4 d5 exd5 Nf6 dxc6 Nxc6";
const N = T + " Nf3 e5";
module.exports = {
  id: "godley",
  title: "The Godley Gambit",
  catalog: "The Godley Gambit",
  side: "black",
  art: "...Nf6!?",
  blurb: "A Caro-Kann gambit: after 3.exd5 play ...Nf6, give up a pawn for fast development, strike with ...e5 and castle long.",
  videos: [{ id: "q-D_2hpqnds", title: "Win FAST With This Godly Gambit" }],
  pgn: `1. e4 c6 2. d4 d5 3. exd5 Nf6 4. dxc6 Nxc6 5. Nf3 (5. Bb5 Qd5 6. Bxc6+ Qxc6 7. Nf3 Bg4) (5. Be3 e5) (5. c3 e5 6. Nf3 e4) 5... e5 6. dxe5 (6. Nxe5 Nxe5 (6... Qxd4 7. Qxd4 Nxd4 8. Bd3 Bf5 9. Bxf5 Nxf5 10. O-O Nd4 11. Nc3) 7. dxe5 Qxd1+ 8. Kxd1 Ng4 9. Bb5+) (6. c3 e4 7. Nfd2 Bd6) (6. Bb5 Bg4 7. O-O (7. Bxc6+ bxc6 8. dxe5 Qxd1+ 9. Kxd1 O-O-O+ 10. Bd2 Nd7) 7... exd4 8. Re1+ Be7) 6... Qxd1+ 7. Kxd1 Ng4 8. Ke1 (8. Be3 Nxe3+ 9. fxe3 Bc5) *`,
  extraLines: [N + " dxe5 Qxd1+ Kxd1 Ng4 Ke1 Bc5"], // from the spoken theory
  intro: "The Godley Gambit starts as a Caro-Kann. When White takes on d5 you do not take back: ...Nf6 offers a second pawn. You get very quick development, and White has to walk through a field of traps.",
  chapterRoots: [N],
  names: {
    [N]: "5.Nf3 e5",
    [N + " dxe5"]: "6.dxe5, the most common move",
    [N + " Bb5"]: "6.Bb5, the engine's choice",
    [N + " Nxe5"]: "6.Nxe5",
    [N + " c3"]: "6.c3",
    [T + " Bb5"]: "5.Bb5",
    [T + " c3"]: "5.c3",
    [T + " Be3"]: "5.Be3"
  },
  notes: {
    "e4 c6": "Start with ...c6, the Caro-Kann.",
    "e4 c6 d4 d5": "...d5 challenges e4.",
    "e4 c6 d4 d5 exd5 Nf6": "White took. Instead of taking back, play ...Nf6 and gambit the c-pawn too.",
    [T]: "Take back with the knight. You are a pawn down, but the knight hits d4 together with the queen.",
    [N]: "Against Nf3, lash out with ...e5.",
    [N + " dxe5 Qxd1+"]: "Trade queens with check. White loses the right to castle.",
    [N + " dxe5 Qxd1+ Kxd1 Ng4"]: "...Ng4 hits e5 and f2. White is already walking through a field of traps.",
    [N + " dxe5 Qxd1+ Kxd1 Ng4 Ke1 Bc5"]: "If the king goes back, ...Bc5 hits f2. You win the pawn back and White still cannot castle.",
    [N + " dxe5 Qxd1+ Kxd1 Ng4 Be3 Nxe3+"]: "Against Be3, take the bishop.",
    [N + " dxe5 Qxd1+ Kxd1 Ng4 Be3 Nxe3+ fxe3 Bc5"]: "...Bc5 hits e3. You are two pawns down for a moment, but you will win them back. Then castle and bring the rooks to the centre.",
    [N + " Bb5 Bg4"]: "Bb5 is the engine's choice. Answer with ...Bg4: develop as fast as you can.",
    [N + " Bb5 Bg4 Bxc6+ bxc6"]: "Take back towards the centre.",
    [N + " Bb5 Bg4 Bxc6+ bxc6 dxe5 Qxd1+"]: "Trade queens with check.",
    [N + " Bb5 Bg4 Bxc6+ bxc6 dxe5 Qxd1+ Kxd1 O-O-O+"]: "The key in these positions is the long castle, here with check.",
    [N + " Bb5 Bg4 Bxc6+ bxc6 dxe5 Qxd1+ Kxd1 O-O-O+ Bd2 Nd7"]: "...Nd7. For a moment you are two pawns down, but the pin on d2 lets you win one back with ...Nxe5.",
    [N + " Bb5 Bg4 O-O exd4"]: "If White castles, take on d4.",
    [N + " Bb5 Bg4 O-O exd4 Re1+ Be7"]: "Block the check with the bishop.",
    [N + " Nxe5 Nxe5"]: "Take back on e5.",
    [N + " Nxe5 Nxe5 dxe5 Qxd1+"]: "Trade queens.",
    [N + " Nxe5 Nxe5 dxe5 Qxd1+ Kxd1 Ng4"]: "...Ng4 again. Here Bb5+ helps White hold the extra pawn, so this line is good for White.",
    [N + " Nxe5 Qxd4"]: "...Qxd4 is a bit better against Nxe5.",
    [N + " Nxe5 Qxd4 Qxd4 Nxd4"]: "Take back.",
    [N + " Nxe5 Qxd4 Qxd4 Nxd4 Bd3 Bf5"]: "Bd3 is the only move. Trade off that bishop.",
    [N + " Nxe5 Qxd4 Qxd4 Nxd4 Bd3 Bf5 Bxf5 Nxf5"]: "Take back with the knight.",
    [N + " Nxe5 Qxd4 Qxd4 Nxd4 Bd3 Bf5 Bxf5 Nxf5 O-O Nd4"]: "The knight goes right back to d4 and hits c2. White's pawns are a mess.",
    [N + " c3 e4"]: "If White never takes, push past with ...e4.",
    [N + " c3 e4 Nfd2 Bd6"]: "Develop the bishop and castle quickly.",
    [T + " Bb5 Qd5"]: "Against an early Bb5, ...Qd5 is good: it hits the bishop and g2.",
    [T + " Bb5 Qd5 Bxc6+ Qxc6"]: "Take back with the queen.",
    [T + " Bb5 Qd5 Bxc6+ Qxc6 Nf3 Bg4"]: "Develop with ...Bg4.",
    [T + " Be3 e5"]: "Against Be3, play ...e5.",
    [T + " c3 e5"]: "Against c3, play ...e5.",
    [T + " c3 e5 Nf3 e4"]: "Push on with ...e4 and kick the knight."
  }
};
