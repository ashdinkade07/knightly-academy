/* Source: GothamChess, "10 Chess Traps to Win FAST!!" (fotEfEXL60o), White half.
   The video has no move list: every line is built from moves spoken in it. Left out: the 10-move English Opening
   trap, because the transcript does not make Black's moves clear enough to rebuild. Notes: my own words. */
const P = "e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5";
const F = "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+";
module.exports = {
  id: "traps-white",
  title: "Fast Traps for White",
  catalog: "Fast Traps for White",
  side: "white",
  art: "Qh5 Nd6#",
  blurb: "Quick wins with White: the Wayward Queen and Scholar's Mate, the Caro-Kann smothered mate, the Ponziani knight trap and the Fried Liver.",
  videos: [{ id: "fotEfEXL60o", title: "10 Chess Traps to Win FAST!!" }],
  pgn: `1. e4 e5 (1... c6 2. Nc3 d5 3. Qe2 (3. Nf3 dxe4 4. Nxe4 Nf6 5. Qe2 Nbd7 6. Nd6#) 3... dxe4 4. Nxe4 Nd7 5. Nd6#) 2. Qh5 Nc6 (2... Ke7 3. Qxe5#) (2... g6 3. Qxe5+ Qe7 4. Qxh8) 3. Bc4 Nf6 4. Qxf7# *`,
  extraLines: [
    P + " Na5 b4",
    P + " Nb8 Nxe5 d6 Bb5+ c6 dxc6 dxe5 cxb7+ Bd7 bxa8=Q",
    P + " Nb8 Nxe5 d6 Bb5+ Nd7 Nxd7 Bxd7 Qe2",
    F + " Ke6 Nc3",
    F + " Kg8 Qxd5+ Be6 Qxe6#"
  ],
  intro: "Traps that win fast with White. They work against beginners and intermediate players; strong opponents will see them, so learn the normal moves of each opening too.",
  chapterRoots: ["e4 e5 Qh5", "e4 c6", "e4 e5 Nf3 Nc6 c3", "e4 e5 Nf3 Nc6 Bc4"],
  names: {
    "e4 e5 Qh5": "The Wayward Queen",
    "e4 e5 Qh5 Nc6": "The Scholar's Mate",
    "e4 e5 Qh5 Ke7": "The Bongcloud mate",
    "e4 e5 Qh5 g6": "...g6?? loses a rook",
    "e4 c6": "The Caro-Kann smothered mate",
    "e4 c6 Nc3 d5 Qe2": "In five moves",
    "e4 c6 Nc3 d5 Nf3": "In six moves",
    "e4 e5 Nf3 Nc6 c3": "The Ponziani knight trap",
    [P + " Na5"]: "5...Na5 6.b4",
    [P + " Nb8"]: "5...Nb8 and Bb5+",
    "e4 e5 Nf3 Nc6 Bc4": "The Fried Liver",
    [F + " Ke6"]: "7...Ke6",
    [F + " Kg8"]: "7...Kg8??"
  },
  notes: {
    "e4 e5 Qh5": "The fastest way to win: get the queen out early. Queen and bishop together hit f7, guarded only by the king.",
    "e4 e5 Qh5 Ke7 Qxe5#": "After the awful ...Ke7, Qxe5 is checkmate.",
    "e4 e5 Qh5 Nc6 Bc4": "If e5 is defended, Bc4 teams up with the queen against f7.",
    "e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#": "Qxf7 is checkmate: the four-move Scholar's Mate.",
    "e4 e5 Qh5 g6 Qxe5+": "If Black kicks the queen with ...g6, take e5 with check, forking the king and the rook.",
    "e4 e5 Qh5 g6 Qxe5+ Qe7 Qxh8": "Take the rook.",
    "e4 c6 Nc3": "Against the Caro-Kann, Nc3...",
    "e4 c6 Nc3 d5 Qe2": "...and Qe2, lining up against the king. If Black takes on e4, take back.",
    "e4 c6 Nc3 d5 Qe2 dxe4 Nxe4": "Take back. A sneaky threat is set up.",
    "e4 c6 Nc3 d5 Qe2 dxe4 Nxe4 Nd7 Nd6#": "Nd6 is a smothered mate. The e-pawn cannot take: it is pinned to the king by your queen.",
    "e4 c6 Nc3 d5 Nf3": "The Two Knights Caro-Kann sets the same trap.",
    "e4 c6 Nc3 d5 Nf3 dxe4 Nxe4": "Take back.",
    "e4 c6 Nc3 d5 Nf3 dxe4 Nxe4 Nf6 Qe2": "Against ...Nf6 (or ...Bf5), Qe2.",
    "e4 c6 Nc3 d5 Nf3 dxe4 Nxe4 Nf6 Qe2 Nbd7 Nd6#": "Nd6 mate in six.",
    "e4 e5 Nf3 Nc6 c3": "The Ponziani: c3 prepares a big centre with d4.",
    "e4 e5 Nf3 Nc6 c3 Nf6 d4": "Push d4 and ignore your e-pawn.",
    [P]: "Black grabbed e4. Don't take back: d5 hits the knight.",
    [P + " Na5 b4"]: "If the knight goes to the edge, b4 traps it.",
    [P + " Nb8 Nxe5"]: "If it goes home, take the centre pawn.",
    [P + " Nb8 Nxe5 d6 Bb5+"]: "...d6 is the most popular move, hitting your knight. But it opens Bb5+!",
    [P + " Nb8 Nxe5 d6 Bb5+ c6 dxc6"]: "If Black blocks with the pawn, take it.",
    [P + " Nb8 Nxe5 d6 Bb5+ c6 dxc6 dxe5 cxb7+"]: "If Black takes your knight, cxb7 is a discovered check from the bishop...",
    [P + " Nb8 Nxe5 d6 Bb5+ c6 dxc6 dxe5 cxb7+ Bd7 bxa8=Q"]: "...and you take the rook and make a new queen.",
    [P + " Nb8 Nxe5 d6 Bb5+ Nd7 Nxd7"]: "If Black blocks with the knight, take it. Nc6 looks like it traps the queen, but ...bxc6 simply takes the knight.",
    [P + " Nb8 Nxe5 d6 Bb5+ Nd7 Nxd7 Bxd7 Qe2"]: "Qe2 pins the knight on e4 to the king, and gives you a clear edge.",
    "e4 e5 Nf3 Nc6 Bc4": "The Fried Liver: bishop to c4, aiming at f7.",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5": "Once Black plays ...Nf6, the knight jumps to g5 and attacks f7.",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5": "Take on d5.",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7": "Most beginners take back with the knight. Nxf7 anyway!",
    "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+": "Check, attacking the king and the knight on d5.",
    [F + " Ke6 Nc3"]: "The best defence is to bravely step forward. Keep up the pressure: Nc3 makes three pieces attack d5.",
    [F + " Kg8 Qxd5+"]: "If the king runs to g8, take the knight with check.",
    [F + " Kg8 Qxd5+ Be6 Qxe6#"]: "Qxe6 is checkmate: the bishop on f8 blocks the king's escape."
  }
};
