/* Source: GothamChess, "10 Chess Traps to Win FAST!!" (fotEfEXL60o), Black half.
   The video has no move list: every line is built from moves spoken in it. Where the spoken part was cut off before the
   final blow, the finish is the well-known ending of that trap (the Blackburne Shilling mate on f3 and the Albin's
   7...fxg1=N+); I note this in the slides. Notes: my own words. */
const B = "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5";
const A = "d4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+";
module.exports = {
  id: "traps-black",
  title: "Fast Traps for Black",
  catalog: "Fast Traps for Black",
  side: "black",
  art: "...Nf3# ...Qc1#",
  blurb: "Quick wins with Black: the Blackburne Shilling, the Icelandic queen mate, the Englund's eight-move mate, the Albin's Lasker Trap and the Stafford.",
  videos: [{ id: "fotEfEXL60o", title: "10 Chess Traps to Win FAST!!" }],
  pgn: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 4. Nxe5 Qg5 5. Nxf7 Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3# *`,
  extraLines: [
    "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Nc3 Ne4 Bd2 Qxd4 Nf3 Qxf2#",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#",
    A + " Kxf2 Qxd1",
    A + " Ke2 fxg1=N+",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4"
  ],
  intro: "Traps that win fast with Black. With Black you react to White's first move, then steer the game toward your trap. Several of these gambits are also sound openings in their own right.",
  names: {
    "e4 e5": "The Blackburne Shilling",
    "e4 d5": "The Icelandic queen mate",
    "d4 e5": "The Englund: mate in eight",
    "d4 d5": "The Albin: the Lasker Trap",
    [A + " Kxf2"]: "7.Kxf2 Qxd1",
    [A + " Ke2"]: "7.Ke2 fxg1=N+",
    "e4 e5 Nf3 Nf6": "The Stafford: ...Qd6 and mate on h2"
  },
  notes: {
    "e4 e5 Nf3 Nc6 Bc4 Nd4": "...Nd4: the Blackburne Shilling. You leave e5 hanging on purpose.",
    [B]: "White grabbed e5. ...Qg5 hits the knight and g2.",
    [B + " Nxf7 Qxg2"]: "White keeps gobbling with the fork. Take g2 and hit the rook.",
    [B + " Nxf7 Qxg2 Rf1 Qxe4+"]: "Check on e4.",
    [B + " Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#"]: "...Nf3 is a smothered mate. (The video's audio is cut off just here; this is the trap's well-known finish.)",
    "e4 d5 exd5 Nf6": "Delay the recapture with ...Nf6.",
    "e4 d5 exd5 Nf6 c4 e6": "If White holds the pawn with c4, gambit with ...e6.",
    "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6": "Take back with a lead in development.",
    "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+": "When White puts two pawns in the centre, check.",
    "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Nc3 Ne4": "Pile up on the pinned knight.",
    "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Nc3 Ne4 Bd2 Qxd4": "Your queen guards the centre and takes d4.",
    "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Nc3 Ne4 Bd2 Qxd4 Nf3 Qxf2#": "...Qxf2 is checkmate.",
    "d4 e5": "The Englund Gambit.",
    "d4 e5 dxe5 Nc6": "Try to win the pawn back.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7": "...Qe7 adds an attacker and eyes b4.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+": "Only now ...Qb4+: it forks the king, the bishop and b2.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2": "Take b2, hitting the rook.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4": "...Bb4! The bishop on c3 is pinned and cannot take your queen.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3": "Take on c3.",
    "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#": "...Qc1 is mate.",
    "d4 d5 c4 e5": "The Albin Countergambit: strike back with ...e5.",
    "d4 d5 c4 e5 dxe5 d4": "Shove the pawn into the middle. White can't play Nc3.",
    "d4 d5 c4 e5 dxe5 d4 e3 Bb4+": "Many players try e3 to get rid of the pawn. Check!",
    "d4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3": "Take the pawn. The bishop on b4 is hanging, but...",
    [A]: "...keep gobbling with check.",
    [A + " Kxf2 Qxd1"]: "If the king takes, your queen takes the queen across the board.",
    [A + " Ke2 fxg1=N+"]: "Promote to a knight with check! That is the Lasker Trap. (The spoken part ends before this move; it is the trap's well-known finish.)",
    "e4 e5 Nf3 Nf6": "The Stafford Gambit starts with a copycat ...Nf6.",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6": "...Nc6: let White take the pawn.",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6": "Take with the pawn to open your queen and bishop.",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5": "The bishop goes to its most active square, at f2.",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5": "...h5 supports ...Ng4.",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 O-O Ng4": "White castled into it. ...Ng4.",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6": "Don't take on f2. ...Qd6 heads for h2.",
    "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4": "Take back. The rook on h8 is open, and ...Qh2 mate cannot be stopped, only delayed."
  }
};
