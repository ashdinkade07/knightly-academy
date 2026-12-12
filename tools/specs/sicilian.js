/* Sources: GothamChess, "The Sicilian Defense | 10-Minute Chess Openings" (qM4e7g2RukI) and
   "Play the Sicilian Defense like Beth Harmon" (65VWIFlc4C4), theory parts.
   Neither video has a move list: every line is built from moves spoken in them. Filler moves (my choice):
   White's 6.Be3 in the Dragon, 5.Nc3 in the Kan, 3.Nc3 after 2.Bc4, and Black's 7...O-O and 8...Nc6 in the Dragon.
   Notes: my own words. */
const O = "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3";
const E = "e4 c5 Nf3 e6 d4 cxd4 Nxd4";
module.exports = {
  id: "sicilian",
  title: "The Sicilian Defence",
  catalog: "Sicilian Defense Basics",
  side: "black",
  art: "1...c5",
  blurb: "A map of the Sicilian: the Najdorf and Dragon, the ...e6 systems, the accelerated Dragon, and simple answers to the Closed, Grand Prix, Alapin, Bc4 and Smith-Morra.",
  videos: [
    { id: "qM4e7g2RukI", title: "The Sicilian Defense | 10-Minute Chess Openings" },
    { id: "65VWIFlc4C4", title: "Play the Sicilian Defense like Beth Harmon" }
  ],
  pgn: `1. e4 c5 2. Nf3 (2. Nc3 a6 3. f4 b5 4. Nf3 Bb7 5. d3 e6) (2. c3 d5 (2... Nf6 3. e5 Nd5) 3. exd5 Qxd5 4. d4 Nf6 5. Nf3 Nc6) (2. Bc4 e6 3. Nc3 d5) (2. d4 cxd4 3. c3 dxc3 4. Nxc3) (2. b3 g6) 2... d6 (2... e6 3. d4 cxd4 4. Nxd4 a6 (4... Nc6 5. Nxc6 bxc6) (4... Nf6 5. Nc3 Bb4 (5... Nc6)) 5. Nc3 Qc7) (2... Nc6 3. d4 (3. Bb5 g6) 3... cxd4 4. Nxd4 g6) 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 (5... g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. O-O-O) *`,
  intro: "1...c5 controls the centre with a flank pawn: if White ever plays d4 you trade and keep two central pawns against one. GothamChess warns that the main lines are very theoretical. Below about 2000, prefer setups that overlap (the Dragon ideas with ...g6) or the trickier ...e6 systems.",
  chapterRoots: ["e4 c5 Nf3 d6", "e4 c5 Nf3 e6", "e4 c5 Nf3 Nc6"],
  otherTitle: "Closed Sicilian, Alapin and gambits",
  names: {
    "e4 c5 Nf3 d6": "2...d6: Najdorf and Dragon",
    [O + " a6"]: "5...a6: the Najdorf",
    [O + " g6"]: "5...g6: the Dragon",
    "e4 c5 Nf3 e6": "2...e6 systems",
    [E + " a6"]: "The Kan",
    [E + " Nc6"]: "The Taimanov",
    [E + " Nf6"]: "The Pin and Four Knights",
    "e4 c5 Nf3 Nc6": "2...Nc6: the accelerated Dragon",
    "e4 c5 Nf3 Nc6 Bb5": "3.Bb5: the Rossolimo",
    "e4 c5 Nc3": "The Closed and Grand Prix: ...a6 and ...b5",
    "e4 c5 c3": "2.c3: the Alapin",
    "e4 c5 Bc4": "2.Bc4",
    "e4 c5 d4": "The Smith-Morra Gambit",
    "e4 c5 b3": "2.b3"
  },
  notes: {
    "e4 c5": "The Sicilian. If d4 ever comes, you trade and keep two central pawns against one.",
    "e4 c5 Nf3 d6": "...d6, as Beth Harmon plays it.",
    "e4 c5 Nf3 d6 d4 cxd4": "Trade.",
    "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6": "...Nf6 hits e4 and makes White defend.",
    [O + " a6"]: "The Najdorf: ...a6 covers b5 and prepares ...b5. Your rook will use the c-file. White has about 15 serious replies, so this is for well-prepared players.",
    [O + " g6"]: "The Dragon: ...g6 and ...Bg7. The bishop breathes fire down the long diagonal.",
    [O + " g6 Be3 Bg7"]: "Fianchetto.",
    [O + " g6 Be3 Bg7 f3 O-O"]: "White's f3 stops ...Ng4, which would trade off the bishop on e3.",
    [O + " g6 Be3 Bg7 f3 O-O Qd2 Nc6"]: "White wants Bh6 to trade your dragon bishop.",
    [O + " g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O"]: "Opposite-side castling: White storms with g4 and h5, you counter on the c-file and with ...d5, ...a6 and ...b5.",
    "e4 c5 Nf3 e6": "...e6 takes the game in a different direction. GothamChess's favourite branch.",
    [E + " a6"]: "The Kan: ...a6...",
    [E + " a6 Nc3 Qc7"]: "...and ...Qc7. Strange-looking but tricky. The bishop and queen like to team up on the dark squares.",
    [E + " Nc6"]: "The Taimanov: ...Nc6, later ...a6 and ...Qc7.",
    [E + " Nc6 Nxc6 bxc6"]: "If White trades, take with the b-pawn and push in the centre.",
    [E + " Nf6"]: "...Nf6 hits e4.",
    [E + " Nf6 Nc3 Bb4"]: "The Pin Variation: highly recommended for lower-rated players.",
    [E + " Nf6 Nc3 Nc6"]: "The Four Knights: very tactical, with lots of ...Qb6 ideas.",
    "e4 c5 Nf3 Nc6": "...Nc6, Magnus Carlsen's choice.",
    "e4 c5 Nf3 Nc6 d4 cxd4": "Take.",
    "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6": "The accelerated Dragon: ...g6 at once, without ...d6.",
    "e4 c5 Nf3 Nc6 Bb5 g6": "Against the Rossolimo, you can still play dragon style with ...g6 and ...Bg7.",
    "e4 c5 Nc3 a6": "Against the Closed Sicilian, an early ...a6. Don't commit your centre pawns yet.",
    "e4 c5 Nc3 a6 f4 b5": "Take space on the queenside.",
    "e4 c5 Nc3 a6 f4 b5 Nf3 Bb7": "The bishop on b7 cuts across the board.",
    "e4 c5 Nc3 a6 f4 b5 Nf3 Bb7 d3 e6": "...e6, then play for ...d5. Be the one who opens the position.",
    "e4 c5 c3 d5": "Against the Alapin, the easiest answer is ...d5.",
    "e4 c5 c3 d5 exd5 Qxd5": "Your queen comes out, but White has no Nc3 to hit it, because the pawn is on c3.",
    "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6": "Develop both knights to their main squares.",
    "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Nc6": "Then the bishop comes out. Very simple.",
    "e4 c5 c3 Nf6": "The other option: hit e4 with the knight.",
    "e4 c5 c3 Nf6 e5 Nd5": "The knight jumps to the middle. Develop around it.",
    "e4 c5 Bc4 e6": "Bc4 is rarely good: push ...e6...",
    "e4 c5 Bc4 e6 Nc3 d5": "...and ...d5, hitting the bishop and fighting for the centre. It is the thematic break, but it is risky here: White can play exd5 exd5 Bxd5 and win a pawn, so many players prefer the calmer ...a6 first.",
    "e4 c5 d4 cxd4": "The Smith-Morra Gambit.",
    "e4 c5 d4 cxd4 c3 dxc3": "Taking two pawns is allowed, but White develops very fast. Learn a line against it.",
    "e4 c5 b3 g6": "Against 2.b3, ...g6 is fine."
  }
};
