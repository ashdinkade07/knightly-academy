/* Source: GothamChess, "Learn the London System | 10-Minute Chess Openings" (49H728S_VjM).
   The video has no move list: every line is built from moves spoken in it. Black's 7...b6 in the main line and
   Black's 3...e6 and 4...Nf6 in the ...Bf5 line are my choice of normal moves. In the ...Qb6 trap the caption says
   "knight d5", but 5.Nxd5 (engine: about +6 here) is used rather than 5.Nb5. Notes: my own words. */
const M = "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 Nc6 c3";
const G = "d4 Nf6 Bf4 g6 Nc3";
module.exports = {
  id: "london-attack",
  title: "The London System: Attacking Ideas",
  catalog: "London System: Attacking Ideas",
  side: "white",
  art: "Bf4 Nc3 h4",
  blurb: "A sharper London: the Ne5 clamp, Nc3 tricks against ...Qb6, Qb3 against an early ...Bf5, h4-h5 against the fianchetto and the Vaganian Gambit.",
  videos: [{ id: "49H728S_VjM", title: "Learn the London System | 10-Minute Chess Openings" }],
  pgn: `1. d4 d5 (1... Nf6 2. Bf4 g6 (2... c5 3. d5 Qb6 (3... d6 4. Nc3) 4. Nc3 Qxb2 5. Bd2) 3. Nc3 d5 (3... Bg7 4. e4 d6 5. Qd2) 4. e3 Bg7 5. h4 O-O (5... h5 6. Nf3) 6. h5) 2. Bf4 Nf6 (2... c5 3. e3 Qb6 4. Nc3 Qxb2 5. Nxd5) (2... Bf5 3. c4 e6 4. Nc3 Nf6 5. Qb3) 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 Nc6 7. c3 b6 8. Nbd2 Qe7 9. Ne5 *`,
  intro: "The London has a lazy reputation, but you can put real pressure on your opponent. Watch how Black sets up: does ...c5 come, does the light-squared bishop come out early, does Black fianchetto? Each one has an aggressive answer.",
  chapterRoots: ["d4 d5 Bf4 Nf6", "d4 Nf6 Bf4 g6", "d4 Nf6 Bf4 c5"],
  names: {
    "d4 d5 Bf4 Nf6": "The Ne5 clamp",
    "d4 d5 Bf4 c5": "...c5 and ...Qb6: the Nc3 trick",
    "d4 d5 Bf4 Bf5": "Early ...Bf5: switch to c4 and Qb3",
    "d4 Nf6 Bf4 g6": "Against ...g6: Nc3",
    [G + " d5"]: "3...d5 4.e3 Bg7 5.h4!",
    [G + " Bg7"]: "3...Bg7 4.e4",
    "d4 Nf6 Bf4 c5": "Against 2...c5: d5",
    "d4 Nf6 Bf4 c5 d5 Qb6": "The Vaganian Gambit"
  },
  notes: {
    "d4 d5 Bf4": "Against ...d5, the bishop comes out to f4.",
    "d4 d5 Bf4 Nf6 e3": "e3. Hold back Nf3 for now.",
    "d4 d5 Bf4 Nf6 e3 e6 Nf3": "Now Nf3.",
    "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3": "Against the bishop trade offer, slide back one square. If Black takes, the h-file opens for your rook.",
    "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3": "Develop the bishop.",
    [M]: "Against ...Nc6, complete the pyramid with c3 first, so the knight can never jump to b4.",
    [M + " b6 Nbd2"]: "Now the other knight.",
    [M + " b6 Nbd2 Qe7 Ne5"]: "...Qe7 prepares ...e5, the million-dollar square. Hop in there first: the knight on e5 is backed by the pawn and the bishop. Next f4, and the queen goes to h5, f3 or h3.",
    "d4 d5 Bf4 c5 e3": "Against ...c5, e3 is always good. Don't take on c5.",
    "d4 d5 Bf4 c5 e3 Qb6 Nc3": "Against ...Qb6, the tricky Nc3. Taking on b2 is too dangerous.",
    "d4 d5 Bf4 c5 e3 Qb6 Nc3 Qxb2 Nxd5": "Nxd5! The knight takes a free centre pawn and threatens Nc7+ forking king and rook, and Black's queen is far from home. Nb5 also keeps an edge, but this wins a pawn and keeps every threat.",
    "d4 d5 Bf4 Bf5 c4": "Against an early ...Bf5, switch into a Queen's Gambit: c4.",
    "d4 d5 Bf4 Bf5 c4 e6 Nc3": "Develop.",
    "d4 d5 Bf4 Bf5 c4 e6 Nc3 Nf6 Qb3": "Qb3 hits b7, which the bishop left behind.",
    "d4 Nf6 Bf4": "Against ...Nf6, still Bf4.",
    [G]: "Against any ...g6 system, Nc3. It throws King's Indian players off.",
    [G + " Bg7 e4"]: "e4: now it is a Pirc, not what a King's Indian player wanted.",
    [G + " Bg7 e4 d6 Qd2"]: "Qd2, then Bh6 and long castling. Later f3, g4, h4 and h5.",
    [G + " d5 e3"]: "...d5 stops e4. Play e3.",
    [G + " d5 e3 Bg7 h4"]: "h4! Many strong grandmasters play this.",
    [G + " d5 e3 Bg7 h4 O-O h5"]: "If Black castles, h5. You can even give up a rook on the h-file for a devastating attack.",
    [G + " d5 e3 Bg7 h4 h5 Nf3"]: "Most players stop h5 with ...h5. Develop normally: a knight on e5, Bd3 at the pawns, a kingside storm and long castling.",
    "d4 Nf6 Bf4 c5 d5": "Against an early ...c5, push d5.",
    "d4 Nf6 Bf4 c5 d5 Qb6 Nc3": "The Vaganian Gambit: offer b2.",
    "d4 Nf6 Bf4 c5 d5 Qb6 Nc3 Qxb2 Bd2": "Bishop back to d2. Black has spent two tempi on the pawn; next comes e4 and f4 to overwhelm the centre.",
    "d4 Nf6 Bf4 c5 d5 d6 Nc3": "Against ...d6, the same ideas: Nc3, e4, Qd2 and long castling."
  }
};
