/* Source: GothamChess, "Learn the Evans and Nakhmanson Gambit | 10-Minute Chess Openings" (fG52OQytDxc).
   The video has no move list: every line is built from moves spoken in it. Where the video says "if they play here"
   without naming the move, the move is my reading of the main line it describes (for example 10.Qh4 Nd5 11.Qg3).
   Notes: my own words. */
const E = "e4 e5 Nf3 Nc6 Bc4 Bc5 b4";
const A = E + " Bxb4 c3 Ba5";
const N = "e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3";
module.exports = {
  id: "evans",
  title: "The Evans and Nakhmanson Gambits",
  catalog: "Evans Gambit",
  side: "white",
  art: "4.b4!",
  blurb: "A gambit repertoire with Nf3 and Bc4: the Evans Gambit against ...Bc5, the Nakhmanson against ...Nf6, and the Steinitz attack against the Petrov.",
  videos: [{ id: "fG52OQytDxc", title: "Learn the Evans and Nakhmanson Gambit | 10-Minute Chess Openings" }],
  pgn: `1. e4 e5 2. Nf3 Nc6 (2... Nf6 3. d4) 3. Bc4 Bc5 (3... Nf6 4. d4 exd4 5. O-O Nxe4 6. Nc3 dxc3 7. Bxf7+ Kxf7 8. Qd5+ Kf6 (8... Ke8 9. Re1) 9. Qxe4) 4. b4 Bxb4 (4... Nxb4 5. c3 Nc6 6. d4 exd4 7. cxd4 Bb4+ 8. Nc3 Nf6 9. O-O O-O 10. e5) (4... Bb6 5. a4 Nxb4 6. a5 Bc5 7. c3 Nc6 8. d4) 5. c3 Ba5 (5... Be7 6. d4 Na5 7. Be2 exd4 8. Qxd4 Nf6 9. e5 Nc6 10. Qh4 Nd5 11. Qg3) 6. d4 exd4 (6... Nf6 7. O-O) 7. O-O dxc3 8. Qb3 *`,
  extraLines: [A + " O-O Nf6 d4 exd4 e5 d5 exf6 dxc4 fxg7 Rg8", A + " O-O Nf6 d4 exd4 e5 Ne4 Re1"],
  intro: "The Evans Gambit: after 3.Bc4 Bc5, 4.b4 gives a pawn to win time with c3 and d4, take the centre and attack. Players who meet 1.e4 e5 a lot almost never face it. Remember two things: has Black taken the pawn, and where did the bishop go?",
  chapterRoots: [E + " Bxb4", E + " Nxb4", "e4 e5 Nf3 Nc6 Bc4 Nf6"],
  otherTitle: "Declined and the Petrov",
  names: {
    [E + " Bxb4"]: "4...Bxb4 5.c3",
    [A]: "5...Ba5",
    [A + " d4"]: "6.d4 and Qb3",
    [A + " O-O"]: "6.O-O and d4",
    [E + " Bxb4 c3 Be7"]: "5...Be7",
    [E + " Nxb4"]: "4...Nxb4",
    ["e4 e5 Nf3 Nc6 Bc4 Nf6"]: "The Nakhmanson Gambit",
    [E.replace(" b4", "") + " b4 Bb6"]: "4...Bb6: a4!",
    ["e4 e5 Nf3 Nf6"]: "The Petrov: 3.d4"
  },
  notes: {
    "e4 e5 Nf3 Nc6 Bc4": "Bishop to c4.",
    [E]: "4.b4: the Evans Gambit. Every next move gains time on whatever lands on b4.",
    [E + " Bxb4 c3"]: "c3 hits the bishop and prepares d4.",
    [A + " d4"]: "Hit the centre right away.",
    [A + " d4 exd4 O-O"]: "When Black takes, castle. You are baiting another capture.",
    [A + " d4 exd4 O-O dxc3 Qb3"]: "Qb3! With your king already castled, you aim straight at f7.",
    [A + " O-O"]: "Or castle first.",
    [A + " O-O Nf6 d4"]: "Then d4.",
    [A + " O-O Nf6 d4 exd4 e5"]: "Push again. Every move tries to make something aggressive happen.",
    [A + " O-O Nf6 d4 exd4 e5 d5 exf6"]: "...d5 is the best move by theory. Take the knight.",
    [A + " O-O Nf6 d4 exd4 e5 d5 exf6 dxc4 fxg7"]: "Take on g7 too. A crazy position: study it with a database.",
    [A + " O-O Nf6 d4 exd4 e5 Ne4 Re1"]: "If Black plays ...Ne4 instead, Re1 gives a big attack.",
    [E + " Bxb4 c3 Be7 d4"]: "Against ...Be7, the centre again.",
    [E + " Bxb4 c3 Be7 d4 Na5 Be2"]: "...Na5 is theory. Just go back to e2.",
    [E + " Bxb4 c3 Be7 d4 Na5 Be2 exd4 Qxd4"]: "Recapture with the queen.",
    [E + " Bxb4 c3 Be7 d4 Na5 Be2 exd4 Qxd4 Nf6 e5"]: "Kick the knight.",
    [E + " Bxb4 c3 Be7 d4 Na5 Be2 exd4 Qxd4 Nf6 e5 Nc6 Qh4"]: "The queen swings over...",
    [E + " Bxb4 c3 Be7 d4 Na5 Be2 exd4 Qxd4 Nf6 e5 Nc6 Qh4 Nd5 Qg3"]: "...to g3, where it hits g7. h4-h5 is an idea.",
    [E + " Nxb4 c3"]: "If the knight takes, kick it.",
    [E + " Nxb4 c3 Nc6 d4"]: "Take the full centre.",
    [E + " Nxb4 c3 Nc6 d4 exd4 cxd4"]: "Take back.",
    [E + " Nxb4 c3 Nc6 d4 exd4 cxd4 Bb4+ Nc3"]: "Block the check with the knight.",
    [E + " Nxb4 c3 Nc6 d4 exd4 cxd4 Bb4+ Nc3 Nf6 O-O"]: "Castle quickly.",
    [E + " Nxb4 c3 Nc6 d4 exd4 cxd4 Bb4+ Nc3 Nf6 O-O O-O e5"]: "Push with e5 (d5 is the other idea). Use your space to attack.",
    [E + " Bb6 a4"]: "If Black declines, a4 threatens to trap the bishop with a5.",
    [E + " Bb6 a4 Nxb4 a5"]: "Now it is a gambit after all.",
    [E + " Bb6 a4 Nxb4 a5 Bc5 c3"]: "c3...",
    [E + " Bb6 a4 Nxb4 a5 Bc5 c3 Nc6 d4"]: "...and d4: all the same ideas.",
    ["e4 e5 Nf3 Nc6 Bc4 Nf6 d4"]: "Against ...Nf6, play d4 in Evans style.",
    ["e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O"]: "Castle and give a second pawn: the Nakhmanson Gambit.",
    [N]: "The ridiculous-looking Nc3! Black needs computer moves to survive.",
    [N + " dxc3 Bxf7+"]: "The fun line: Bxf7+!",
    [N + " dxc3 Bxf7+ Kxf7 Qd5+"]: "Check, hitting the knight on e4.",
    [N + " dxc3 Bxf7+ Kxf7 Qd5+ Kf6 Qxe4"]: "Black has to find ...Kf6. Take the knight with a big attack.",
    [N + " dxc3 Bxf7+ Kxf7 Qd5+ Ke8 Re1"]: "...Ke8 is natural but losing: Re1 and the attack crashes through.",
    ["e4 e5 Nf3 Nf6 d4"]: "Against the Petrov, the Steinitz attack: d4. If Black takes e4 instead, beware the Stafford."
  }
};
