/* Source: GothamChess, "Basic Chess Openings Explained" (8IlJ3v8I4Z8).
   The video has no move list. White's setups (centre pawns, knights, bishops, castle, d3, queen move, rooks to the
   centre; the London pyramid; the English fianchetto) are the ones spoken in the video. Black's moves are mostly my
   choice of normal developing moves, so the lines show the setup rather than exact theory. Notes: my own words. */
module.exports = {
  id: "opening-principles",
  title: "Opening Principles",
  catalog: "Opening Principles",
  side: "white",
  art: "e4 Nf3 Bc4",
  blurb: "Control the centre, develop your knights and bishops, castle and connect your rooks. Then try two setup openings: the London and the English.",
  videos: [{ id: "8IlJ3v8I4Z8", title: "Basic Chess Openings Explained" }],
  pgn: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. Nc3 Nf6 5. O-O O-O 6. d3 d6 7. Be3 Be6 8. Qe2 *`,
  extraLines: [
    "d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Nc6 Bd3 Bd6 c3 O-O O-O",
    "c4 e5 g3 Nf6 Bg2 d5 cxd5 Nxd5 Nc3 Nb6 e3 Be7 Nge2 O-O O-O"
  ],
  intro: "In the first moves: put one or two pawns in the centre, bring out the knights and bishops, and get your king safe. Then a queen move connects the rooks, and they come to the centre. Setup openings like the London and the English let you play the same way every game.",
  names: {
    "e4 e5": "The basic plan with 1.e4",
    "d4 d5": "A setup opening: the London",
    "c4 e5": "A setup opening: the English"
  },
  notes: {
    "e4": "Put a pawn in the centre.",
    "e4 e5 Nf3": "Bring out a knight, attacking e5.",
    "e4 e5 Nf3 Nc6 Bc4": "Develop the bishop before you move the d-pawn: d3 first would block it in.",
    "e4 e5 Nf3 Nc6 Bc4 Be7 Nc3": "Both knights out.",
    "e4 e5 Nf3 Nc6 Bc4 Be7 Nc3 Nf6 O-O": "Castle: your king is safe. You could also castle queenside later.",
    "e4 e5 Nf3 Nc6 Bc4 Be7 Nc3 Nf6 O-O O-O d3": "Now d3 lets the other bishop out.",
    "e4 e5 Nf3 Nc6 Bc4 Be7 Nc3 Nf6 O-O O-O d3 d6 Be3": "Develop the second bishop.",
    "e4 e5 Nf3 Nc6 Bc4 Be7 Nc3 Nf6 O-O O-O d3 d6 Be3 Be6 Qe2": "A quick queen move connects your rooks. Next they come to the centre.",
    "d4": "1.d4 works just the same: pawns in the centre, knights and bishops out.",
    "d4 d5 Nf3": "The London: Nf3...",
    "d4 d5 Nf3 Nf6 Bf4": "...Bf4...",
    "d4 d5 Nf3 Nf6 Bf4 e6 e3": "...e3...",
    "d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2": "...Nbd2...",
    "d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Nc6 Bd3": "...the bishop out...",
    "d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Nc6 Bd3 Bd6 c3": "...c3 completes the pawn pyramid...",
    "d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 Nbd2 Nc6 Bd3 Bd6 c3 O-O O-O": "...and castle. You can set this up every game.",
    "c4": "The English: c4, then g3 and Bg2.",
    "c4 e5 g3": "Fianchetto.",
    "c4 e5 g3 Nf6 Bg2": "The bishop fights for the centre from g2.",
    "c4 e5 g3 Nf6 Bg2 d5 cxd5": "Trade a flank pawn for a centre pawn.",
    "c4 e5 g3 Nf6 Bg2 d5 cxd5 Nxd5 Nc3": "The knight hits d5.",
    "c4 e5 g3 Nf6 Bg2 d5 cxd5 Nxd5 Nc3 Nb6 e3": "e3...",
    "c4 e5 g3 Nf6 Bg2 d5 cxd5 Nxd5 Nc3 Nb6 e3 Be7 Nge2": "...Nge2...",
    "c4 e5 g3 Nf6 Bg2 d5 cxd5 Nxd5 Nc3 Nb6 e3 Be7 Nge2 O-O O-O": "...and castle. Another setup you can play against almost anything."
  }
};
