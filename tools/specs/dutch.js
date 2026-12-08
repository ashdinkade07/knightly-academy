/* Source: GothamChess, "Learn the Dutch Defense Setup | 10-Minute Chess Openings" (ogmGNIk6W7I).
   The video has no move list. Black's setup moves and the Staunton and Lisitsin gambit moves are spoken in the video.
   In the Leningrad line White's moves (2.g3 Bg2 Nf3 O-O c4 Nc3) are my choice of a normal setup. Notes: my own words. */
module.exports = {
  id: "dutch",
  title: "The Dutch Defence: Leningrad",
  catalog: "Dutch Defense",
  side: "black",
  art: "1...f5",
  blurb: "Answer 1.d4 with 1...f5. Build the Leningrad with ...g6, ...Bg7, ...d6 and ...e5, and know how to meet the Staunton and Lisitsin gambits.",
  videos: [{ id: "ogmGNIk6W7I", title: "Learn the Dutch Defense Setup | 10-Minute Chess Openings" }],
  pgn: `1. d4 f5 2. g3 (2. e4 fxe4 3. Nc3 Nf6 4. Bg5 g6 (4... c6)) 2... Nf6 3. Bg2 g6 4. Nf3 Bg7 5. O-O O-O 6. c4 d6 7. Nc3 Qe8 *`,
  extraLines: ["Nf3 f5 e4 fxe4", "c4 f5"],
  intro: "The Dutch is an ...f5 opening: you can play it against anything except 1.e4. There is the Stonewall, the Classical, a ...b6 and ...Bb7 system, and GothamChess's favourite, the Leningrad with ...g6. It looks like a King's Indian, but ...f5 is already in, so one more push, ...e5, gives you great central control.",
  names: {
    "d4 f5 g3": "The Leningrad setup",
    "d4 f5 e4": "2.e4: the Staunton Gambit",
    "Nf3 f5": "1.Nf3 f5 2.e4: the Lisitsin Gambit",
    "c4 f5": "Against 1.c4"
  },
  notes: {
    "d4 f5": "1...f5: the Dutch Defence.",
    "d4 f5 g3 Nf6": "Develop the knight.",
    "d4 f5 g3 Nf6 Bg2 g6": "...g6: the Leningrad Dutch, GothamChess's favourite.",
    "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7": "Fianchetto the bishop.",
    "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O": "Castle.",
    "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6": "...d6, getting ready for ...e5.",
    "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8": "...Qe8, then ...Nc6 or ...Nbd7 and ...e5 for active play in the centre. ...e6 and ...Qe7 is the slower way.",
    "d4 f5 e4 fxe4": "The Staunton Gambit is the danger of an early ...f5. Take the pawn...",
    "d4 f5 e4 fxe4 Nc3 Nf6": "...and develop. If White offers a second pawn with f3, don't take it: give a pawn back and take the centre.",
    "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6": "Against Bg5, just ...g6 and castle. Don't play ...d5: Bxf6 and Qh5+ win a pawn back.",
    "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 c6": "...c6 is another way: the queen can come out to b6 or a5, and ...d5 reinforces the centre.",
    "Nf3 f5": "You can even play ...f5 against Nf3...",
    "Nf3 f5 e4 fxe4": "...but know the Lisitsin Gambit. Take, then solidify the centre; your king is a little open.",
    "c4 f5": "Against 1.c4, ...f5 works too."
  }
};
