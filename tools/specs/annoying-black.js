/* Source: GothamChess, "5 Most ANNOYING Chess Openings" (pw1RV4eJYI8), the London (1:49) and Catalan (9:22) sections,
   where Levy talks as the player with the black pieces.
   The video has no move list: every line is built from moves spoken in it. Filler moves (my choice, not from the video):
   London: 3.e3 and 4.c3 in the ...Qb6 line, 3.e3 and 4.Nd2 in the ...Nh5 line, 5.Nbd2 and 6.c3 in the ...Be7/...Nh5 line.
   Catalan: 5.Bg2 before ...Bb4+, and 6...c6 as the setup move before ...Ne4 in the Stonewall idea; 4.Bg2 in the early ...b5 line.
   Left out as unclear: the Na3/...Nd5 London line (Levy says it may be good for White), the Jobava London (no Black answer given)
   and the "early ...b6" London setup (too many unstated moves).
   Notes: my own words. */
const L = "d4 Nf6 Bf4 e6 e3 c5";
const C = "d4 Nf6 c4 e6 Nf3 d5 g3";
module.exports = {
  id: "annoying-black",
  title: "Annoying Openings: Black vs the London and Catalan",
  catalog: "Annoying Openings: London and Catalan (Black)",
  side: "black",
  art: "...c5!",
  blurb: "How to meet two of the most annoying White systems: the ...c5 and ...Qb6 ideas and the ...Nh5 bishop hunt against the London, and the open Catalan with ...dxc4 and ...Bb4+.",
  videos: [{ id: "pw1RV4eJYI8", title: "5 Most ANNOYING Chess Openings" }],
  pgn: `1. d4 Nf6 2. Bf4 (2. Nf3 d5 3. Bf4 c5 4. e3 cxd4 (4... e6 5. Nbd2 Be7 6. c3 Nh5) 5. exd4 Bf5) (2. c4 e6 3. Nf3 d5 4. g3 dxc4 (4... Be7 5. Bg2 O-O 6. O-O dxc4 (6... c6 7. Qc2 Ne4 8. Nc3 f5) 7. Qc2 a6 8. a4) 5. Bg2 Bb4+ 6. Bd2 (6. Nbd2 b5) 6... a5 (6... Be7) (6... c5)) 2... e6 3. e3 c5 4. c3 (4. Nd2 cxd4 5. exd4 Nc6 6. c3) 4... Qb6 *`,
  extraLines: ["d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7"],
  intro: "The London and the Catalan are two of GothamChess's least favourite openings to face with Black. Neither has a refutation, so the aim is a setup you are comfortable in. Against the London strike with ...c5 and look for ...Qb6 or ...Nh5. Against the Catalan take the c4 pawn and check with ...Bb4+.",
  chapterRoots: ["d4 Nf6 Bf4", "d4 Nf6 Nf3 d5", "d4 Nf6 c4"],
  otherTitle: "Catalan: an early ...b5",
  names: {
    "d4 Nf6 Bf4": "London: ...e6 and ...c5",
    [L + " c3"]: "White plays c3: ...Qb6",
    [L + " Nd2"]: "The Nd2 setup: ...Nh5",
    "d4 Nf6 Nf3 d5": "London after 2.Nf3",
    "d4 Nf6 Nf3 d5 Bf4 c5 e3 cxd4": "Take on d4, then ...Bf5",
    "d4 Nf6 Nf3 d5 Bf4 c5 e3 e6": "...e6, ...Be7 and ...Nh5",
    "d4 Nf6 c4": "The Catalan",
    [C + " dxc4"]: "Open Catalan: ...Bb4+",
    [C + " Be7"]: "Closed Catalan",
    [C + " Be7 Bg2 O-O O-O c6"]: "The Stonewall idea"
  },
  notes: {
    "d4 Nf6 Bf4 e6": "Against an early Bf4, ...e6 first. You do not need to commit to ...d5 yet.",
    [L]: "...c5 is the best way to fight the London. It hits d4 at once.",
    [L + " c3 Qb6"]: "If White plays c3 too early, the queen comes to b6 and hits b2. This is why strong London players play Nd2 instead.",
    [L + " Nd2 cxd4"]: "Against the Nd2 setup, a quick trade on d4 to create an imbalance.",
    [L + " Nd2 cxd4 exd4 Nc6"]: "Develop and keep the pressure on d4. Do not play ...Nh5 here: with no knight on f3, Qxh5 wins it. The ...Nh5 idea needs White's knight on f3 to block the queen.",
    "d4 Nf6 Nf3 d5": "Against Nf3, ...d5 is fine. Any London will now be met with ...c5.",
    "d4 Nf6 Nf3 d5 Bf4 c5": "The same strike at d4.",
    "d4 Nf6 Nf3 d5 Bf4 c5 e3 cxd4": "Trade on d4 first.",
    "d4 Nf6 Nf3 d5 Bf4 c5 e3 cxd4 exd4 Bf5": "Then develop the bishop to f5, mirroring White. It is solid but very hard to win from.",
    "d4 Nf6 Nf3 d5 Bf4 c5 e3 e6": "Or keep the tension with ...e6.",
    "d4 Nf6 Nf3 d5 Bf4 c5 e3 e6 Nbd2 Be7": "Develop the bishop to e7.",
    "d4 Nf6 Nf3 d5 Bf4 c5 e3 e6 Nbd2 Be7 c3 Nh5": "...Nh5 instead of taking on d4. The knight goes after the London bishop.",
    "d4 Nf6 c4 e6": "...e6, and after Nf3 and g3 ...d5 gives the Catalan.",
    [C + " dxc4"]: "Take the pawn. Levy calls taking it the critical test of the Catalan.",
    [C + " dxc4 Bg2 Bb4+"]: "Check first. After the bishop trade or a retreat to e7, White's g2 bishop is a little off-target.",
    [C + " dxc4 Bg2 Bb4+ Bd2 a5"]: "...a5 supports the bishop and keeps the extra pawn in mind.",
    [C + " dxc4 Bg2 Bb4+ Bd2 Be7"]: "Rather than trading, step back. ...Bd6 is the other square.",
    [C + " dxc4 Bg2 Bb4+ Bd2 c5"]: "...c5 hits the centre at once.",
    [C + " dxc4 Bg2 Bb4+ Nbd2 b5"]: "Nbd2 makes little sense: just defend the pawn with ...b5 and keep it.",
    [C + " Be7"]: "The closed way: decline the pawn for now.",
    [C + " Be7 Bg2 O-O O-O dxc4"]: "Take on c4 only after both sides have castled.",
    [C + " Be7 Bg2 O-O O-O dxc4 Qc2 a6"]: "...a6 prepares ...b5. White usually plays a4 to stop it. The light-squared bishop then walks to the long diagonal.",
    [C + " Be7 Bg2 O-O O-O c6"]: "...c6 builds the triangle for a Stonewall setup.",
    [C + " Be7 Bg2 O-O O-O c6 Qc2 Ne4"]: "The knight jumps to e4.",
    [C + " Be7 Bg2 O-O O-O c6 Qc2 Ne4 Nc3 f5"]: "...f5, a Stonewall. The engine thinks it is a little worse for Black, but the g2 bishop is buried behind the pawns.",
    "d4 Nf6 Nf3 e6 g3 b5": "If White delays c4, ...b5 stops the main Catalan. It is a risk, and White often answers a4.",
    "d4 Nf6 Nf3 e6 g3 b5 Bg2 Bb7": "The bishop takes the long diagonal before White's does."
  }
};
