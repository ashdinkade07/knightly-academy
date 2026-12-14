"use strict";

/* The London System course (original lesson text).
   A course is a list of chapters. A chapter has 2 or 3 lessons and then a quiz.
   Each lesson has:
     teach:    slides that explain the idea. { at, text, lit, arrows }
               "at" is how many half-moves of the line are on the board for that slide.
     line:     the moves to learn. { m: "e2e4", san, note, hint }
     prelude:  how many half-moves are already played when you start trying it yourself.
   A quiz picks some random variations from its pool and you play them with no help. */
(function () {
  const W = (m, san, note, hint) => ({ m: m, san: san, note: note, hint: hint });
  const B = (m, san, note) => ({ m: m, san: san, note: note });
  const S = (at, text, extra) => Object.assign({ at: at, text: text, lit: [], arrows: [] }, extra || {});

  /* The main line, half-moves 0 to 15 (moves 1 to 8) */
  const MAIN = [
    W("d2d4", "d4", "That claims the centre, and your c1 bishop now has an open diagonal.", "Push the pawn in front of your queen two squares."),
    B("d7d5", "d5", "Black takes a share of the centre too."),
    W("c1f4", "Bf4", "The bishop is out before the e-pawn can block it in.", "Bring out your dark-squared bishop, outside the pawns."),
    B("g8f6", "Nf6", "Black develops a knight."),
    W("e2e3", "e3", "Now d4 is protected and your light-squared bishop is free.", "Push the e-pawn one square."),
    B("e7e6", "e6", "Black supports d5 and opens a path for the f8 bishop."),
    W("g1f3", "Nf3", "The knight guards d4 and watches e5.", "Develop the knight from g1."),
    B("f8d6", "Bd6", "Black attacks your bishop on f4."),
    W("f4g3", "Bg3", "Your bishop is safe and still on its good diagonal.", "Retreat the bishop one square along its diagonal."),
    B("e8g8", "O-O", "Black castles to safety."),
    W("b1d2", "Nbd2", "The second knight joins in and supports e4.", "The knight on b1 goes to d2."),
    B("c7c5", "c5", "Black attacks your d4 pawn."),
    W("c2c3", "c3", "d4 is solid again, and your pawns form a triangle.", "Push the c-pawn one square."),
    B("b8c6", "Nc6", "Black adds a second attacker on d4."),
    W("f1d3", "Bd3", "The bishop now aims at Black's kingside.", "Develop the f1 bishop to d3."),
    B("b7b6", "b6", "Black prepares to develop the c8 bishop.")
  ];

  /* Plan 1: jump into e5 */
  const BRANCH_A = [
    W("f3e5", "Ne5", "The knight lands on a strong central square.", "Move the f3 knight forward to e5."),
    B("c6e5", "Nxe5", "Black trades knights."),
    W("d4e5", "dxe5", "The pawn forks the bishop on d6 and the knight on f6. Black cannot save both.", "Capture on e5 with your d-pawn."),
    B("d6e7", "Be7", "Black saves the bishop."),
    W("e5f6", "exf6", "You win a piece.", "Take the knight on f6."),
    B("e7f6", "Bxf6", "Black recaptures, but you are a piece up.")
  ];

  /* Plan 2: castle, Qe2, then the e4 break */
  const BRANCH_B = [
    W("e1g1", "O-O", "Your king is safe and your rook is ready.", "Castle kingside: move the king two squares toward the h-file."),
    B("c8b7", "Bb7", "Black develops the bishop."),
    W("d1e2", "Qe2", "The queen supports the coming e4 push.", "Move the queen to e2."),
    B("d8c7", "Qc7", "Black brings the queen to c7."),
    W("e3e4", "e4", "You open the centre now that everything is ready.", "Push the e-pawn one square."),
    B("d5e4", "dxe4", "Black takes the pawn."),
    W("d2e4", "Nxe4", "The knight recaptures on a strong square.", "Take the pawn on e4 with your d2 knight."),
    B("f6e4", "Nxe4", "Black trades knights."),
    W("d3e4", "Bxe4", "The bishop recaptures and eyes the knight on c6.", "Take back on e4 with your bishop."),
    B("d6g3", "Bxg3", "Black takes your bishop on g3."),
    W("h2g3", "hxg3", "The h-pawn recaptures, and the h-file opens for your rook.", "Capture the bishop on g3 with the h-pawn.")
  ];

  /* Against ...c5 and ...Qb6 */
  const VS_QB6 = [
    W("d2d4", "d4", "The first move never changes.", "Push the d-pawn two squares."),
    B("d7d5", "d5", "Black takes the centre."),
    W("c1f4", "Bf4", "Bishop out first, as always.", "Develop your dark-squared bishop."),
    B("c7c5", "c5", "Black attacks your d4 pawn."),
    W("e2e3", "e3", "e3 protects d4.", "Push the e-pawn one square."),
    B("b8c6", "Nc6", "Black adds a second attacker on d4."),
    W("c2c3", "c3", "A pawn on c3 protects d4 and gives your queen the b3 square.", "Push the c-pawn one square."),
    B("d8b6", "Qb6", "Black attacks b2 and pressures d4."),
    W("d1b3", "Qb3", "That defends b2 and offers a queen trade.", "Move the queen to b3, facing Black's queen."),
    B("c5c4", "c4", "Black attacks your queen with a pawn."),
    W("b3b6", "Qxb6", "You take the queen first.", "Capture Black's queen on b6."),
    B("a7b6", "axb6", "Black recaptures, and the doubled b-pawns are a weakness.")
  ];

  /* Against ...Bf5 */
  const VS_BF5 = [
    W("d2d4", "d4", "Start the same way as always.", "Push the d-pawn two squares."),
    B("d7d5", "d5", "Black takes the centre."),
    W("c1f4", "Bf4", "Bishop out before e3.", "Develop your dark-squared bishop."),
    B("g8f6", "Nf6", "Black develops a knight."),
    W("e2e3", "e3", "e3 supports d4.", "Push the e-pawn one square."),
    B("c8f5", "Bf5", "Black copies your bishop move."),
    W("g1f3", "Nf3", "Develop the knight. It can also jump to h4.", "Develop the knight from g1."),
    B("e7e6", "e6", "Black supports d5 and closes in the bishop."),
    W("f3h4", "Nh4", "The knight attacks the bishop.", "Move the f3 knight to h4, next to the bishop's retreat square."),
    B("f5g6", "Bg6", "Black retreats the bishop to g6."),
    W("h4g6", "Nxg6", "You take the bishop.", "Capture the bishop on g6 with your knight."),
    B("h7g6", "hxg6", "Black recaptures and ends up with doubled g-pawns.")
  ];

  /* Extra variations used only by the quizzes */
  const Q_NF6_FIRST = [
    W("d2d4", "d4"), B("g8f6", "Nf6"), W("c1f4", "Bf4"), B("d7d5", "d5"), W("e2e3", "e3"),
    B("e7e6", "e6"), W("g1f3", "Nf3"), B("f8d6", "Bd6"), W("f4g3", "Bg3")
  ];
  const Q_E6_FIRST = [
    W("d2d4", "d4"), B("e7e6", "e6"), W("c1f4", "Bf4"), B("d7d5", "d5"), W("e2e3", "e3"),
    B("g8f6", "Nf6"), W("g1f3", "Nf3"), B("f8d6", "Bd6"), W("f4g3", "Bg3")
  ];
  const Q_C5_EARLY = [
    W("d2d4", "d4"), B("d7d5", "d5"), W("c1f4", "Bf4"), B("c7c5", "c5"), W("e2e3", "e3"),
    B("b8c6", "Nc6"), W("c2c3", "c3"), B("g8f6", "Nf6"), W("g1f3", "Nf3"), B("e7e6", "e6")
  ];
  const Q_TRIANGLE = [
    W("d2d4", "d4"), B("d7d5", "d5"), W("c1f4", "Bf4"), B("g8f6", "Nf6"), W("e2e3", "e3"),
    B("c7c5", "c5"), W("c2c3", "c3"), B("b8c6", "Nc6"), W("f1d3", "Bd3"), B("e7e6", "e6"),
    W("g1f3", "Nf3"), B("f8d6", "Bd6")
  ];
  const Q_RE8 = [
    W("e1g1", "O-O"), B("f8e8", "Re8"), W("d1e2", "Qe2"), B("c8b7", "Bb7")
  ];
  const Q_BXE5_FIRST = [
    W("f3e5", "Ne5"), B("d6e5", "Bxe5"), W("g3e5", "Bxe5"), B("c6e5", "Nxe5"), W("d4e5", "dxe5"), B("f6d7", "Nd7")
  ];
  const Q_NXE4_FIRST = [
    W("e1g1", "O-O"), B("c8b7", "Bb7"), W("d1e2", "Qe2"), B("d8c7", "Qc7"), W("e3e4", "e4"),
    B("f6e4", "Nxe4"), W("d2e4", "Nxe4"), B("d5e4", "dxe4"), W("d3e4", "Bxe4"), B("d6g3", "Bxg3"), W("h2g3", "hxg3")
  ];
  const Q_QTRADE = [
    W("d2d4", "d4"), B("d7d5", "d5"), W("c1f4", "Bf4"), B("c7c5", "c5"), W("e2e3", "e3"),
    B("b8c6", "Nc6"), W("c2c3", "c3"), B("d8b6", "Qb6"), W("d1b3", "Qb3"), B("b6b3", "Qxb3"),
    W("a2b3", "axb3", "Recapture with the a-pawn. The a-file opens for your rook.", "Take the queen on b3 with the a-pawn."), B("g8f6", "Nf6")
  ];
  const Q_BE4 = [
    W("d2d4", "d4"), B("d7d5", "d5"), W("c1f4", "Bf4"), B("g8f6", "Nf6"), W("e2e3", "e3"),
    B("c8f5", "Bf5"), W("g1f3", "Nf3"), B("e7e6", "e6"), W("f3h4", "Nh4"), B("f5e4", "Be4"),
    W("f2f3", "f3", "The pawn kicks the bishop off e4. It must move again while your knight stays on h4.", "Push the f-pawn one square to attack the bishop."), B("e4g6", "Bg6"), W("h4g6", "Nxg6"), B("h7g6", "hxg6")
  ];

  const MAIN16 = MAIN.slice(0, 16);

  /* Compact line builder: "e2e4:e4 e7e5:e5 ...", White moves first */
  const NOTE = {
    d4: "Claim the centre.", Bf4: "Bishop out before e3 closes the door.", e3: "Protect d4 and free your other bishop.",
    Nf3: "Develop the knight. It guards d4 and eyes e5.", Bg3: "Keep the bishop safe on the long diagonal.",
    Nbd2: "Develop the last knight. It supports e4.", c3: "Protect d4 and build the pawn triangle.",
    Bd3: "Aim the bishop at Black's kingside.", "O-O": "Castle to safety.", Qe2: "Support e4 and connect your pieces.",
    Nh4: "Attack the bishop.", Nxg6: "Take the bishop and damage Black's pawns.", Qb3: "Defend b2 and offer a queen trade.",
    Qxb6: "Take Black's queen first.", Bxd6: "Trade the bishops.", hxg3: "Recapture with the h-pawn. The h-file opens.",
    Be2: "Break the pin and get ready to castle.", exd4: "Recapture toward the centre.", f3: "Kick the bishop off e4.",
    axb3: "Recapture with the a-pawn. The a-file opens.", Ne5: "Jump into the strong central square.",
    Bxe5: "Recapture with the bishop.", dxe5: "Recapture with the pawn. It attacks the knight on f6.",
    Qh5: "Bring the queen across to attack the king side.", g4: "Push the g-pawn to gain space and open lines.",
    Qh6: "The queen reaches h6, deep in Black's position.", Bh6: "Offer a trade of dark-squared bishops on your terms.",
    Nc3: "Develop with a different idea: aim at b5 and the c7 pawn.", Qd2: "Connect and prepare to trade dark-squared bishops.",
    "O-O-O": "Castle long and push your pawns at the king.", c4: "Challenge the centre and aim at b7.", "Bb5+": "Check, and the b-pawn is cut off.",
    b4: "Grab space and defend the pawn.", Bxb8: "Take the knight and give a check next.", dxc5: "Take the pawn if you know what you are doing.",
    Na3: "A different knight route.", h4: "Start the h-pawn attack.", h5: "Keep the h-pawn rolling.", Bxf4: "Black takes the bishop.",
    Qxh6: "Recapture with the queen. Black can no longer castle.", exf4: "Retake with the e-pawn. You dominate e5.",
    e4: "Open the centre once you are ready.", Nxe4: "Recapture with the knight.", Bxe4: "Recapture with the bishop."
  };
  const P = str => str.trim().split(/\s+/).map((t, i) => {
    const p = t.split(":");
    return i % 2 === 0 ? W(p[1] === undefined ? p[0] : p[0], p[1], NOTE[p[1]] || "A natural London move here.", "Move the highlighted piece.") : B(p[0], p[1], "");
  });

  /* Variations used in lessons and quizzes */
  const BG3_TRADE = MAIN.slice(0, 8).concat([
    W("f4d6", "Bxd6", "Trading is fine too. You give up the bishop, but nothing in your position is damaged.", "Capture."),
    B("c7d6", "cxd6", "Black recaptures with the pawn."),
    W("b1d2", "Nbd2", "Keep developing: the knight goes to d2.", "Develop."),
    B("b8c6", "Nc6", "Black develops a knight.")
  ]);
  const BG3_TAKEN = MAIN.slice(0, 9).concat([
    B("d6g3", "Bxg3", "Black takes your bishop."),
    W("h2g3", "hxg3", "Recapture with the h-pawn. Your pawns stay solid and the h-file opens.", "Recapture."),
    B("e8g8", "O-O", "Black castles.")
  ]);
  const NF6_FIRST = Q_NF6_FIRST.slice(0, 8);
  const E6_FIRST = Q_E6_FIRST.slice(0, 8);
  const C5_LINE = Q_C5_EARLY.slice(0, 9);
  const BF5_COPY = P("d2d4:d4 d7d5:d5 c1f4:Bf4 c8f5:Bf5 e2e3:e3 e7e6:e6 g1f3:Nf3 g8f6:Nf6");
  const NF6_E6_C5 = P("d2d4:d4 g8f6:Nf6 c1f4:Bf4 e7e6:e6 e2e3:e3 c7c5:c5 c2c3:c3 b8c6:Nc6");
  const NF6_G6 = P("d2d4:d4 g8f6:Nf6 c1f4:Bf4 g7g6:g6 e2e3:e3 f8g7:Bg7 g1f3:Nf3 e8g8:O-O");
  const E6_C5 = P("d2d4:d4 e7e6:e6 c1f4:Bf4 c7c5:c5 e2e3:e3 g8f6:Nf6 g1f3:Nf3 c5d4:cxd4 e3d4:exd4 b8c6:Nc6");
  const E6_BD6_G3 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 e7e6:e6 e2e3:e3 f8d6:Bd6 f4g3:Bg3 g8e7:Ne7 g1f3:Nf3 e8g8:O-O");
  const E6_BD6_TRADE = P("d2d4:d4 d7d5:d5 c1f4:Bf4 e7e6:e6 e2e3:e3 f8d6:Bd6 f4d6:Bxd6 d8d6:Qxd6 g1f3:Nf3 g8f6:Nf6");
  const QB6_NF6 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 c7c5:c5 e2e3:e3 b8c6:Nc6 c2c3:c3 d8b6:Qb6 d1b3:Qb3 g8f6:Nf6 b3b6:Qxb6 a7b6:axb6");
  const BG4_LINE = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c8g4:Bg4 g1f3:Nf3 e7e6:e6 f1e2:Be2 f8d6:Bd6 f4g3:Bg3 e8g8:O-O");
  const TRIANGLE_MAIN = MAIN16.concat(BRANCH_B.slice(0, 4));
  const BXE5_LINE = MAIN16.concat(Q_BXE5_FIRST);
  const NXE4_LINE = MAIN16.concat(Q_NXE4_FIRST);
  const RE8_LINE = MAIN16.concat(Q_RE8);
  const FULL_B = MAIN16.concat(BRANCH_B);
  const FULL_A = MAIN16.concat(BRANCH_A);
  const M8 = MAIN.slice(0, 8), M12 = MAIN.slice(0, 12);

  /* Lines from GothamChess's "How to WIN with the London System!" */
  const V_ORDER_NF3_FIRST = P("d2d4:d4 d7d5:d5 g1f3:Nf3 g8f6:Nf6 c1f4:Bf4 c7c5:c5 e2e3:e3 b8c6:Nc6 c2c3:c3");
  const V_ORDER_BF4_FIRST = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 g1f3:Nf3 c7c5:c5 e2e3:e3 b8c6:Nc6 c2c3:c3");
  const V_NF6_NF3 = P("d2d4:d4 g8f6:Nf6 g1f3:Nf3 d7d5:d5 c1f4:Bf4");
  const V_E6_BASE = "d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 e7e6:e6 g1f3:Nf3 b8c6:Nc6 c2c3:c3 f8e7:Be7 f1d3:Bd3 e8g8:O-O b1d2:Nbd2 b7b6:b6";
  const V_E6_CASTLE = P(V_E6_BASE + " e1g1:O-O");
  const V_E6_NE5 = P(V_E6_BASE + " f3e5:Ne5");
  const V_E6_QE2 = P(V_E6_BASE + " d1e2:Qe2");
  const V_BD6 = "d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 e7e6:e6 g1f3:Nf3 f8d6:Bd6";
  const V_BD6_BG3 = P(V_BD6 + " f4g3:Bg3");
  const V_BD6_NE5 = P(V_BD6 + " f3e5:Ne5");
  const V_BD6_NBD2 = P(V_BD6 + " b1d2:Nbd2");
  const V_BD6_BXF4 = P(V_BD6 + " b1d2:Nbd2 d6f4:Bxf4 e3f4:exf4");
  const V_BF5_C4 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c8f5:Bf5 c2c4:c4 e7e6:e6 b1c3:Nc3 f8b4:Bb4 d1b3:Qb3");
  const V_G6_PLAN = P("d2d4:d4 g7g6:g6 c1f4:Bf4 f8g7:Bg7 b1c3:Nc3 d7d5:d5 d1d2:Qd2 g8f6:Nf6 f4h6:Bh6 g7h6:Bxh6 d2h6:Qxh6 b8d7:Nbd7 e1c1:O-O-O");
  const V_G6_ATTACK = P("d2d4:d4 g7g6:g6 c1f4:Bf4 f8g7:Bg7 b1c3:Nc3 d7d6:d6 d1d2:Qd2 g8f6:Nf6 e1c1:O-O-O e8g8:O-O h2h4:h4 b8d7:Nbd7 h4h5:h5");
  const V_C5_MAIN = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 g1f3:Nf3 b8c6:Nc6 b1d2:Nbd2 e7e6:e6 c2c3:c3 f8e7:Be7 f1d3:Bd3 e8g8:O-O f3e5:Ne5 c6e5:Nxe5 d4e5:dxe5 f6d7:Nd7 d1h5:Qh5 f7f5:f5 g2g4:g4 g7g6:g6 h5h6:Qh6");
  const V_C5_QB6_NC3 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 g1f3:Nf3 d8b6:Qb6 b1c3:Nc3");
  const V_C5_QB6_NA3 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 g1f3:Nf3 d8b6:Qb6 b1a3:Na3");
  const V_C5_C3_QB6 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 g1f3:Nf3 b8c6:Nc6 c2c3:c3 d8b6:Qb6");
  const V_C5_BF5 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 g1f3:Nf3 b8c6:Nc6 b1d2:Nbd2 c8f5:Bf5 d4c5:dxc5 e7e6:e6");
  const V_C5_CXD4 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 g1f3:Nf3 b8c6:Nc6 b1d2:Nbd2 c5d4:cxd4 e3d4:exd4");
  const V_C5_TRAP = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 d4c5:dxc5 e7e6:e6 b2b4:b4 a7a5:a5 c2c3:c3 b7b6:b6 f4b8:Bxb8 a8b8:Rxb8 f1b5:Bb5+");
  const V_C5_NC3 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 c7c5:c5 b1c3:Nc3");
  const V_GAME2 = P("d2d4:d4 d7d5:d5 c1f4:Bf4 g8f6:Nf6 e2e3:e3 e7e6:e6 g1f3:Nf3 c7c5:c5 b1d2:Nbd2 f8d6:Bd6 f4g3:Bg3 e8g8:O-O f1d3:Bd3 b7b6:b6 f3e5:Ne5 c5d4:cxd4 e3d4:exd4 c8b7:Bb7 e1g1:O-O");

  /* A slide that points at White's move number "at" in a line. The arrow is drawn for you. */
  const SM = (line, at, text, branch, extra) => {
    const m = line[at].m;
    return S(at, text, Object.assign({ line: line, branch: branch, arrows: [[m.slice(0, 2), m.slice(2, 4)]] }, extra || {}));
  };
  const R = (branch, title, prelude, line) => ({ branch: branch, title: title, prelude: prelude, line: line });

  globalThis.COURSE_DATA = globalThis.COURSE_DATA || {};
  globalThis.COURSE_DATA.london = {
    id: "london",
    title: "The London System",
    blurb: "One setup, learned as a tree. Each lesson starts at the trunk and branches wherever Black can deviate.",
    chapters: [
      {
        id: "ch1", title: "Setup and first moves",
        summary: "The core setup, and every way Black can start.",
        lessons: [
          {
            id: "c1l1", title: "The trunk and Black's three branches",
            goal: "Answer ...d5, ...Nf6 and ...e6 with the same London setup.",
            runs: [
              R("Black plays ...d5", "The main line", 0, M8),
              R("Black plays ...d5", "Black attacks with ...c5", 0, C5_LINE),
              R("Black plays ...d5", "Black copies with ...Bf5", 0, BF5_COPY),
              R("Black plays ...Nf6", "...d5 comes later", 0, NF6_FIRST),
              R("Black plays ...Nf6", "...e6 and ...c5", 0, NF6_E6_C5),
              R("Black plays ...Nf6", "The ...g6 fianchetto", 0, NF6_G6),
              R("Black plays ...e6", "...d5 comes later", 0, E6_FIRST),
              R("Black plays ...e6", "...c5 and ...cxd4", 0, E6_C5)
            ],
            teach: [
              S(0, "Think of the London as a tree. The trunk is 1.d4. From there Black chooses a branch, and each branch has its own small variations. Your moves barely change from branch to branch, so you learn the trunk once and then see where each branch differs.", { branch: "The trunk" }),
              SM(M8, 0, "Start at the trunk. Claim the centre with d4, pushing the pawn in front of your queen two squares.", "The trunk", { lit: ["d4", "e4", "d5", "e5"] }),
              SM(M8, 2, "Branch 1: Black plays ...d5. Bring your dark-squared bishop out to f4 straight away, outside your pawns.", "Black plays ...d5"),
              S(3, "Why now? Your next move is e3, and that pawn would lock the bishop in behind it. A bishop stuck behind its own pawns is a bad piece, so get it out first and then close the door.", { line: M8, lit: ["e3", "f4"], branch: "Black plays ...d5" }),
              SM(M8, 4, "Now e3. It protects d4 and opens the diagonal for your f1 bishop.", "Black plays ...d5", { lit: ["d4", "f1"] }),
              SM(M8, 6, "Develop the knight to f3. It guards d4 and aims at e5.", "Black plays ...d5", { lit: ["d4", "e5"] }),
              SM(C5_LINE, 4, "A branch off ...d5: Black attacks your d4 pawn with ...c5. Protect it with e3, as always.", "Black plays ...d5", { lit: ["c5", "d4"] }),
              SM(C5_LINE, 6, "Black added ...Nc6, a second attacker on d4. Add a second defender: c3.", "Black plays ...d5", { lit: ["c6", "d4"] }),
              SM(BF5_COPY, 4, "Another branch: Black copies your bishop with ...Bf5. Do not change anything. Keep playing e3 and Nf3.", "Black plays ...d5", { lit: ["f4", "f5"] }),
              SM(NF6_FIRST, 2, "Branch 2: Black plays ...Nf6 and keeps ...d5 for later. Same plan. Bishop to f4 before e3.", "Black plays ...Nf6"),
              SM(NF6_E6_C5, 6, "Black plays ...e6 and then ...c5. Answer with c3 to protect d4.", "Black plays ...Nf6", { lit: ["c5", "d4"] }),
              SM(NF6_G6, 4, "A branch with ...g6: Black fianchettos the bishop. You still play e3 and Nf3. Your setup does not care.", "Black plays ...Nf6", { lit: ["g6", "g7"] }),
              SM(E6_FIRST, 2, "Branch 3: Black plays ...e6. Again, bishop to f4 first.", "Black plays ...e6"),
              SM(E6_C5, 8, "A branch off ...e6: Black plays ...c5 and then trades with ...cxd4. Recapture with the e-pawn, toward the centre.", "Black plays ...e6", { lit: ["d4"] })
            ]
          },
          {
            id: "c1l2", title: "Your bishop under attack",
            goal: "Meet ...Bd6 whenever it comes: retreat, trade or recapture.",
            runs: [
              R("After ...Nf6 and ...Bd6", "Retreat to g3", 8, M12),
              R("After ...Nf6 and ...Bd6", "Trade on d6 (not recommended)", 8, BG3_TRADE),
              R("After ...Nf6 and ...Bd6", "Black takes on g3", 8, BG3_TAKEN),
              R("After ...e6 and ...Bd6", "Retreat to g3", 6, E6_BD6_G3),
              R("After ...e6 and ...Bd6", "Trade on d6 (not recommended)", 6, E6_BD6_TRADE)
            ],
            teach: [
              S(8, "Black's bishop on d6 attacks your bishop on f4. This is the most common moment in the London. There are three answers and Black has two ways to get here. Learn them as branches.", { line: M12, lit: ["f4", "d6"], branch: "The attack", arrows: [["d6", "f4"]] }),
              SM(M12, 8, "Branch 1: Black played ...Nf6 and ...e6 first. The main answer is to retreat to g3. The bishop stays safe and keeps its diagonal.", "After ...Nf6 and ...Bd6", { lit: ["f4", "d6"] }),
              SM(M12, 10, "Then develop your last minor piece. The b1 knight goes to d2, supporting e4 and keeping c3 free for a pawn.", "After ...Nf6 and ...Bd6", { lit: ["d2", "c3", "e4"] }),
              SM(BG3_TRADE, 8, "A branch you should know but usually avoid: taking on d6 yourself. Everything in this opening is about the centre squares, and trading your bishop gives up your fight for e5. It is not losing, but the retreat is better. Practice the recapture anyway so it never surprises you.", "After ...Nf6 and ...Bd6", { lit: ["d6"] }),
              SM(BG3_TAKEN, 10, "Another branch: you retreated and Black took on g3. Recapture with the h-pawn. You get a half-open h-file, useful for attacking later.", "After ...Nf6 and ...Bd6", { lit: ["g3"] }),
              SM(E6_BD6_G3, 6, "Branch 2: Black plays ...e6 and ...Bd6 before developing the knight. The answer is the same: retreat to g3.", "After ...e6 and ...Bd6", { lit: ["f4", "d6"] }),
              SM(E6_BD6_G3, 8, "Black develops the knight to e7. Now Nf3 brings out your own knight. Calmly keep developing.", "After ...e6 and ...Bd6"),
              SM(E6_BD6_TRADE, 6, "A branch you usually avoid: trading on d6. Black's queen recaptures and you have given up your good bishop. Know it, but prefer the retreat.", "After ...e6 and ...Bd6", { lit: ["d6"] }),
              SM(E6_BD6_TRADE, 8, "After the trade, carry on with Nf3. You are developed and Black's queen came out early.", "After ...e6 and ...Bd6")
            ]
          }
        ],
        quiz: {
          id: "c1q", title: "Chapter 1 quiz", count: 3,
          intro: "Black will try different move orders and branches. Play the London moves you learned.",
          pool: [
            { title: "Main line", prelude: 0, line: MAIN.slice(0, 9) },
            { title: "Black starts with ...Nf6", prelude: 0, line: Q_NF6_FIRST },
            { title: "Black starts with ...e6", prelude: 0, line: Q_E6_FIRST },
            { title: "Black copies with ...Bf5", prelude: 0, line: VS_BF5.slice(0, 9) },
            { title: "Black attacks with ...c5", prelude: 0, line: Q_C5_EARLY },
            { title: "Early ...Bd6 after ...e6", prelude: 0, line: E6_BD6_G3 },
            { title: "The ...g6 fianchetto", prelude: 0, line: NF6_G6 }
          ]
        }
      },
      {
        id: "ch2", title: "Structure and plans",
        summary: "Build the position, castle, then choose a plan.",
        lessons: [
          {
            id: "c2l1", title: "Defend d4, castle and connect",
            goal: "Answer ...c5 pressure in three positions, then castle against two Black replies.",
            runs: [
              R("Black attacks d4 with ...c5", "Triangle and Bd3", 12, MAIN16),
              R("Black attacks d4 with ...c5", "...c5 and ...Nc6 early", 4, VS_QB6.slice(0, 8)),
              R("Black attacks d4 with ...c5", "The knight stays on f6", 4, Q_TRIANGLE),
              R("Castle and connect", "Black plays ...Bb7", 16, TRIANGLE_MAIN),
              R("Castle and connect", "Black plays ...Re8", 16, RE8_LINE)
            ],
            teach: [
              SM(MAIN16, 12, "Black's c5 pawn attacks d4, and ...Nc6 will add a second attacker. Answer with c3. Now d4 is protected enough, and c3, d4 and e3 form a triangle that is hard to attack.", "Black attacks d4 with ...c5", { lit: ["c5", "d4", "c3", "e3"] }),
              SM(MAIN16, 14, "Then the light-squared bishop to d3. It aims at Black's kingside and guards e4.", "Black attacks d4 with ...c5", { lit: ["h7"] }),
              SM(VS_QB6, 6, "A branch: Black plays ...c5 and ...Nc6 before developing anything else. Same answer: e3, then c3.", "Black attacks d4 with ...c5", { lit: ["c5", "c6", "d4"] }),
              SM(Q_TRIANGLE, 6, "A branch: Black plays ...c5 with the knight still on f6. Your answer is the same: c3.", "Black attacks d4 with ...c5", { lit: ["c5", "d4"] }),
              SM(Q_TRIANGLE, 8, "Now Bd3 and Nf3. You build your position behind the triangle and wait for Black to commit.", "Black attacks d4 with ...c5"),
              SM(TRIANGLE_MAIN, 16, "Your pieces are out, so castle. The king goes to the safe corner and the rook comes to the middle. Always castle before you open the centre.", "Castle and connect", { lit: ["e1", "g1"] }),
              SM(TRIANGLE_MAIN, 18, "Next, the queen goes to e2. It supports the e4 push you are planning, and it frees d1 for a rook.", "Castle and connect", { lit: ["e4"] }),
              SM(RE8_LINE, 18, "A branch: Black plays ...Re8 instead of ...Bb7. You change nothing. Qe2 still protects the e-pawn and prepares e4.", "Castle and connect", { lit: ["e8", "e3"] }),
              S(20, "Everything is ready: king safe, all pieces developed, queen supporting e4. The next lesson shows two plans from here.", { line: TRIANGLE_MAIN, branch: "Castle and connect" })
            ]
          },
          {
            id: "c2l2", title: "Two attacking plans",
            goal: "Play Ne5 or the e4 break, whichever way Black takes.",
            runs: [
              R("Plan 1: Ne5", "Black takes with the knight", 16, FULL_A),
              R("Plan 1: Ne5", "Black takes with the bishop", 16, BXE5_LINE),
              R("Plan 2: the e4 break", "Black takes with the pawn", 20, FULL_B),
              R("Plan 2: the e4 break", "Black takes with the knight", 20, NXE4_LINE)
            ],
            teach: [
              SM(FULL_A, 16, "Plan 1. e5 is a great square for your knight. Your d4 pawn supports it, and Black's only way to chase it is ...f6, which weakens their king. Jump in.", "Plan 1: Ne5", { lit: ["e5", "d4"] }),
              SM(FULL_A, 18, "Black took with the knight, but this is a mistake. Recapture with the d-pawn: it attacks the bishop on d6 and the knight on f6 at once, and Black cannot save both.", "Plan 1: Ne5", { lit: ["e5", "d6", "f6"] }),
              SM(FULL_A, 20, "Black saved the bishop. Take the knight on f6, and you are a piece up.", "Plan 1: Ne5", { lit: ["f6", "e5"] }),
              SM(BXE5_LINE, 18, "A branch: Black takes with the bishop first. The recapture is the same, Bxe5.", "Plan 1: Ne5", { lit: ["e5", "g3"] }),
              SM(BXE5_LINE, 20, "Black's knight takes on e5 and you play dxe5. The pawn attacks f6 again. Same structure, different move order.", "Plan 1: Ne5", { lit: ["e5", "f6"] }),
              SM(FULL_B, 20, "Plan 2. King safe, everything developed: open the centre with e4. It challenges Black's pawn on d5.", "Plan 2: the e4 break", { lit: ["e4", "d5"] }),
              SM(FULL_B, 22, "Black takes with the pawn. Recapture with the knight from d2. That is one reason the knight stood there.", "Plan 2: the e4 break", { lit: ["e4", "d2"] }),
              SM(FULL_B, 24, "After the knights trade, take back with the bishop. It now attacks Black's knight on c6.", "Plan 2: the e4 break", { lit: ["e4", "c6"] }),
              SM(FULL_B, 26, "Black takes your bishop on g3 and you retake with the h-pawn. You now have an open h-file next to Black's king.", "Plan 2: the e4 break", { lit: ["g3"] }),
              SM(NXE4_LINE, 22, "A branch: Black takes with the knight instead. You still recapture with the knight from d2. Black takes back with the pawn, and your bishop retakes. The same position results.", "Plan 2: the e4 break", { lit: ["e4", "d2"] })
            ]
          }
        ],
        quiz: {
          id: "c2q", title: "Chapter 2 quiz", count: 4,
          intro: "Build, castle and attack. Black answers in different ways each time.",
          pool: [
            { title: "Triangle and Bd3", prelude: 8, line: MAIN16 },
            { title: "Early c3 against ...c5", prelude: 2, line: VS_QB6.slice(0, 8) },
            { title: "Black keeps the knight on f6", prelude: 4, line: Q_TRIANGLE },
            { title: "Bd3, castle, Qe2", prelude: 14, line: TRIANGLE_MAIN },
            { title: "Black plays ...Re8", prelude: 16, line: RE8_LINE },
            { title: "Ne5 against ...Nxe5", prelude: 16, line: FULL_A },
            { title: "e4 break", prelude: 20, line: FULL_B },
            { title: "Ne5 against ...Bxe5", prelude: 16, line: BXE5_LINE },
            { title: "e4 against ...Nxe4", prelude: 20, line: NXE4_LINE }
          ]
        }
      },
      {
        id: "ch3", title: "Other Black setups",
        summary: "The queen on b6, and the bishop on f5 or g4.",
        lessons: [
          {
            id: "c3l1", title: "Against ...c5 and ...Qb6",
            goal: "Defend b2, offer the queen trade, and meet each Black reply to Qb3.",
            runs: [
              R("After 8...Qb6 and 9.Qb3", "Black pushes ...c4", 4, VS_QB6),
              R("After 8...Qb6 and 9.Qb3", "Black takes ...Qxb3", 4, Q_QTRADE),
              R("After 8...Qb6 and 9.Qb3", "Black develops ...Nf6", 4, QB6_NF6)
            ],
            teach: [
              SM(VS_QB6, 4, "Black attacks d4 with ...c5 and ...Nc6, then brings the queen to b6. Your plan holds. First protect d4 with e3.", "The trunk", { lit: ["c5", "d4"] }),
              SM(VS_QB6, 6, "Then c3, which gives d4 another defender and prepares the b3 square for your queen.", "The trunk", { lit: ["c3"] }),
              SM(VS_QB6, 8, "Black's queen on b6 attacks your b2 pawn. Do not defend passively. Put your queen on b3. It guards b2 and offers a trade. Black now has three replies, which are the three branches.", "The trunk", { lit: ["b6", "b2"] }),
              SM(VS_QB6, 10, "Branch 1: Black pushes ...c4 to attack your queen. Take Black's queen first. After the recapture Black has doubled pawns on the b-file.", "After 8...Qb6 and 9.Qb3", { lit: ["b6"] }),
              SM(Q_QTRADE, 10, "Branch 2: Black takes your queen with ...Qxb3. Recapture with the a-pawn. The a-file opens for your rook.", "After 8...Qb6 and 9.Qb3", { lit: ["b3"] }),
              SM(QB6_NF6, 10, "Branch 3: Black ignores the offer and plays ...Nf6. Your queen is attacking theirs, so take it. Black recaptures with the a-pawn, and the b-pawns are doubled.", "After 8...Qb6 and 9.Qb3", { lit: ["b6"] })
            ]
          },
          {
            id: "c3l2", title: "Against ...Bf5 and ...Bg4",
            goal: "Handle a bishop on f5 (two retreats) and a bishop on g4.",
            runs: [
              R("Black plays ...Bf5", "The bishop retreats to g6", 4, VS_BF5),
              R("Black plays ...Bf5", "The bishop goes to e4", 4, Q_BE4),
              R("Black plays ...Bg4", "The pin on f3", 4, BG4_LINE)
            ],
            teach: [
              SM(VS_BF5, 4, "Branch 1: Black copies your bishop move with ...Bf5. Stay calm and keep playing: e3, then Nf3.", "Black plays ...Bf5", { lit: ["f4", "f5"] }),
              SM(VS_BF5, 6, "Develop the knight to f3. It guards d4 and can jump to h4 in a moment.", "Black plays ...Bf5"),
              SM(VS_BF5, 8, "When Black plays ...e6, the bishop has very few squares. Nh4 attacks it.", "Black plays ...Bf5", { lit: ["f5", "h4"] }),
              SM(VS_BF5, 10, "The bishop retreats to g6. Take it. Black must recapture with the h-pawn, which doubles Black's g-pawns.", "Black plays ...Bf5", { lit: ["g6"] }),
              SM(Q_BE4, 10, "A branch: the bishop goes to e4 instead. Kick it with f3. The bishop must move again and you keep your knight on h4.", "Black plays ...Bf5", { lit: ["e4"] }),
              SM(BG4_LINE, 4, "Branch 2: Black develops the other bishop with ...Bg4, pinning your future knight on f3 to your queen. Keep to your setup: e3 first.", "Black plays ...Bg4", { lit: ["g4"] }),
              SM(BG4_LINE, 6, "Develop Nf3 anyway. The bishop pins the knight to the queen, but nothing is lost, and you unpin next move.", "Black plays ...Bg4", { lit: ["f3", "d1"] }),
              SM(BG4_LINE, 8, "Now Be2 breaks the pin and prepares to castle. Your queen is safe and your knight is free.", "Black plays ...Bg4", { lit: ["e2"] }),
              SM(BG4_LINE, 10, "When Black attacks your bishop with ...Bd6, you know the answer: Bg3.", "Black plays ...Bg4", { lit: ["f4", "d6"] })
            ]
          }
        ],
        quiz: {
          id: "c4q", title: "Final quiz", count: 3,
          intro: "The last test. Black picks a different setup each time.",
          pool: [
            { title: "Against ...Qb6", prelude: 2, line: VS_QB6 },
            { title: "Against ...Bf5", prelude: 2, line: VS_BF5 },
            { title: "Queens come off on b3", prelude: 2, line: Q_QTRADE },
            { title: "Bishop runs to e4", prelude: 4, line: Q_BE4 },
            { title: "Black plays ...Nf6 against Qb3", prelude: 2, line: QB6_NF6 },
            { title: "The ...Bg4 pin", prelude: 2, line: BG4_LINE }
          ]
        }
      },
      {
        id: "ch4", title: "The pyramid and Black's choices",
        summary: "From the video 'How to WIN with the London System!' by GothamChess: the pyramid, move orders, and what to do about Black's bishops.",
        lessons: [
          {
            id: "c4l1", title: "The pyramid and the main plan",
            goal: "Learn the pyramid, the move orders, and the three ways to continue against ...e6.",
            runs: [
              R("Move orders with ...d5", "Nf3 first, then Bf4", 0, V_ORDER_NF3_FIRST),
              R("Move orders with ...d5", "Bf4 first, then Nf3", 0, V_ORDER_BF4_FIRST),
              R("Black plays ...e6 (move 8 choices)", "Castle", 8, V_E6_CASTLE),
              R("Black plays ...e6 (move 8 choices)", "Ne5", 8, V_E6_NE5),
              R("Black plays ...e6 (move 8 choices)", "Qe2", 8, V_E6_QE2),
              R("Black offers a bishop trade (...Bd6)", "Rock back with Bg3", 8, V_BD6_BG3),
              R("Black offers a bishop trade (...Bd6)", "Jump in with Ne5", 8, V_BD6_NE5),
              R("Black offers a bishop trade (...Bd6)", "Nbd2 and let them take", 8, V_BD6_NBD2),
              R("Black offers a bishop trade (...Bd6)", "Let them take on f4", 8, V_BD6_BXF4)
            ],
            teach: [
              S(0, "The London is really about one move: the bishop to f4. You can play it after Nf3, but it is simplest to commit to Bf4 right away, because in some move orders the knight never needs to go to f3. Do not just pre-move the whole setup. Every move matters, so watch what Black does with the c-pawn, the light-squared bishop and the dark-squared bishop.", { line: V_E6_CASTLE, branch: "Setup" }),
              S(12, "This is the position you are aiming for, called the pyramid. Your pawns on c3, d4 and e3 make the triangle, and the light-squared bishop on d3 stands inside it, aiming at Black's king. It is safe there. If Black ever plays ...c4, the bishop simply slides back.", { line: V_E6_CASTLE, lit: ["c3", "d4", "e3", "d3"], branch: "Setup" }),
              S(12, "The real battle is for e4 and e5. The bishop and knight control e4, and the pawn, bishop and knight control e5. When you win those two squares, Black's counterplay in the centre is dead. You can castle, or you can go straight for the centre and an attack without castling at all.", { line: V_E6_CASTLE, lit: ["e4", "e5"], branch: "Setup" }),
              SM(V_ORDER_NF3_FIRST, 4, "Move order 1: you can play Nf3 first and the bishop second. After 1.d4 d5 2.Nf3 Nf6 3.Bf4 you reach the usual setup, and Black's most testing reply is ...c5.", "Move orders with ...d5", { lit: ["f4"] }),
              SM(V_ORDER_NF3_FIRST, 6, "Complete one side of the pyramid with e3.", "Move orders with ...d5"),
              SM(V_ORDER_NF3_FIRST, 8, "Black adds a second attacker with ...Nc6. Say it to yourself a million times: ...c5, c3. Protect d4 with the c-pawn.", "Move orders with ...d5", { lit: ["c5", "c6", "d4"] }),
              SM(V_ORDER_BF4_FIRST, 4, "Move order 2: bishop first and Nf3 second against ...Nf6. You reach exactly the same position.", "Move orders with ...d5"),
              SM(V_E6_CASTLE, 8, "Now the main plan against ...e6. If Black plays ...Nc6 and never plays ...c5, Black has no activity on the queenside at all. That is terrible for Black. Just play normal London moves, starting with c3.", "Black plays ...e6 (move 8 choices)", { lit: ["c6", "c3"] }),
              SM(V_E6_CASTLE, 10, "Bd3. Do not be afraid of trading this light-squared bishop later. It is completely fine. Make forward progress and control the centre.", "Black plays ...e6 (move 8 choices)"),
              SM(V_E6_CASTLE, 12, "The b1 knight comes to d2. You now have the pyramid and the bishop inside it.", "Black plays ...e6 (move 8 choices)"),
              SM(V_E6_CASTLE, 14, "Now you have three choices for move 8. Choice one: just castle. That is perfectly fine.", "Black plays ...e6 (move 8 choices)", { lit: ["g1"] }),
              SM(V_E6_NE5, 14, "Choice two: jump into the middle with Ne5. The knight is supported by the d-pawn, and you stay in control of the centre.", "Black plays ...e6 (move 8 choices)", { lit: ["e5"] }),
              SM(V_E6_QE2, 14, "Choice three: Qe2. Later you can expand in the centre with e4. If you win the battle for the centre in the London, you will have an advantage as the game goes on, attacking or not.", "Black plays ...e6 (move 8 choices)", { lit: ["e4"] }),
              SM(V_BD6_BG3, 8, "Now the dark-squared bishop. If Black offers a trade with ...Bd6, the first rule is: do not take. Everything about this opening is about the centre squares, and trading your bishop gives up e5. Option one: rock back with Bg3. If Black takes you, your h-pawn recaptures and your rook is opened. You do not even have to castle, you can go straight for an attack.", "Black offers a bishop trade (...Bd6)", { lit: ["f4", "d6"] }),
              SM(V_BD6_NE5, 8, "Option two: jump into the middle with Ne5. It is not the most accurate move against strong players, who know how to neutralise it, but it works well against opponents on autopilot. If they take, retake and you have won the battle for e5 and e4.", "Black offers a bishop trade (...Bd6)", { lit: ["e5"] }),
              SM(V_BD6_NBD2, 8, "Option three: develop Nbd2 and let Black take your bishop. It looks odd, but see what follows.", "Black offers a bishop trade (...Bd6)", { lit: ["d2"] }),
              SM(V_BD6_BXF4, 10, "This is the advanced idea: let them take on f4 and retake with the e-pawn. Black gets doubled-pawn thoughts, but you dominate e5, and if you ever castle you control the whole e-file with your rook. Black can attack with the queen, but you can defend with the g-pawn or put a knight in the middle.", "Black offers a bishop trade (...Bd6)", { lit: ["e5", "f4"] })
            ]
          },
          {
            id: "c4l2", title: "The light bishop and the fianchetto",
            goal: "Meet ...Bf5 with a Queen's Gambit idea, and ...g6 with Nc3 and Qd2.",
            runs: [
              R("Black plays ...Nf6 first", "Nf3 transposes", 0, V_NF6_NF3),
              R("Black's light-squared bishop leaves (...Bf5)", "c4, Nc3, Qb3", 6, V_BF5_C4),
              R("Black plays ...g6", "Bh6 and trade bishops", 4, V_G6_PLAN),
              R("Black plays ...g6", "Long castle and attack", 4, V_G6_ATTACK)
            ],
            teach: [
              SM(V_NF6_NF3, 2, "If Black starts with 1...Nf6, you can play Nf3. At any moment Black can still play ...d5 and you transpose. If you play the London and Black does not play ...d5, the only other real tries are ...g6 or ...c5. Everything else is bad.", "Black plays ...Nf6 first", { lit: ["f3"] }),
              SM(V_NF6_NF3, 4, "After ...d5, bring the bishop out. Your usual setup is back.", "Black plays ...Nf6 first"),
              SM(V_BF5_C4, 6, "If Black brings the light-squared bishop out to f5, you can still continue in pyramid style. But when the light-squared bishop leaves the pawn chain, you can turn the London into a Queen's Gambit and abandon the pyramid. Do to them what they did to you: play c4 and aim at b7.", "Black's light-squared bishop leaves (...Bf5)", { lit: ["f5", "b7"] }),
              SM(V_BF5_C4, 8, "Nc3 adds pressure on the queenside. Rc1 and Qb3 are other ways to focus on that side of the board.", "Black's light-squared bishop leaves (...Bf5)", { lit: ["c3"] }),
              SM(V_BF5_C4, 10, "Qb3 hits b7 and the pinned structure. If you are a beginner, you may simply win the whole queenside here. Stronger players will fight longer, but this is the critical way to play.", "Black's light-squared bishop leaves (...Bf5)", { lit: ["b3", "b7"] }),
              SM(V_G6_PLAN, 4, "Against ...g6, the video recommends not playing in the traditional style. Play Nc3 instead of Nf3. The plan is to trade Black's dark-squared bishop, and to castle long if Black castles short. This is a favourite way to meet a King's Indian setup.", "Black plays ...g6", { lit: ["c3"] }),
              SM(V_G6_PLAN, 6, "Qd2 connects your pieces and prepares Bh6.", "Black plays ...g6", { lit: ["d2"] }),
              SM(V_G6_PLAN, 8, "Most players will put a pawn in the centre, and then you play Bh6. If they trade, that is great. You hang out on h6, and Black can no longer castle.", "Black plays ...g6", { lit: ["h6", "g7"] }),
              SM(V_G6_PLAN, 10, "Recapture with the queen. Black's king cannot castle through the squares the queen watches.", "Black plays ...g6", { lit: ["h6"] }),
              SM(V_G6_PLAN, 12, "Then castle long. Your king is safe on the other side from Black's pieces.", "Black plays ...g6", { lit: ["c1"] }),
              SM(V_G6_ATTACK, 8, "If Black castles short, you castle long. Now the pawns can run at Black's king, which is the other plan.", "Black plays ...g6", { lit: ["c1", "g8"] }),
              SM(V_G6_ATTACK, 10, "h4, then h5, then f3 and g4. Your king is on the other side, so the pawns can storm without worry.", "Black plays ...g6", { lit: ["h4", "h5"] }),
              SM(V_G6_ATTACK, 12, "Push h5 and open lines against Black's king.", "Black plays ...g6", { lit: ["h5"] })
            ]
          }
        ],
        quiz: {
          id: "c5q", title: "Chapter 4 test", count: 4,
          intro: "Pyramid, move orders and Black's bishops, all at random.",
          pool: [
            { title: "Nf3 first against ...d5", prelude: 0, line: V_ORDER_NF3_FIRST },
            { title: "Bf4 first against ...d5", prelude: 0, line: V_ORDER_BF4_FIRST },
            { title: "Castle against ...e6", prelude: 8, line: V_E6_CASTLE },
            { title: "Ne5 against ...e6", prelude: 8, line: V_E6_NE5 },
            { title: "Qe2 against ...e6", prelude: 8, line: V_E6_QE2 },
            { title: "Bg3 against ...Bd6", prelude: 0, line: V_BD6_BG3 },
            { title: "Let them take on f4", prelude: 0, line: V_BD6_BXF4 },
            { title: "c4 against ...Bf5", prelude: 4, line: V_BF5_C4 },
            { title: "Bh6 against ...g6", prelude: 2, line: V_G6_PLAN },
            { title: "Castle long against ...g6", prelude: 2, line: V_G6_ATTACK }
          ]
        }
      },
      {
        id: "ch5", title: "Critical lines: Black plays ...c5",
        summary: "The most challenging reply, with every line from the video.",
        lessons: [
          {
            id: "c5l1", title: "...c5, the Queen's side and the attack",
            goal: "Meet ...c5 with the main attack, the ...Qb6 lines, ...Bf5, ...cxd4 and the advanced dxc5.",
            runs: [
              R("...c5 and ...Nc6: the main line", "The Ne5 and Qh5 attack", 6, V_C5_MAIN),
              R("...c5 and ...Nc6: the main line", "Game 2 setup with ...Bd6", 6, V_GAME2),
              R("...c5 and ...Qb6", "Nc3", 6, V_C5_QB6_NC3),
              R("...c5 and ...Qb6", "Na3", 6, V_C5_QB6_NA3),
              R("...c5 and ...Qb6", "The line to avoid: c3 first", 6, V_C5_C3_QB6),
              R("...c5 with ...Bf5 or ...cxd4", "...Bf5 and dxc5", 8, V_C5_BF5),
              R("...c5 with ...Bf5 or ...cxd4", "...cxd4 and exd4", 8, V_C5_CXD4),
              R("Taking on c5 (advanced)", "The Bxb8 trap", 6, V_C5_TRAP),
              R("The Jobava-style Nc3", "Nc3 against ...c5", 6, V_C5_NC3)
            ],
            teach: [
              S(6, "...c5 is the most challenging response to the London, because it creates queenside play with the queen and maybe the knight, and your bishop has left that side. Often the best answer is the simplest: ...c5, c3. You can also complete your pyramid with Nf3 and Bd3 in the usual way.", { line: V_C5_MAIN, lit: ["c5", "d4"], branch: "...c5 and ...Nc6: the main line" }),
              SM(V_C5_MAIN, 6, "The knight comes to f3 first. Black's c-pawn is already out.", "...c5 and ...Nc6: the main line", { lit: ["f3"] }),
              SM(V_C5_MAIN, 8, "Nbd2 is more flexible than leaving the knight back on b1, especially against ...c5. With the knight on b1, the rook has no breathing room, and Black has a good line. This is why Nbd2 comes first.", "...c5 and ...Nc6: the main line", { lit: ["d2"] }),
              SM(V_C5_MAIN, 10, "c3 finishes the pyramid.", "...c5 and ...Nc6: the main line", { lit: ["c3", "d4", "e3"] }),
              SM(V_C5_MAIN, 12, "Bd3, inside the pyramid, aiming at the king.", "...c5 and ...Nc6: the main line", { lit: ["d3"] }),
              SM(V_C5_MAIN, 14, "Ne5. The knight plants itself in the middle and is supported by the pawn, the bishop and the knight. If Black takes it, the position opens up for your attack.", "...c5 and ...Nc6: the main line", { lit: ["e5"] }),
              SM(V_C5_MAIN, 16, "dxe5. Black's knight on f6 is attacked, and Black's king side is thinner.", "...c5 and ...Nc6: the main line", { lit: ["e5", "f6"] }),
              SM(V_C5_MAIN, 18, "Qh5. The queen rotates through the open square, with the bishop it targets the king. You do not have to castle. You can go straight for the attack.", "...c5 and ...Nc6: the main line", { lit: ["h5", "d3"] }),
              SM(V_C5_MAIN, 20, "g4 adds more pressure on f5.", "...c5 and ...Nc6: the main line", { lit: ["g4", "f5"] }),
              SM(V_C5_MAIN, 22, "Qh6, and the attack is well underway. This is the London in a nutshell, as the video puts it.", "...c5 and ...Nc6: the main line", { lit: ["h6"] }),
              SM(V_GAME2, 8, "The video's second game: Black plays ...e6 and ...c5 after Nf3. You develop with Nbd2, which is more flexible than the knight on b1 against ...c5.", "...c5 and ...Nc6: the main line", { lit: ["d2"] }),
              SM(V_GAME2, 10, "Black's bishop goes to d6 and attacks yours. You can rock back with Bg3. A later Bd3 and Ne5 follow.", "...c5 and ...Nc6: the main line", { lit: ["f4", "d6"] }),
              SM(V_GAME2, 14, "Ne5, with the bishop already on d3. This is a mainline theoretical position, and ...b6 is considered the main move. Black will play ...cxd4 and you retake with the e-pawn, which opens your e-file. If you take with the c-pawn, your knight is not on c3, so the e-pawn is the natural recapture.", "...c5 and ...Nc6: the main line", { lit: ["e5", "d4"] }),
              SM(V_C5_QB6_NC3, 8, "If Black plays ...Qb6 right away, you have choices. Do not blunder the b2 pawn. Nc3 develops with a counter-threat.", "...c5 and ...Qb6", { lit: ["b6", "b2"] }),
              SM(V_C5_QB6_NA3, 8, "Na3 is the other knight route, protecting c2 and heading to b5 or c4.", "...c5 and ...Qb6", { lit: ["a3"] }),
              SM(V_C5_C3_QB6, 8, "The line to avoid: c3 first, with the knight still on b1. Now ...Qb6 attacks b2 and the rook has no breathing room. The usual answer is a queen trade offer, which is the best way according to theory. If Black plays ...c4, you can slide the bishop back, because Black has overextended and your e4 break becomes very powerful.", "...c5 and ...Qb6", { lit: ["b6", "b2"] }),
              SM(V_C5_BF5, 10, "A tricky try: ...Bf5. This is advanced London territory. The warning from the video is that with the knight still on b1, taking on c5 can leave your rook with no breathing room and it gets trapped. That is why Nbd2 comes first. After Nbd2, the line shown is dxc5 and ...e6.", "...c5 with ...Bf5 or ...cxd4", { lit: ["f5", "b1"] }),
              SM(V_C5_CXD4, 10, "If Black takes with ...cxd4, retake with the e-pawn. Why not the knight? Because your knight is not on c3, and you want to open your e-file.", "...c5 with ...Bf5 or ...cxd4", { lit: ["d4"] }),
              SM(V_C5_TRAP, 6, "Advanced: you can meet ...c5 by actually taking it. If Black tries to win the pawn back, you can hang on to it.", "Taking on c5 (advanced)", { lit: ["c5"] }),
              SM(V_C5_TRAP, 8, "Black plays ...e6 and you defend the pawn with b4. If Black plays ...b6 to undermine you, there is a nasty trap.", "Taking on c5 (advanced)", { lit: ["b4", "c5"] }),
              SM(V_C5_TRAP, 12, "The trap: Bxb8, taking the knight. The idea is to give a check next, and once you do, the pawn pushes through.", "Taking on c5 (advanced)", { lit: ["b8"] }),
              SM(V_C5_TRAP, 14, "Bb5+ is check. Will you ever get this? Some higher-rated players might, beginners often see more varied games.", "Taking on c5 (advanced)", { lit: ["b5", "e8"] }),
              SM(V_C5_NC3, 6, "There is a whole other class of moves where the knight comes to c3. That is the Jobava-style London. The idea is to go for the c7 pawn with the bishop and aim for b5. The video prefers the pure form of the London, but it is good to know.", "The Jobava-style Nc3", { lit: ["c3", "c7"] })
            ]
          }
        ],
        quiz: {
          id: "c6q", title: "Chapter 5 test", count: 4,
          intro: "The ...c5 lines, in random order.",
          pool: [
            { title: "The Ne5 and Qh5 attack", prelude: 6, line: V_C5_MAIN },
            { title: "Game 2 setup", prelude: 6, line: V_GAME2 },
            { title: "...Qb6 and Nc3", prelude: 6, line: V_C5_QB6_NC3 },
            { title: "...Qb6 and Na3", prelude: 6, line: V_C5_QB6_NA3 },
            { title: "...Bf5 and dxc5", prelude: 8, line: V_C5_BF5 },
            { title: "...cxd4 and exd4", prelude: 8, line: V_C5_CXD4 },
            { title: "The Bxb8 trap", prelude: 6, line: V_C5_TRAP },
            { title: "Jobava-style Nc3", prelude: 6, line: V_C5_NC3 }
          ]
        }
      }
    ]
  };

  /* IDEAS_APPLIED: idea notes from tools/ideas, matched by the moves played so far. They replace empty or generic notes. */
  const IDEAS = {
   "d4": "You take space in the centre and open lines for your queen and the c1 bishop. The London plan starts with this pawn.",
   "d4 d5": "Black claims the centre too and stops you from playing e4 for free. You will not fight it head on, you will build a solid set-up.",
   "d4 d5 Bf4": "Bring the bishop out before you play e3. This is the key idea of the London, because the bishop sits outside the pawn chain instead of being locked in. It also eyes the c7 square and the b8 to h2 diagonal.",
   "d4 d5 Bf4 Nf6": "Black develops a knight and watches e4, so a quick e4 from you is not realistic. Keep building your solid set-up with e3 and Nf3.",
   "d4 d5 Bf4 Nf6 e3": "Support the d4 pawn and open the diagonal for the f1 bishop. Your bishop is already outside the chain, so e3 does not shut it in. This is the core of the London pawn structure.",
   "d4 d5 Bf4 Nf6 e3 e6": "Black supports d5 and opens the f8 bishop. It is a solid choice, and Black will often aim for ...Bd6 to challenge your bishop, or for ...c5 to hit d4.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3": "Develop the knight. It guards d4 and covers e5, and it clears the way for Bd3 and castling. Your normal set-up is almost complete.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6": "Black's bishop eyes your bishop on f4 and offers a trade. You can step back with Bg3 and keep your bishop, or allow the exchange and recapture with the e-pawn.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3": "Keep the bishop by retreating. If Black trades on g3, you recapture with the h-pawn and your rook gets the open h-file. Your bishop stays on the long diagonal aiming at the kingside.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O": "Black castles and is ready for ...c5. You continue development with Nbd2 and prepare c3 and Bd3.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2": "Bring the last minor piece out. The knight supports a later e4 break and leaves the c-pawn free to go to c3.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5": "Black strikes at d4 to open the position. You do not need to panic, because the d4 pawn is well supported. Keep the structure solid with c3.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3": "Support d4 with a pawn, so the chain c3, d4 and e3 holds the centre firmly. It also takes b4 away from Black's pieces.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6": "Black adds a second attacker on d4. The pawn is still defended enough, so you can finish development with Bd3 and castling.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3": "Develop the bishop on the diagonal that points at h7, and get ready to castle. It also protects the e4 square, which supports your plan of playing e4 later.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3 b6": "Black prepares ...Bb7 to develop the last minor piece. Later ...c4 may follow to gain space and hit your bishop. Castle and keep an eye on that push.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3 b6 O-O": "Castle and finish your king's safety. Your plan from here is Qe2 and a central break with e4.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3 b6 O-O Bb7": "Black completes development. The bishop on b7 looks along the long diagonal, although the d5 pawn is in its way for now.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3 b6 O-O Bb7 Qe2": "The queen steps to e2 to back up the e4 break. With Nd2, Nf3 and Bd3 all aiming at e4, the push becomes your main idea.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3 b6 O-O Bb7 Qe2 Qc7": "Black puts the queen on c7, backing the bishop on d6 and preparing ...e5 as a counter in the centre. Be ready to meet that break with the e4 push of your own.",
   "d4 d5 Bf4 Nf6 e3 c5": "Black hits d4 at once, before developing the f8 bishop. Do not worry, because d4 is easy to support. Develop with Nf3 and follow up with c3.",
   "d4 d5 Bf4 Nf6 e3 c5 Nf3": "Develop and defend d4 again. If Black takes on d4, you recapture with the e-pawn and your bishop stays active outside the chain.",
   "d4 d5 Bf4 Nf6 e3 c5 Nf3 Nc6": "Black attacks d4 a second time. The pawn is defended by e3 and by the knight, so you can calmly bring the other knight out.",
   "d4 d5 Bf4 Nf6 e3 c5 Nf3 Nc6 Nbd2": "Develop the knight while d4 stays defended twice. The c-pawn is free to support the centre with c3 next.",
   "d4 d5 Bf4 Nf6 e3 Bf5": "Black copies your idea and puts the bishop outside the pawn chain. Its bishop eyes c2, which your queen guards, so you can keep developing with Nf3 and Nbd2.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Nc6": "Black develops the knight to pressure d4, and it also eyes b4. Support the centre with c3, which stops both ...Nb4 and ...Bb4.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Nc6 c3": "Support d4 and take b4 away from Black's knight and bishop. It is the standard solid move in this set-up.",
   "d4 d5 Bf4 Nf6 e3 e6 Nf3 Nc6 c3 Be7": "Black develops the bishop and prepares to castle. You follow with Bd3 and Nbd2.",
   "d4 d5 Bf4 c5": "Black hits d4 straight away before developing. You do not need to take on c5. Support the pawn with e3 and keep a solid centre.",
   "d4 d5 Bf4 c5 e3": "Support d4 and open the bishop on f1. If Black takes on d4, you recapture with the e-pawn and get active piece play.",
   "d4 d5 Bf4 c5 e3 Nc6": "Black adds a second attacker on d4. Reply with c3, which holds the centre and prepares to meet queen moves calmly.",
   "d4 d5 Bf4 c5 e3 Nc6 c3": "Support d4 with a pawn. The chain c3, d4 and e3 is solid, and you can develop with Nf3 and Nbd2 next.",
   "d4 d5 Bf4 c5 e3 Nc6 c3 Qb6": "Black attacks the b2 pawn with the queen. You can defend with Qb3, offering a queen trade that gets you out of trouble.",
   "d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3": "Defend b2 and challenge the queen. Your queen also hits b7. If Black trades queens, you recapture with the a-pawn and get an open a-file.",
   "d4 Nf6": "Black develops the knight first and keeps the choice between ...d5 and other set-ups. Your setup does not change, so play Bf4 next.",
   "d4 Nf6 Bf4": "The same London bishop move. Your bishop gets out first and Black has not committed the centre pawns yet."
  };
  (function applyIdeas() {
    const seen = new Set();
    const strip = t => t.replace(/[+#!?]/g, "");
    const fix = l => {
      if (seen.has(l)) return;
      seen.add(l);
      const path = [];
      l.forEach(it => {
        path.push(strip(it.san));
        const idea = IDEAS[path.join(" ")];
        if (idea && (!it.note || /^A natural London move here\.$/.test(it.note) || it.note === NOTE[it.san])) it.note = idea;
      });
    };
    globalThis.COURSE_DATA.london.chapters.forEach(ch => {
      ch.lessons.forEach(L => { L.runs.forEach(r => fix(r.line)); L.teach.forEach(sl => { if (sl.line) fix(sl.line); }); });
      ch.quiz.pool.forEach(v => fix(v.line));
    });
  })();

  /* Make sure every White move has a note and a hint */
  (function complete() {
    const seen = new Set();
    const fix = l => {
      if (seen.has(l)) return;
      seen.add(l);
      l.forEach((it, i) => {
        if (i % 2 === 0) {
          if (!it.hint) it.hint = "Move the highlighted piece.";
          if (!it.note) it.note = NOTE[it.san] || "A natural London move here.";
        }
      });
    };
    globalThis.COURSE_DATA.london.chapters.forEach(ch => {
      ch.lessons.forEach(L => { L.runs.forEach(r => fix(r.line)); L.teach.forEach(sl => { if (sl.line) fix(sl.line); }); });
      ch.quiz.pool.forEach(v => fix(v.line));
    });
  })();
})();
