/* Source: GothamChess, "How to play the English Opening | 10-Minute Chess Openings" (va0s92praEM).
   The video has no move list: every line is built from moves spoken in it. Filler moves (my choice): Black's
   ...d6 in the 1...e5 line, ...d6 and ...Bg7 in the King's Indian line, and 5...d6 in the Symmetrical line.
   Notes: my own words. */
module.exports = {
  id: "english",
  title: "The English Opening",
  catalog: "English Opening",
  side: "white",
  art: "1.c4",
  blurb: "A flexible 1.c4: dodge the Nimzo and Grünfeld with Nc3 and e4, play the reverse Sicilian with g3 and Bg2, and know the Botvinnik setup against the copycat.",
  videos: [{ id: "va0s92praEM", title: "How to play the English Opening | 10-Minute Chess Openings" }],
  pgn: `1. c4 e5 (1... Nf6 2. Nc3 e6 (2... g6 3. e4 d6 4. d4 Bg7 5. Be2 O-O 6. Be3) 3. e4) (1... c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 d6 6. Nge2) (1... e6 2. g3 d5 3. Bg2 dxc4 4. Qa4+) 2. g3 Nf6 3. Bg2 Nc6 (3... d5 4. cxd5 Nxd5) 4. Nc3 Bc5 5. e3 d6 6. Nge2 *`,
  intro: "1.c4 takes your opponents out of 90% of their preparation, and it avoids certain openings: Nc3 and e4 shut out the Nimzo-Indian and the Grünfeld. Watch how Black sets up early and pick your plan.",
  chapterRoots: ["c4 e5", "c4 Nf6", "c4 c5"],
  otherTitle: "Against 1...e6: Catalan style",
  names: {
    "c4 e5": "1...e5: the reverse Sicilian",
    "c4 e5 g3 Nf6 Bg2 Nc6": "e3 and Nge2",
    "c4 e5 g3 Nf6 Bg2 d5": "3...d5: trade on d5",
    "c4 Nf6": "1...Nf6: Nc3 and e4",
    "c4 Nf6 Nc3 e6": "2...e6 3.e4",
    "c4 Nf6 Nc3 g6": "2...g6: the two-bishop King's Indian",
    "c4 c5": "The Symmetrical English",
    "c4 e6": "1...e6"
  },
  notes: {
    "c4": "1.c4, the English.",
    "c4 e5 g3": "Against ...e5 it is a reverse Sicilian, with an extra move for you. g3 and Bg2.",
    "c4 e5 g3 Nf6 Bg2": "Fianchetto.",
    "c4 e5 g3 Nf6 Bg2 Nc6 Nc3": "Develop.",
    "c4 e5 g3 Nf6 Bg2 Nc6 Nc3 Bc5 e3": "e3 and Nge2: a flexible setup. Nd5 is always an option.",
    "c4 e5 g3 Nf6 Bg2 Nc6 Nc3 Bc5 e3 d6 Nge2": "The knight goes to e2. Plan: expand on the queenside with a3, b4 and Rb1, maybe d4 later.",
    "c4 e5 g3 Nf6 Bg2 d5 cxd5": "If Black plays in the centre, make this trade and keep developing.",
    "c4 Nf6 Nc3": "GothamChess almost always plays Nc3 next and watches how Black develops.",
    "c4 Nf6 Nc3 e6 e4": "Against ...e6, e4! Your centre is ready, and Black cannot play a Nimzo-Indian.",
    "c4 Nf6 Nc3 g6 e4": "Against ...g6, e4 shuts out the Grünfeld. It becomes a King's Indian.",
    "c4 Nf6 Nc3 g6 e4 d6 d4": "Take the full centre.",
    "c4 Nf6 Nc3 g6 e4 d6 d4 Bg7 Be2": "The two-bishop line: Be2...",
    "c4 Nf6 Nc3 g6 e4 d6 d4 Bg7 Be2 O-O Be3": "...and Be3. Your knight stays on g1, so you can attack with g4, h4 and h5, then Qd2 and Bh6.",
    "c4 c5 Nc3": "Against the copycat Symmetrical English, the Botvinnik setup.",
    "c4 c5 Nc3 Nc6 g3": "Fianchetto.",
    "c4 c5 Nc3 Nc6 g3 g6 Bg2": "Bishop to g2.",
    "c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4": "e4: the Botvinnik pawns on c4 and e4.",
    "c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2": "Nge2, then d3 and maybe h3. Solid and flexible.",
    "c4 e6 g3": "Against ...e6 or ...c6, play like a Catalan.",
    "c4 e6 g3 d5 Bg2": "Giving away c4 is not dangerous.",
    "c4 e6 g3 d5 Bg2 dxc4 Qa4+": "Qa4+ wins the pawn back easily."
  }
};
