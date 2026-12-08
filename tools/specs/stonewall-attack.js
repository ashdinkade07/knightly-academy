/* Source: GothamChess, "Learn the Stonewall Defense & Attack | 10-Minute Chess Openings" (4_brAnORWGw), White half.
   The video has no move list: every line is built from moves spoken in the video. Where the video says only
   "Black develops naturally", Black's move is my choice (2...Nf6). Notes: my own words. */
const S = "d4 d5 e3 Nf6 Bd3";
module.exports = {
  id: "stonewall-attack",
  title: "The Stonewall Attack",
  catalog: "The Stonewall Attack",
  side: "white",
  art: "d4 e3 f4",
  blurb: "A system for White: pawns on d4, e3 and f4, bishop on d3, a knight on e5 and a rook lift to h3 against the king.",
  videos: [{ id: "4_brAnORWGw", title: "Learn the Stonewall Defense & Attack | 10-Minute Chess Openings" }],
  pgn: `1. d4 d5 2. e3 Nf6 3. Bd3 e6 (3... Nc6 4. f4 e6 5. Nd2 Nb4 6. Qe2) 4. Nd2 Be7 5. f4 O-O (5... c5 6. c3 cxd4 7. exd4) 6. Ngf3 Nc6 7. O-O *`,
  extraLines: ["d4 c5 c3"],
  intro: "The Stonewall Attack: d4, e3, Bd3, Nd2 and f4 put your pawns on dark squares and keep a grip on e5. The dream: a knight on e5, then a rook lift Rf3-h3 and the queen joining against h7.",
  names: {
    [S + " e6"]: "The perfect Stonewall",
    [S + " Nc6"]: "3...Nc6: play f4 at once",
    [S + " e6 Nd2 Be7 f4 c5"]: "...c5: answer with c3",
    ["d4 c5"]: "1...c5"
  },
  notes: {
    "d4": "The Stonewall starts with the queen's pawn.",
    "d4 d5 e3": "e3. It blocks in your bishop for now, but bear with it.",
    [S]: "Bishop to d3. It stops Black's bishop coming out to f5.",
    [S + " e6 Nd2"]: "Nd2 looks strange, but it stops Black from ever controlling e4.",
    [S + " e6 Nd2 Be7 f4"]: "f4: your centre pawns all stand on dark squares.",
    [S + " e6 Nd2 Be7 f4 O-O Ngf3"]: "Develop the other knight.",
    [S + " e6 Nd2 Be7 f4 O-O Ngf3 Nc6 O-O"]: "Castle. Next the knight goes to e5, supported by two pawns, and the rook comes up and over with Rf3-h3.",
    [S + " Nc6 f4"]: "...Nc6 prepares ...e5, which would wreck your setup. Play f4 right now.",
    [S + " Nc6 f4 e6 Nd2"]: "Nd2 again, to control e4. Without it, ...Ne4 and ...f5 would stonewall you.",
    [S + " Nc6 f4 e6 Nd2 Nb4 Qe2"]: "If you cannot save the bishop by moving it, defend it with the queen.",
    [S + " e6 Nd2 Be7 f4 c5 c3"]: "When Black plays ...c5, answer c3. Don't take: reinforce.",
    [S + " e6 Nd2 Be7 f4 c5 c3 cxd4 exd4"]: "Take back with the e-pawn if you can. You control the e-file, and b4 is covered. Then Ngf3, castle and Ne5.",
    "d4 c5 c3": "Even on move one, ...c5 is met by c3."
  }
};
