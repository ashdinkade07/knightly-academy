/* Source: GothamChess, "NEW CHESS OPENING: THE VAMPIRE GAMBIT" (AqV-dq64Cg0).
   Moves: the description gives only 1.c4 e5 2.f4. Everything after that is moves spoken in the five-minute
   theory part of the video (my reading of them). Notes: my own words. */
const T = "c4 e5 f4 exf4 Nf3";
module.exports = {
  id: "vampire",
  title: "The Vampire Gambit",
  catalog: "The Vampire Gambit",
  side: "white",
  art: "1.c4 2.f4!?",
  blurb: "A meme gambit in the English: answer 1...e5 with the vampire fangs, 2.f4, then Nf3 and take the centre slowly.",
  videos: [{ id: "AqV-dq64Cg0", title: "NEW CHESS OPENING: THE VAMPIRE GAMBIT" }],
  pgn: `1. c4 e5 2. f4 exf4 3. Nf3 g5 (3... Nf6 4. d4) (3... c5 4. d4 cxd4 5. Qxd4 Nc6 6. Qxf4) 4. g3 g4 (4... fxg3 5. hxg3 Bd6 6. Qb3) 5. Nh4 *`,
  intro: "The Vampire Gambit: 1.c4 e5 2.f4, a King's Gambit idea in the English. After ...exf4, Nf3 and take the centre slowly. The engine is not a fan, but Black is easy to overextend.",
  names: {
    [T + " g5"]: "3...g5, Black's best",
    [T + " Nf6"]: "3...Nf6",
    [T + " c5"]: "3...c5"
  },
  notes: {
    "c4 e5 f4": "2.f4!? The vampire fangs.",
    [T]: "Develop the knight. Slowly take control of the centre.",
    [T + " g5 g3"]: "...g5 is Black's best, just like in the King's Gambit. Answer with g3.",
    [T + " g5 g3 g4 Nh4"]: "When Black attacks the knight, Nh4 is the move. Black is overextended; you will get quick development with Nc3 and d4.",
    [T + " g5 g3 fxg3 hxg3"]: "If Black takes, take back. Your rook gets the open h-file.",
    [T + " g5 g3 fxg3 hxg3 Bd6 Qb3"]: "Against ...Bd6, Qb3 is best. It hits f7 and b7, and d4 is coming.",
    [T + " Nf6 d4"]: "Against ...Nf6, just play d4 and develop as fast as you can.",
    [T + " c5 d4"]: "Against ...c5, play d4 anyway.",
    [T + " c5 d4 cxd4 Qxd4"]: "Bring the queen out.",
    [T + " c5 d4 cxd4 Qxd4 Nc6 Qxf4"]: "Take back on f4. The queen is safe here: no bishop or knight can hit it. Develop, then clamp down with Nc3 and e4."
  }
};
