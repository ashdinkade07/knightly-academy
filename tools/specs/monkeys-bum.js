/* Source: GothamChess, "THE MONKEY'S BUM | TRICKY CHESS GAMBIT" (RoZwWjb1--s).
   Moves: the description gives only 1.e4 g6 2.Bc4 Bg7 3.Qf3 e6 4.d4. The 4...Bxd4 5.Ne2 Bg7 6.Nbc3 and 3...Nf6 4.e5 lines
   are moves spoken in the opening part of the video. Notes: my own words. */
const T = "e4 g6 Bc4 Bg7 Qf3";
module.exports = {
  id: "monkeys-bum",
  title: "The Monkey's Bum",
  catalog: "The Monkey's Bum",
  side: "white",
  art: "3.Qf3!",
  blurb: "A tricky answer to 1...g6: Bc4 and Qf3 threaten mate on f7, then d4 offers a pawn for fast development and a long-castle attack.",
  videos: [{ id: "RoZwWjb1--s", title: "THE MONKEY'S BUM | TRICKY CHESS GAMBIT" }],
  pgn: `1. e4 g6 2. Bc4 Bg7 3. Qf3 e6 (3... Nf6 4. e5) 4. d4 Bxd4 5. Ne2 Bg7 6. Nbc3 *`,
  intro: "The Monkey's Bum: against 1...g6 and 2...Bg7, play Bc4 and Qf3, threatening mate on f7. Then gambit the d-pawn with d4. The name comes from a player who said that if it worked, he was a monkey's bum. The engine is not a fan, but it is very practical.",
  names: {
    [T + " e6"]: "3...e6 4.d4: the gambit",
    [T + " Nf6"]: "3...Nf6?? 4.e5"
  },
  notes: {
    "e4 g6 Bc4": "Against ...g6, bishop to c4.",
    [T]: "Qf3 threatens mate on f7. It works because Black played ...g6 and ...Bg7, not ...d6 and ...Nf6.",
    [T + " e6 d4"]: "...e6 is Black's best. Now d4: the Monkey's Bum gambit.",
    [T + " e6 d4 Bxd4 Ne2"]: "If Black takes, you win a tempo on the bishop.",
    [T + " e6 d4 Bxd4 Ne2 Bg7 Nbc3"]: "You are a pawn down but have four pieces out, with a fifth coming. Castle long, push h4-h5 and attack.",
    [T + " Nf6 e5"]: "The knight blocked the f-file defence, so e5 wins it: the knight cannot move because of Qxf7 mate."
  }
};
