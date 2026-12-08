/* Source: GothamChess, "Want To Crush The London System?" (Nc8rzTIfFCw). Moves: the PGN in the description.
   Notes: my own words, from the theory part of the video. */
const T = "d4 d5 Bf4 c5";
const M = T + " e3 cxd4 exd4 Nc6 c3 f6";
module.exports = {
  id: "anti-london",
  title: "Beating the London System",
  catalog: "Beating the London System",
  side: "black",
  art: "...f6!?",
  blurb: "A rare weapon for Black against the London: ...c5, take on d4, then ...f6, ...g5 and ...e5 to grab the centre and attack.",
  videos: [{ id: "Nc8rzTIfFCw", title: "Want To Crush The London System?" }],
  pgn: `1. d4 d5 2. Bf4 (2. Nf3 Nc6 (2... Bf5) (2... Nf6 3. Bf4 Bg4 4. e3 e6 5. Bd3 Bd6 6. O-O Qe7 7. c3) 3. c4 Bg4) 2... c5 3. e3 (3. dxc5 Nc6 4. Nf3 f6) (3. c3 Nc6 4. Nf3 Bg4 5. e3 e6) 3... cxd4 4. exd4 Nc6 5. c3 f6 6. Nf3 g5 7. Bg3 h5 8. h4 g4 9. Nfd2 Bf5 *`,
  intro: "Against the London you play ...d5 and then ...c5 at once. The key idea is ...f6, delaying the g8 knight so that ...e5 and ...g5 can push White's London bishop around. GothamChess says it leads to a playable game, not a forced win.",
  chapterRoots: ["d4 d5 Bf4", "d4 d5 Nf3"],
  names: {
    ["d4 d5 Bf4"]: "2.Bf4",
    ["d4 d5 Nf3"]: "2.Nf3 first",
    [T + " e3"]: "3.e3, the main line",
    [T + " dxc5"]: "3.dxc5",
    [T + " c3"]: "3.c3",
    ["d4 d5 Nf3 Nc6"]: "2...Nc6",
    ["d4 d5 Nf3 Bf5"]: "2...Bf5",
    ["d4 d5 Nf3 Nf6"]: "2...Nf6"
  },
  notes: {
    "d4 d5": "Answer d4 with ...d5.",
    [T]: "Attack at once with ...c5, giving up a pawn from the side to get your central pawns going.",
    [T + " e3 cxd4"]: "Most players defend with e3. Simply take on d4.",
    [T + " e3 cxd4 exd4 Nc6"]: "Develop the knight. If the queen had taken, ...Nc6 would hit it.",
    [M]: "...f6! A move played in a tiny fraction of games. You delay the g8 knight and prepare ...e5.",
    [M + " Nf3 g5"]: "White stopped ...e5 with Nf3, so go further: ...g5 hits the London bishop.",
    [M + " Nf3 g5 Bg3 h5"]: "Push ...h5. You can also play ...Nh6 and ...Nf5 to hunt the bishop.",
    [M + " Nf3 g5 Bg3 h5 h4 g4"]: "...g4 kicks the knight out of the middle.",
    [M + " Nf3 g5 Bg3 h5 h4 g4 Nfd2 Bf5"]: "Develop the bishop. You have a massive space advantage. A Qh5+ check is never scary: just block with ...g6.",
    [T + " dxc5 Nc6"]: "If White grabs on c5, develop with ...Nc6 and aim for ...e5. White cannot hold the pawn easily.",
    [T + " dxc5 Nc6 Nf3 f6"]: "...f6 prepares ...e5. With two central pawns, Black is already doing very well.",
    [T + " c3 Nc6"]: "Against c3, develop the knight.",
    [T + " c3 Nc6 Nf3 Bg4"]: "Pin the knight.",
    [T + " c3 Nc6 Nf3 Bg4 e3 e6"]: "Then ...e6. You will win the pawn back or keep a comfortable game.",
    "d4 d5 Nf3 Nc6": "Against 2.Nf3, ...Nc6 is GothamChess's aggressive choice. If White plays the London, ...Bg4, ...f6 and ...e5 follow.",
    "d4 d5 Nf3 Nc6 c4 Bg4": "The drawback: White can play c4, a Queen's Gambit. Then you are in a Chigorin. Pin the knight with ...Bg4.",
    "d4 d5 Nf3 Bf5": "Or play a reverse London with ...Bf5 and wait to see what White does.",
    "d4 d5 Nf3 Nf6": "...Nf6 is the classical choice, but then the ...f6 and ...e5 idea is gone.",
    "d4 d5 Nf3 Nf6 Bf4 Bg4": "Pin the knight.",
    "d4 d5 Nf3 Nf6 Bf4 Bg4 e3 e6": "Support d5 with ...e6.",
    "d4 d5 Nf3 Nf6 Bf4 Bg4 e3 e6 Bd3 Bd6": "Bring out the bishop.",
    "d4 d5 Nf3 Nf6 Bf4 Bg4 e3 e6 Bd3 Bd6 O-O Qe7": "...Qe7 prepares long castling and a pawn storm."
  }
};
