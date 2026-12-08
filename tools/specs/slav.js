/* Source: GothamChess, "Learn the Slav Defense | 10-Minute Chess Openings" (cs54KXnGc-0).
   The video has no move list: every line is built from moves spoken in it. A few White moves the video leaves open
   (6.e3 in the Semi-Slav, 5.Bd3 and 5.Bg2) are my choice of normal moves. Notes: my own words. */
const T = "d4 d5 c4 c6 Nf3 Nf6 Nc3";
module.exports = {
  id: "slav",
  title: "The Slav Defence",
  catalog: "Slav Defense",
  side: "black",
  art: "2...c6",
  blurb: "The d5 and c6 setup against 1.d4 and 1.c4: the open Slav, the solid Semi-Slav triangle, and the 'London with Black' with ...Bf5.",
  videos: [{ id: "cs54KXnGc-0", title: "Learn the Slav Defense | 10-Minute Chess Openings" }],
  pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 (4. e3 Bf5 5. Nc3 e6) (4. g3 Bf5 5. Bg2 e6) 4... e6 (4... dxc4 5. a4) (4... a6) (4... g6) 5. Bg5 Nbd7 6. e3 (6. cxd5 exd5) 6... Bd6 7. Bd3 b6 *`,
  extraLines: ["c4 c6 Nc3 d5"],
  intro: "The Slav is the d5 and c6 setup against everything except 1.e4 (where it is the Caro-Kann). After 3.Nf3 Nf6 4.Nc3 you choose: the open Slav with ...dxc4, the Semi-Slav triangle with ...e6, the Chebanenko with ...a6 or the Schlechter with ...g6.",
  chapterRoots: [T],
  names: {
    [T]: "4.Nc3: the main position",
    [T + " e6"]: "4...e6: the Semi-Slav",
    [T + " dxc4"]: "4...dxc4: the open Slav",
    [T + " a6"]: "4...a6: the Chebanenko",
    [T + " g6"]: "4...g6: the Schlechter",
    ["d4 d5 c4 c6 Nf3 Nf6 e3"]: "4.e3: ...Bf5",
    ["d4 d5 c4 c6 Nf3 Nf6 g3"]: "4.g3: Catalan style",
    ["c4 c6"]: "Against the English"
  },
  notes: {
    "d4 d5": "...d5.",
    "d4 d5 c4 c6": "Against the Queen's Gambit, ...c6: the Slav. You defend d5 with a pawn and keep the light-squared bishop free.",
    "d4 d5 c4 c6 Nf3 Nf6": "Develop the knight.",
    [T + " dxc4"]: "The open Slav: take on c4 for a moment, then develop naturally. White's main reply is a4, stopping ...b5. You need to know theory here.",
    [T + " e6"]: "The Semi-Slav: a triangle of pawns. Solid, a bit passive, and very system-based.",
    [T + " e6 Bg5 Nbd7"]: "Against Bg5, put the knight on d7.",
    [T + " e6 Bg5 Nbd7 cxd5 exd5"]: "If White takes on d5, take back with the e-pawn. It opens your bishop.",
    [T + " e6 Bg5 Nbd7 e3 Bd6"]: "Develop the bishop to d6 (or e7).",
    [T + " e6 Bg5 Nbd7 e3 Bd6 Bd3 b6"]: "...b6 and ...Bb7. A good White player will hit back with e4 at the right moment, so learn the theory if you like this setup.",
    [T + " a6"]: "The Chebanenko: ...a6 prepares ...b5.",
    [T + " g6"]: "The Schlechter: ...g6 and ...Bg7.",
    ["d4 d5 c4 c6 Nf3 Nf6 e3 Bf5"]: "Against e3, get the bishop out to f5 before it is locked in. Beware Qb3, which hits b7 and d5.",
    ["d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6"]: "Then ...e6, ...Nbd7 and ...Bd6: the London System with Black.",
    ["d4 d5 c4 c6 Nf3 Nf6 g3 Bf5"]: "Against a Catalan with g3, develop the bishop...",
    ["d4 d5 c4 c6 Nf3 Nf6 g3 Bf5 Bg2 e6"]: "...then ...e6.",
    "c4 c6": "Against the English, ...c6...",
    "c4 c6 Nc3 d5": "...and ...d5. White can hardly avoid a main-line Slav now."
  }
};
