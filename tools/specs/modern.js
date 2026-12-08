/* The Modern Defense: 1...g6 against everything.
   Source: the Lichess masters database (explorer.lichess.ovh/masters), grown with tools/tree-from-games.js.
   White's moves are the ones masters play most at each point (branches where at least 15% of games go another way).
   Black's moves follow one plan, ...g6, ...Bg7, ...d6, then ...a6 and ...b5 against e4 setups and ...Nd7 and ...e5
   against c4 setups, always using a move that masters really play in that position.
   Not taken from any paid course. Game counts quoted in the notes are from the database on 2026-12-08.
   Notes: my own words. */
const MAIN = "e4 g6 d4 Bg7 Nc3 d6";
const NF3 = "e4 g6 d4 Bg7 Nf3 d6";
const AV = "d4 g6 c4 Bg7 Nc3 d6 e4 Nd7";
const ENG = "c4 g6 Nc3 Bg7 g3 d6 Bg2 Nf6";
module.exports = {
  id: "modern",
  title: "The Modern Defense",
  catalog: "The Modern Defense",
  side: "black",
  art: "1...g6",
  blurb: "One setup against every first move: ...g6, ...Bg7 and ...d6, then hit back with ...a6 and ...b5 or ...e5. Lines follow what masters play most, with the game numbers in the notes.",
  videos: [],
  pgn: "1. e4 g6 *",
  extraLines: [
    MAIN + " Be3 a6 Qd2 b5 f3 Nd7 h4 Ngf6 O-O-O Bb7",
    MAIN + " Be3 a6 a4 Nd7 Nf3 b6",
    MAIN + " f4 a6 Nf3 b5 Bd3 Nd7 e5 Bb7 O-O c5",
    NF3 + " Nc3 a6 Be3 b5 Bd3 Nd7 a4 b4 Ne2 c5",
    NF3 + " Nc3 a6 a4 Nd7 Bc4 e6",
    NF3 + " Bc4 a6 O-O e6 Re1 Ne7",
    NF3 + " Be2 Nd7 O-O e5 dxe5 dxe5",
    AV + " Nf3 e5 Be2 c6 O-O Ngf6 d5 c5",
    AV + " Be3 e5 d5 Ne7",
    "d4 g6 c4 Bg7 Nc3 d6 Nf3 Nd7 g3 Ngf6 Bg2 e5 O-O O-O e4 a6",
    "Nf3 g6 d4 Bg7 g3 d6 Bg2 Nd7 O-O Ngf6 c4 O-O Nc3 e5 e4 a6",
    ENG + " e4 c5 Nge2 Nc6 O-O O-O d3 a6",
    ENG + " Nf3 O-O O-O c6 d3 a6 Rb1 b5",
    ENG + " d4 O-O Nf3 c5 O-O Nc6 d5 Na5"
  ],
  intro: "The Modern Defense is a system: you play ...g6, ...Bg7 and ...d6 against almost anything and let White build a big centre. Then you strike at it. Against e4 setups the usual punch is ...a6 and ...b5 on the queenside. Against c4 setups it is ...Nd7 and ...e5. White's moves in this course are the ones masters play most.",
  chapterRoots: [MAIN, NF3, "d4 g6 c4", "Nf3", "c4"],
  maxChapters: 6,
  names: {
    [MAIN]: "1.e4 with Nc3",
    [MAIN + " Be3"]: "The 150 Attack: Be3 and Qd2",
    [MAIN + " Be3 a6 a4"]: "White stops ...b5 with a4",
    [MAIN + " f4"]: "The Pseudo-Austrian: f4",
    [NF3]: "1.e4 with Nf3",
    [NF3 + " Nc3"]: "Classical: Nf3 and Nc3",
    [NF3 + " Bc4"]: "The bishop on c4",
    [NF3 + " Be2"]: "The quiet Be2",
    "d4 g6 c4": "1.d4 with c4",
    "d4 g6 c4 Bg7 Nc3 d6 e4": "The Averbakh: e4 with c4",
    "d4 g6 c4 Bg7 Nc3 d6 Nf3": "Nf3 and the fianchetto",
    "Nf3": "1.Nf3: the fianchetto",
    "c4": "1.c4: the English",
    [ENG + " e4"]: "The Botvinnik setup: e4",
    [ENG + " Nf3"]: "Quiet Nf3",
    [ENG + " d4"]: "White plays d4"
  },
  summaries: {
    [MAIN]: "The main line. White builds the centre with Nc3 and you answer Be3 with ...a6 and ...b5, and f4 with the same idea.",
    [NF3]: "White plays a calm Nf3. You still aim for ...a6 and ...b5, or switch to ...Nd7 and ...e5.",
    "d4 g6 c4": "Against a wide centre with c4, the bishop on g7 and the ...e5 break are your weapons.",
    "Nf3": "A slow fianchetto from White. Develop the same way and break with ...e5.",
    "c4": "Against the English, set up with ...Nf6 and play on the queenside."
  },
  sanNotes: {
    "g6": "Make room for the bishop on g7.",
    "Bg7": "The bishop on the long diagonal is the heart of this opening. It aims straight at d4 and the queenside.",
    "d6": "Control e5 and open the c8 bishop. You let White have the centre for now.",
    "a6": "Prepare ...b5. The queenside pawns will grab space and hit White's knight.",
    "b5": "Gain space and threaten ...b4 to kick the knight off c3.",
    "Nd7": "The knight goes to d7, not f6, so it supports ...e5 and ...c5.",
    "Ngf6": "Now develop the other knight and get ready to castle.",
    "Bb7": "Put the bishop on the long diagonal too. Both bishops now aim at White's centre.",
    "c5": "Hit the centre from the side. This is the key break in many Modern lines.",
    "e5": "Strike the centre with the e-pawn.",
    "O-O": "Castle and finish your development.",
    "Nf6": "Develop the knight to its natural square.",
    "c6": "Prepare ...b5 or ...d5 and keep the bishop's diagonal open."
  },
  notes: {
    "e4 g6": "The Modern: ...g6 first, and the bishop goes to g7.",
    "e4 g6 d4": "White takes the full centre. Masters play 2.d4 in about 95% of games here.",
    [MAIN]: "...d6 is the most popular setup, chosen in over 15,000 master games. Black scores about 47% from there, normal for the second player.",
    [MAIN + " Be3"]: "The 150 Attack idea: Be3, Qd2 and maybe Bh6 to swap your best bishop.",
    [MAIN + " Be3 a6"]: "...a6 is the main answer. Get ready for ...b5 before White's attack arrives.",
    [MAIN + " Be3 a6 Qd2 b5"]: "Grab queenside space. In about 1,500 master games Black scores 50% here.",
    [MAIN + " Be3 a6 Qd2 b5 f3 Nd7"]: "The knight goes to d7 to keep ...c5 and ...e5 possible.",
    [MAIN + " Be3 a6 Qd2 b5 f3 Nd7 h4"]: "White goes for the king with h4-h5. Your plan is just as quick on the other wing.",
    [MAIN + " Be3 a6 Qd2 b5 f3 Nd7 h4 Ngf6 O-O-O Bb7"]: "Castling on opposite sides means a race. Your queenside pawns are already moving.",
    [MAIN + " Be3 a6 a4"]: "a4 stops ...b5 for good.",
    [MAIN + " Be3 a6 a4 Nd7 Nf3 b6"]: "...b6 keeps a flexible queenside and prepares ...Bb7 and ...e6 or ...c5.",
    [MAIN + " f4"]: "f4 grabs even more centre and threatens e5.",
    [MAIN + " f4 a6"]: "Same plan: ...a6 and ...b5.",
    [MAIN + " f4 a6 Nf3 b5 Bd3 Nd7 e5"]: "White pushes e5 to cramp you.",
    [MAIN + " f4 a6 Nf3 b5 Bd3 Nd7 e5 Bb7 O-O c5"]: "Hit the centre with ...c5 while White's pawns are stretched.",
    [NF3]: "Against Nf3 the setup is the same.",
    [NF3 + " Nc3 a6 Be3 b5 Bd3 Nd7 a4 b4"]: "Push on with ...b4 and kick the knight.",
    [NF3 + " Nc3 a6 Be3 b5 Bd3 Nd7 a4 b4 Ne2 c5"]: "Now ...c5 hits d4 at once.",
    [NF3 + " Nc3 a6 a4 Nd7 Bc4 e6"]: "...e6 blunts the bishop on c4 and keeps f7 safe.",
    [NF3 + " Bc4"]: "The bishop eyes f7.",
    [NF3 + " Bc4 a6 O-O e6"]: "Close the bishop's diagonal with ...e6.",
    [NF3 + " Bc4 a6 O-O e6 Re1 Ne7"]: "The knight goes to e7, ready for ...b5, ...Bb7 and ...d5 or ...c5.",
    [NF3 + " Be2 Nd7 O-O e5"]: "Against a quiet setup, hit the centre with ...e5.",
    [NF3 + " Be2 Nd7 O-O e5 dxe5 dxe5"]: "Take back with the pawn. The position is balanced and the g7 bishop is ready for later.",
    "d4 g6 c4": "White takes space with c4 as well.",
    [AV]: "Against a big centre with c4 and e4, ...Nd7 prepares ...e5 and keeps ...c5 ready.",
    [AV + " Nf3 e5"]: "Strike the centre straight away.",
    [AV + " Nf3 e5 Be2 c6 O-O Ngf6 d5 c5"]: "When White closes the centre with d5, ...c5 shuts the queenside too. Later you play ...f5.",
    [AV + " Be3 e5 d5 Ne7"]: "The knight heads for f5 or c8 behind the locked centre. Plan ...f5 next.",
    "d4 g6 c4 Bg7 Nc3 d6 Nf3 Nd7 g3 Ngf6 Bg2 e5 O-O O-O e4 a6": "A King's Indian structure. ...a6 prepares ...b5 or keeps a knight off b5.",
    "Nf3 g6 d4 Bg7 g3 d6 Bg2 Nd7 O-O Ngf6 c4 O-O Nc3 e5 e4 a6": "Different move order, same plan: ...e5, castle, then ...a6.",
    [ENG]: "Against the English, develop with ...Nf6.",
    [ENG + " e4 c5"]: "Against the Botvinnik pawn chain, ...c5 fights for d4.",
    [ENG + " e4 c5 Nge2 Nc6 O-O O-O d3 a6"]: "...a6 and then ...Rb8 and ...b5 open the queenside.",
    [ENG + " Nf3 O-O O-O c6 d3 a6 Rb1 b5"]: "The queenside break arrives.",
    [ENG + " d4 O-O Nf3 c5 O-O Nc6 d5 Na5"]: "The knight hits c4. ...a6 and ...b5 come next."
  }
};
