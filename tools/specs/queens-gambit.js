/* Source: GothamChess, "How To Play The Queen's Gambit" (mtsabsZ4wG4), White half.
   The video has no move list: every line is built from moves spoken in it. Filler moves (my choice): 6...Nbd7 and
   7...c6 in the solid QGD line, and 4...Nc6 in the Albin. In the "fish hook" line, Black's 8...Ne4 is my reading of
   "if they play here". Notes: my own words. */
const Q = "d4 d5 c4";
const D = Q + " e6 Nc3 Nf6 Nf3 Be7 Bg5 O-O";
module.exports = {
  id: "queens-gambit",
  title: "The Queen's Gambit",
  catalog: "Queen's Gambit Essentials",
  side: "white",
  art: "2.c4",
  blurb: "1.d4 d5 2.c4: punish the Accepted with e4 and a4, set the h4 'fish hook' in the Declined, hit b7 with Qb3 in the Slav, and handle the Albin.",
  videos: [{ id: "mtsabsZ4wG4", title: "How To Play The Queen's Gambit" }],
  pgn: `1. d4 d5 2. c4 e6 (2... dxc4 3. e4 b5 4. a4 c6 (4... a6 5. axb5 axb5 6. Rxa8) 5. axb5 cxb5 6. Nc3) (2... c6 3. Nf3 Nf6 4. Nc3 Bf5 5. Qb3) (2... Nf6 3. cxd5 Nxd5 (3... Qxd5 4. Nc3) 4. e4) (2... e5 3. dxe5 d4 4. Nf3 Nc6 5. g3) 3. Nc3 Nf6 4. Nf3 Be7 5. Bg5 O-O 6. Qc2 (6. e3 Nbd7 7. Rc1 c6 8. Bd3) 6... h6 7. h4 hxg5 8. hxg5 Ne4 9. Nxe4 dxe4 10. Qxe4 *`,
  intro: "The Queen's Gambit: you offer the c-pawn to win two central pawns against one. Against the Declined, GothamChess recommends both knights out, then the bishop to g5 or f4.",
  chapterRoots: [Q + " e6", Q + " dxc4", Q + " c6"],
  otherTitle: "...Nf6 and the Albin",
  names: {
    [Q + " e6"]: "The Queen's Gambit Declined",
    [D + " Qc2"]: "6.Qc2: the fish hook",
    [D + " e3"]: "6.e3: the solid plan",
    [Q + " dxc4"]: "The Queen's Gambit Accepted",
    [Q + " dxc4 e4 b5 a4 c6"]: "4...c6",
    [Q + " dxc4 e4 b5 a4 a6"]: "4...a6",
    [Q + " c6"]: "The Slav: Qb3",
    [Q + " Nf6"]: "2...Nf6",
    [Q + " e5"]: "The Albin Countergambit"
  },
  notes: {
    [Q]: "2.c4, the Queen's Gambit. You offer a pawn to win the centre.",
    [Q + " e6 Nc3"]: "Against the Declined, bring both knights out.",
    [Q + " e6 Nc3 Nf6 Nf3"]: "Second knight.",
    [Q + " e6 Nc3 Nf6 Nf3 Be7 Bg5"]: "Bishop to g5 (or f4).",
    [D + " Qc2"]: "If Black castles quickly, you don't have to castle. Qc2 lines up on h7.",
    [D + " Qc2 h6 h4"]: "h4!? The fish hook. You set bait: you want Black to take the bishop.",
    [D + " Qc2 h6 h4 hxg5 hxg5"]: "Now your queen and rook both hit down the h-file.",
    [D + " Qc2 h6 h4 hxg5 hxg5 Ne4 Nxe4"]: "Take.",
    [D + " Qc2 h6 h4 hxg5 hxg5 Ne4 Nxe4 dxe4 Qxe4"]: "Qxe4, and good luck stopping the queen from reaching h7.",
    [D + " e3"]: "The solid way: e3 only after the bishop is out.",
    [D + " e3 Nbd7 Rc1"]: "Bring the rook to the party.",
    [D + " e3 Nbd7 Rc1 c6 Bd3"]: "Bd3, castle, then aim for e4. A slow, positional game.",
    [Q + " dxc4 e4"]: "Against the Accepted, take the full centre.",
    [Q + " dxc4 e4 b5 a4"]: "If Black defends the pawn with ...b5, undermine it with a4.",
    [Q + " dxc4 e4 b5 a4 a6 axb5"]: "Against ...a6, take.",
    [Q + " dxc4 e4 b5 a4 a6 axb5 axb5 Rxa8"]: "Black can't take back: the rook on a8 hangs.",
    [Q + " dxc4 e4 b5 a4 c6 axb5"]: "Against ...c6, take once...",
    [Q + " dxc4 e4 b5 a4 c6 axb5 cxb5 Nc3"]: "...and Nc3. b5 is hard to defend: if ...a6, Nxb5 works because of the pin on the a-file.",
    [Q + " c6 Nf3"]: "Against the Slav, develop all the same.",
    [Q + " c6 Nf3 Nf6 Nc3"]: "Second knight.",
    [Q + " c6 Nf3 Nf6 Nc3 Bf5 Qb3"]: "Once the bishop leaves c8, Qb3 hits b7. It works a lot against beginners.",
    [Q + " Nf6 cxd5"]: "Against ...Nf6, just take.",
    [Q + " Nf6 cxd5 Nxd5 e4"]: "Take the full centre.",
    [Q + " Nf6 cxd5 Qxd5 Nc3"]: "If the queen takes, Nc3 with tempo, then Nf3 and e4.",
    [Q + " e5 dxe5"]: "The Albin is a little dangerous. Take.",
    [Q + " e5 dxe5 d4 Nf3"]: "Black lodges a pawn on d4. Nf3 and learn one line.",
    [Q + " e5 dxe5 d4 Nf3 Nc6 g3"]: "A g3 setup is one way. Playing 2.Nf3 first avoids the Albin completely."
  }
};
