/* Source: GothamChess, "Learn the Stonewall Defense & Attack | 10-Minute Chess Openings" (4_brAnORWGw), Black half.
   The video has no move list. Black's moves (...d5, ...e6, ...c6, ...f5, ...Nf6, ...Bd6, ...O-O) are the ones spoken in
   the video; White's moves after 3.Nf3 (e3, Bd3, O-O, b3) and 2.Nc3 are my choice of normal moves. Notes: my own words. */
const T = "d4 d5 c4 e6 Nf3 c6";
module.exports = {
  id: "stonewall-dutch",
  title: "The Stonewall Defence",
  catalog: "Dutch Defense: Stonewall",
  side: "black",
  art: "...d5 ...e6 ...f5",
  blurb: "The Stonewall for Black: pawns on c6, d5, e6 and f5, a knight on e4 and a rook lift for a kingside attack.",
  videos: [{ id: "4_brAnORWGw", title: "Learn the Stonewall Defense & Attack | 10-Minute Chess Openings" }],
  pgn: `1. d4 d5 2. c4 e6 3. Nf3 c6 4. e3 f5 5. Bd3 Nf6 6. O-O Bd6 7. b3 O-O *`,
  extraLines: ["c4 e6 Nc3 d5"],
  intro: "The Stonewall works with Black too, but only against d4, c4 and Nf3 openings. Against 1.e4 there is no Stonewall. Put the pawns on c6, d5, e6 and f5 first, then ...Nf6, ...Bd6 and castle. Some White moves here are filler: the video only names Black's setup.",
  names: {
    [T]: "Against the Queen's Gambit",
    "c4 e6": "Against 1.c4"
  },
  notes: {
    "d4 d5": "Against d4, play ...d5.",
    "d4 d5 c4 e6": "...e6.",
    [T]: "...c6. Get your four pawns in place quickly, before White can play e4.",
    [T + " e3 f5"]: "...f5 completes the Stonewall.",
    [T + " e3 f5 Bd3 Nf6"]: "Knight out first. It protects your king if White's queen gets aggressive.",
    [T + " e3 f5 Bd3 Nf6 O-O Bd6"]: "The bishop aims at h2.",
    [T + " e3 f5 Bd3 Nf6 O-O Bd6 b3 O-O"]: "Castle. Next ...Ne4, then a rook lift ...Rf6-h6 against h2, or push the g-pawn.",
    "c4 e6": "Against 1.c4, play ...e6 first...",
    "c4 e6 Nc3 d5": "...then ...d5, and the Stonewall pawns follow."
  }
};
