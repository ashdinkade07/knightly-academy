"use strict";

/* The Vienna Game course (original lesson text).
   The moves come from the PGN in the description of GothamChess's video
   "WIN WITH 1. E4 | The Vienna Gambit". Every Black reply in a line is a move
   from that PGN, except where a comment next to the line says otherwise.
   The explanations are written in my own words. */
(function () {
  const W = (m, san, note, hint) => ({ m: m, san: san, note: note, hint: hint });
  const B = (m, san, note) => ({ m: m, san: san, note: note });
  const S = (at, text, extra) => Object.assign({ at: at, text: text, lit: [], arrows: [] }, extra || {});
  const SM = (line, at, text, branch, extra) => { const m = line[at].m; return S(at, text, Object.assign({ line: line, branch: branch, arrows: [[m.slice(0, 2), m.slice(2, 4)]] }, extra || {})); };
  const R = (branch, title, prelude, line) => ({ branch: branch, title: title, prelude: prelude, line: line });

  const NOTE = {
    e4: "Claim the centre with the king's pawn.", Nc3: "The Vienna move. The knight guards e4 and keeps the f-pawn free to advance.",
    f4: "Push the f-pawn before you bring out the g1 knight. This is the idea of the whole opening.",
    e5: "Push the pawn. Black's knight has nowhere good to go and must retreat.", Nf3: "Develop the knight and cover the h4 square so there is no ...Qh4+.",
    d4: "Take the centre now that your pieces are ready.", Qe2: "The queen pins the pawn on e5 to the king.",
    "Qxe5+": "Take the pawn back with check.", Bxf4: "Take the second pawn back. You lead in development.",
    d3: "Support e4 and keep the c1 bishop's diagonal open.", Bb5: "Pin the knight on c6 to the king.",
    fxe5: "Capture toward the centre and attack the knight on f6 or the pawn on e5.", Qf3: "The queen hits the knight on e4 and eyes f7.",
    bxc3: "Take with the b-pawn so you can rebuild the centre with d4.", dxc3: "Take with the d-pawn to free your bishop.",
    Bd3: "Develop the bishop towards the kingside and get ready to castle.", Ne2: "The knight comes to e2, ready to castle.",
    "O-O": "Castle to safety.", Be3: "Develop the bishop to a good square.", Bf4: "Bring the bishop out to f4.",
    "O-O-O": "Castle queenside and aim your pieces at Black.", Bc4: "The bishop looks at f7.",
    Qg3: "Offer the pawn and keep your queen active.", Be2: "Bring the bishop out and prepare to castle.", Bf3: "The bishop takes a strong diagonal.",
    Rc1: "Put the rook on the open c-file.", g3: "Block the check with a pawn.",
    Qg4: "The queen attacks g7. This is the benefit of waiting to play Nf3.", Nd5: "The knight hits both f6 and c7.",
    Kd1: "Step out of the check. Black's queen is about to be trapped.", Nh3: "The knight cuts off the queen.",
    Qg5: "Keep pressure on Black's king.", Qg6: "Push the queen in.", Ne7: "Support the queen on g6 and keep the squeeze.",
    Nge2: "The knight guards against ...Nd4 and prepares d3.", Ng5: "Counter-attack with the knight.", f5: "Push the pawn and cut Black's bishop off from the defence.",
    Kf1: "Step out of check. Your king is safe enough here.", Bxe3: "Trade the bishop for the knight that checked.",
    h4: "Open the h-file and attack the knight.", hxg5: "Recapture and open the h-file.", Rh5: "Bring the rook into play.", Kg1: "Tuck the king away."
  };
  const P = str => str.trim().split(/\s+/).map((t, i) => {
    const p = t.split(":");
    return i % 2 === 0 ? W(p[0], p[1], NOTE[p[1]] || "A natural Vienna move here.", "Move the highlighted piece.") : B(p[0], p[1], "");
  });

  /* Chapter 1: the gambit, accepted and declined */
  const GAM_ACC = P("e2e4:e4 e7e5:e5 b1c3:Nc3 g8f6:Nf6 f2f4:f4 e5f4:exf4 e4e5:e5 f6g8:Ng8 g1f3:Nf3 d7d6:d6 d2d4:d4 d6e5:dxe5 d1e2:Qe2 f8b4:Bb4 e2e5:Qxe5+ d8e7:Qe7 c1f4:Bxf4");
  const GAM_D6 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 g8f6:Nf6 f2f4:f4 d7d6:d6 g1f3:Nf3 b8c6:Nc6 f1b5:Bb5 c8d7:Bd7 d2d3:d3");
  const GAM_NC6 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 g8f6:Nf6 f2f4:f4 b8c6:Nc6 f4e5:fxe5 c6e5:Nxe5 d2d4:d4 e5g6:Ng6 e4e5:e5 f6g8:Ng8"); /* line from the video's spoken explanation, not the PGN */

  /* Chapter 2: the main line 3...d5 */
  const M1 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 g8f6:Nf6 f2f4:f4 d7d5:d5 f4e5:fxe5 f6e4:Nxe4 d1f3:Qf3 e4c3:Nxc3 b2c3:bxc3 f8e7:Be7 d2d4:d4 e8g8:O-O f1d3:Bd3 c8e6:Be6 g1e2:Ne2 c7c5:c5 e1g1:O-O b8c6:Nc6 c1e3:Be3");
  const M2 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 g8f6:Nf6 f2f4:f4 d7d5:d5 f4e5:fxe5 f6e4:Nxe4 d1f3:Qf3 e4c3:Nxc3 d2c3:dxc3 c8e6:Be6 c1f4:Bf4 c7c5:c5 e1c1:O-O-O b8c6:Nc6 f1c4:Bc4");
  const M3 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 g8f6:Nf6 f2f4:f4 d7d5:d5 f4e5:fxe5 f6e4:Nxe4 d1f3:Qf3 f7f5:f5 d2d3:d3 e4c3:Nxc3 b2c3:bxc3 d5d4:d4 f3g3:Qg3 d4c3:dxc3 f1e2:Be2 c8e6:Be6 e2f3:Bf3 b8c6:Nc6 g1e2:Ne2 d8d7:Qd7 c1e3:Be3 c6b4:Nb4 a1c1:Rc1");
  const M4 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 g8f6:Nf6 f2f4:f4 d7d5:d5 f4e5:fxe5 f6e4:Nxe4 d1f3:Qf3 b8c6:Nc6 f1b5:Bb5 e4c3:Nxc3 d2c3:dxc3 d8h4:Qh4+ g2g3:g3 h4e4:Qe4+");

  /* Chapter 3: 2...Nc6 and Bc4 */
  const C_BC5 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 b8c6:Nc6 f1c4:Bc4 f8c5:Bc5 d1g4:Qg4 d8f6:Qf6 c3d5:Nd5 f6f2:Qxf2+ e1d1:Kd1 e8f8:Kf8 g1h3:Nh3 h7h5:h5 g4g5:Qg5 f7f6:f6 g5g6:Qg6 h8h6:Rh6 d5e7:Ne7");
  const C_G6 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 b8c6:Nc6 f1c4:Bc4 f8c5:Bc5 d1g4:Qg4 g7g6:g6 g4f3:Qf3 g8f6:Nf6 g1e2:Nge2"); /* from the video's spoken explanation, not the PGN */
  const C_D6 = P("e2e4:e4 e7e5:e5 b1c3:Nc3 b8c6:Nc6 f1c4:Bc4 d7d6:d6 d2d3:d3");

  /* Chapter 4: the two knights */
  const T_MAIN = P("e2e4:e4 e7e5:e5 b1c3:Nc3 b8c6:Nc6 f1c4:Bc4 g8f6:Nf6 d2d3:d3 f8c5:Bc5 f2f4:f4 d7d6:d6 g1f3:Nf3 f6g4:Ng4 f3g5:Ng5 e8g8:O-O f4f5:f5 c5f2:Bf2+ e1f1:Kf1 g4e3:Ne3+ c1e3:Bxe3 f2e3:Bxe3 h2h4:h4 e3g5:Bxg5 h4g5:hxg5 d8g5:Qxg5 h1h5:Rh5 g5f4:Qf4+ f1g1:Kg1");
  const T_OO = P("e2e4:e4 e7e5:e5 b1c3:Nc3 b8c6:Nc6 f1c4:Bc4 g8f6:Nf6 d2d3:d3 f8c5:Bc5 f2f4:f4 d7d6:d6 g1f3:Nf3 e8g8:O-O f4f5:f5");

  globalThis.COURSE_DATA = globalThis.COURSE_DATA || {};
  globalThis.COURSE_DATA.vienna = {
    id: "vienna",
    title: "The Vienna Game",
    blurb: "Play 2.Nc3 and surprise your opponent on move two. Learn the f4 idea, then how to answer every reply from the video.",
    chapters: [
      {
        id: "v1", title: "The Vienna Gambit",
        summary: "Nc3, then f4. What to do if Black takes the pawn or declines it.",
        lessons: [
          {
            id: "v1l1", title: "Nc3 and the f4 idea",
            goal: "Meet 2...Nf6 with f4, and answer ...exf4, ...d6 and ...Nc6.",
            runs: [
              R("Black takes: ...exf4", "Accepting the gambit", 4, GAM_ACC),
              R("Black declines: ...d6", "The only good way to decline", 4, GAM_D6),
              R("Black declines: ...Nc6", "Declining the wrong way", 4, GAM_NC6)
            ],
            teach: [
              S(0, "The Vienna is a surprise weapon. Black does not expect it as early as move two. Start the game with the king's pawn.", { line: GAM_ACC, branch: "The trunk" }),
              SM(GAM_ACC, 0, "Open with e4, as always. You face ...e5 a lot, even as you climb in rating.", "The trunk"),
              SM(GAM_ACC, 2, "Now Nc3. The point is that in nearly every position you will play f4 before you move the knight to f3.", "The trunk", { lit: ["f4", "f3"] }),
              SM(GAM_ACC, 4, "Black played ...Nf6. Now f4, the Vienna Gambit. It is not really a gambit, because accepting it goes badly for Black.", "The trunk", { lit: ["f4", "e5"] }),
              SM(GAM_ACC, 6, "If Black takes on f4, push e5. The knight on f6 cannot go forward and has to retreat.", "Black takes: ...exf4", { lit: ["f6", "e5"] }),
              SM(GAM_ACC, 8, "Now cover the check on h4 with Nf3. As long as you do not allow ...Qh4+, you should be in very good shape.", "Black takes: ...exf4", { lit: ["h4", "f3"] }),
              SM(GAM_ACC, 10, "Black plays ...d6, the best fight against your centre. Hit back in the middle with d4.", "Black takes: ...exf4", { lit: ["d4", "d6"] }),
              SM(GAM_ACC, 12, "Black captured on e5. Qe2 pins that pawn to the king, so it cannot simply run away.", "Black takes: ...exf4", { lit: ["e5", "e8"] }),
              SM(GAM_ACC, 14, "Black brings the bishop out. Take back on e5 with check. You have won your pawn back.", "Black takes: ...exf4", { lit: ["e5", "e8"] }),
              SM(GAM_ACC, 16, "Bxf4 wins the second pawn back. You lead in development and can castle queenside. Accepting the gambit is close to losing for Black.", "Black takes: ...exf4", { lit: ["f4"] }),
              SM(GAM_D6, 6, "The other way to meet f4: Black declines with ...d6. Bring out your knight. This is the most solid way for Black to decline.", "Black declines: ...d6", { lit: ["f3", "e5"] }),
              SM(GAM_D6, 8, "Pin the knight on c6 to the king with Bb5, which stops Black's knight from moving freely.", "Black declines: ...d6", { lit: ["c6", "e8"] }),
              SM(GAM_D6, 10, "Now d3. It keeps your c1 bishop's diagonal open. You can castle, open the f-file and push on, and this is very good long term.", "Black declines: ...d6", { lit: ["c1", "f1"] }),
              SM(GAM_NC6, 6, "The wrong way to decline: ...Nc6. Black is already in trouble. Capture on e5 and you are pushing back.", "Black declines: ...Nc6", { lit: ["e5", "c6"] }),
              SM(GAM_NC6, 8, "Black took on e5. Hit the knight with d4, a bit like the Halloween Gambit, except you did not sacrifice a knight.", "Black declines: ...Nc6", { lit: ["d4", "e5"] }),
              SM(GAM_NC6, 10, "If the knight runs to g6, push e5 again. It attacks the knight on f6, and that knight must go all the way back to g8.", "Black declines: ...Nc6", { lit: ["f6", "g8"] })
            ]
          }
        ],
        quiz: {
          id: "v1q", title: "Chapter 1 quiz", count: 3,
          intro: "Black will accept or decline the gambit. Play the Vienna moves you learned.",
          pool: [
            { title: "Black takes the gambit", prelude: 4, line: GAM_ACC },
            { title: "Black declines with ...d6", prelude: 4, line: GAM_D6 },
            { title: "Black declines with ...Nc6", prelude: 4, line: GAM_NC6 },
            { title: "Gambit accepted, first moves", prelude: 4, line: GAM_ACC.slice(0, 9) }
          ]
        }
      },
      {
        id: "v2", title: "The main line: 3...d5",
        summary: "Black strikes back in the centre. Learn Qf3 and the replies to it.",
        lessons: [
          {
            id: "v2l1", title: "Take on e5 and play Qf3",
            goal: "Answer ...d5 with fxe5 and Qf3, then handle ...Nxc3.",
            runs: [
              R("Black plays ...Nxc3", "Take with the b-pawn", 8, M1),
              R("Black plays ...Nxc3", "Take with the d-pawn", 8, M2)
            ],
            teach: [
              SM(M1, 6, "The main line of the gambit starts with 3...d5. If Black plays it, they know what they are doing. Take on e5, attacking the knight.", "The main line", { lit: ["d5", "e5"] }),
              SM(M1, 8, "Black took the pawn on e4. Qf3 is the most direct move. It attacks the knight and eyes f7. It is the main line in this video.", "The main line", { lit: ["e4", "f7"] }),
              SM(M1, 10, "Black takes on c3, trading the knight. Recapture with the b-pawn. You want to rebuild the centre with a move like d4.", "Black plays ...Nxc3", { lit: ["c3", "d4"] }),
              SM(M1, 12, "Black develops the bishop. Take the full centre with d4.", "Black plays ...Nxc3", { lit: ["d4", "e4"] }),
              SM(M1, 14, "After Black castles, Bd3 aims the bishop at Black's king. Then Ne2 and castling, with play on the kingside and the half-open f-file.", "Black plays ...Nxc3", { lit: ["d3"] }),
              SM(M1, 16, "Bring the last knight in with Ne2. Black answered ...Be6.", "Black plays ...Nxc3", { lit: ["e2"] }),
              SM(M1, 18, "Black plays ...c5. Do not play d4 here. Bd3 is still fine, and you can simply castle now.", "Black plays ...Nxc3", { lit: ["c5", "d4"] }),
              SM(M1, 20, "Finish development with Be3. You have the better pawn structure and a lead in development.", "Black plays ...Nxc3", { lit: ["e3"] }),
              SM(M2, 10, "The other recapture: dxc3. It opens the c1 bishop and speeds development. It is the other recapture to know, so use the b-pawn or the d-pawn depending on the line.", "Black plays ...Nxc3", { lit: ["c3", "c1"] }),
              SM(M2, 12, "Black develops the bishop. Develop yours to f4, pressuring Black's centre.", "Black plays ...Nxc3", { lit: ["f4", "c7"] }),
              SM(M2, 14, "Castle queenside with O-O-O. The rooks come to the centre quickly.", "Black plays ...Nxc3", { lit: ["c1", "d1"] }),
              SM(M2, 16, "Finish with Bc4. You have a nice lead in development.", "Black plays ...Nxc3", { lit: ["c4", "e6"] })
            ]
          },
          {
            id: "v2l2", title: "Other tries: ...f5 and ...Nc6",
            goal: "Meet 5...f5 with d3 and 5...Nc6 with Bb5.",
            runs: [
              R("Black plays ...f5", "Offering the pawn", 8, M3),
              R("Black plays ...Nc6", "Pinning the knight", 8, M4)
            ],
            teach: [
              SM(M3, 8, "After the knight takes on e4, Qf3 attacks the knight again. Black has three options. Here Black defends with ...f5.", "Black plays ...f5", { lit: ["e4", "f5"] }),
              SM(M3, 10, "Challenge the knight with d3. Black will probably take on c3.", "Black plays ...f5", { lit: ["e4", "d3"] }),
              SM(M3, 12, "Recapture with bxc3. Black plays ...d4 to attack the pawn.", "Black plays ...f5", { lit: ["c3", "d4"] }),
              SM(M3, 14, "Qg3! Sacrifice the pawn. If Black takes, the point is Be2, with ideas like Bh5 to attack the king.", "Black plays ...f5", { lit: ["g3", "g7"] }),
              SM(M3, 16, "Bring the bishop out to e2. It threatens ideas on the h5 square.", "Black plays ...f5", { lit: ["e2", "h5"] }),
              SM(M3, 18, "Move the bishop to f3, where it is strong. Next you get castled.", "Black plays ...f5", { lit: ["f3"] }),
              SM(M3, 20, "Ne2 brings the knight in. Then you can castle.", "Black plays ...f5", { lit: ["e2"] }),
              SM(M3, 22, "Be3 develops the last piece. You have an active position.", "Black plays ...f5", { lit: ["e3"] }),
              SM(M3, 24, "Black's knight goes to b4. Put your rook on the open c-file.", "Black plays ...f5", { lit: ["c1", "c3"] }),
              SM(M4, 10, "Black plays ...Nc6 attacking the pinned pawn. Do not take the knight. Bb5 pins it to the king so that it cannot capture.", "Black plays ...Nc6", { lit: ["c6", "e8"] }),
              SM(M4, 12, "Black takes on c3. Take with the d-pawn here, because you need to open your bishop and get developed quickly.", "Black plays ...Nc6", { lit: ["c3", "c1"] }),
              SM(M4, 14, "Black checks with ...Qh4+. Block with g3. Black's queen can go to e4 to trade queens and reach an equal position.", "Black plays ...Nc6", { lit: ["h4", "g3"] })
            ]
          }
        ],
        quiz: {
          id: "v2q", title: "Chapter 2 quiz", count: 3,
          intro: "Black defends the knight on e4 in different ways. Remember which pawn recaptures.",
          pool: [
            { title: "...Nxc3 and bxc3", prelude: 8, line: M1 },
            { title: "...Nxc3 and dxc3", prelude: 8, line: M2 },
            { title: "Black plays ...f5", prelude: 8, line: M3 },
            { title: "Black plays ...Nc6", prelude: 8, line: M4 },
            { title: "The b-pawn recapture, first moves", prelude: 8, line: M1.slice(0, 15) }
          ]
        }
      },
      {
        id: "v3", title: "2...Nc6 and Bc4",
        summary: "Black does not play ...Nf6. Develop the bishop and look for Qg4.",
        lessons: [
          {
            id: "v3l1", title: "The Qg4 trick",
            goal: "Punish 3...Bc5 with Qg4, and play against ...Qf6 and ...g6.",
            runs: [
              R("Black plays ...Bc5", "Black defends with ...Qf6", 6, C_BC5),
              R("Black plays ...Bc5", "Black defends with ...g6", 6, C_G6)
            ],
            teach: [
              SM(C_BC5, 4, "If Black plays 2...Nc6 instead, you can still get an f4 game. Develop with Bc4, aiming at f7. Playing f4 right away here is too dangerous.", "The trunk", { lit: ["c4", "f7"] }),
              SM(C_BC5, 6, "After 3...Bc5, Qg4! It attacks g7, which is the benefit of waiting to play Nf3. Beginners often answer ...Qf6.", "Black plays ...Bc5", { lit: ["g4", "g7"] }),
              SM(C_BC5, 8, "Black defended with ...Qf6. Here comes the magic move Nd5. It attacks the queen on f6 and the pawn on c7.", "Black plays ...Bc5", { lit: ["f6", "c7"] }),
              SM(C_BC5, 10, "Black took on f2 with check. Step aside with Kd1. The queen has gone to a square that cannot get out.", "Black plays ...Bc5", { lit: ["d1", "f2"] }),
              SM(C_BC5, 12, "The key move: Nh3. The queen is trapped and cannot go anywhere.", "Black plays ...Bc5", { lit: ["f2", "h3"] }),
              SM(C_BC5, 14, "Black attacks your queen. You do not need to rush: simply move it to g5.", "Black plays ...Bc5", { lit: ["g4", "g5"] }),
              SM(C_BC5, 16, "Keep making threats. Qg6 stays in Black's camp.", "Black plays ...Bc5", { lit: ["g6"] }),
              SM(C_BC5, 18, "Ne7 supports the queen on g6. In the video this position is described as simply lost for Black.", "Black plays ...Bc5", { lit: ["e7", "g6"] }),
              SM(C_G6, 8, "The other way to defend g7 is ...g6. Do not panic. Slide the queen back to f3, which threatens f7. This line is described in the video's spoken commentary.", "Black plays ...Bc5", { lit: ["f3", "f7"] }),
              SM(C_G6, 10, "Black plays ...Nf6. Stop the ...Nd4 idea with Nge2. Then you can play d3 and go for Bg5.", "Black plays ...Bc5", { lit: ["e2", "d4"] })
            ]
          },
          {
            id: "v3l2", title: "Early ...d6",
            goal: "Answer 3...d6 with d3, keeping f4 for later.",
            runs: [
              R("Black plays ...d6", "A calm setup", 4, C_D6)
            ],
            teach: [
              SM(C_D6, 4, "Against 2...Nc6, Bc4 is the move again. Black can play ...d6, a calm setup.", "Black plays ...d6", { lit: ["c4", "f7"] }),
              SM(C_D6, 6, "Answer with d3. Black has not committed to anything, so you keep f4 and Nf3 for later. Just play d3 and f4, delay Nf3, castle, and you will be in good shape.", "Black plays ...d6", { lit: ["d3", "c1"] })
            ]
          }
        ],
        quiz: {
          id: "v3q", title: "Chapter 3 quiz", count: 3,
          intro: "Black tries different setups against Bc4. Look for the Qg4 trick.",
          pool: [
            { title: "Black plays ...Bc5 and ...Qf6", prelude: 4, line: C_BC5 },
            { title: "Black plays ...Bc5 and ...g6", prelude: 4, line: C_G6 },
            { title: "Black plays ...d6", prelude: 4, line: C_D6 },
            { title: "The Qg4 trap, first moves", prelude: 4, line: C_BC5.slice(0, 11) }
          ]
        }
      },
      {
        id: "v4", title: "The two knights",
        summary: "Black plays 3...Nf6 after Bc4. Learn d3, f4 and a sharp trap.",
        lessons: [
          {
            id: "v4l1", title: "d3, f4 and Ng5",
            goal: "Build with d3 and f4, then punish ...Ng4 or play f5 after ...O-O.",
            runs: [
              R("After 3...Nf6 and ...Bc5", "Black plays ...Ng4", 4, T_MAIN),
              R("After 3...Nf6 and ...Bc5", "Black castles", 4, T_OO)
            ],
            teach: [
              S(0, "Tip from the video: if Black plays an early ...d6 against the Vienna, just go d3 and f4. Delay Nf3 and then castle, and you will be in good shape.", { line: T_MAIN, branch: "After 3...Nf6 and ...Bc5" }),
              SM(T_MAIN, 4, "The most common move order: 2...Nc6 3.Bc4 Nf6. This is just the Two Knights. Develop the bishop to c4.", "After 3...Nf6 and ...Bc5", { lit: ["c4", "f7"] }),
              SM(T_MAIN, 6, "Play d3. It keeps the c1 bishop's diagonal open. Black can play ...Bc5 or ...Bb4.", "After 3...Nf6 and ...Bc5", { lit: ["d3", "c1"] }),
              SM(T_MAIN, 8, "Now f4, your Vienna move. If Black takes, the e-pawn takes back and you have a good version of the gambit.", "After 3...Nf6 and ...Bc5", { lit: ["f4", "e5"] }),
              SM(T_MAIN, 10, "Nf3 at last. Black can play ...Ng4 here, or castle. Both are covered in this lesson.", "After 3...Nf6 and ...Bc5", { lit: ["f3"] }),
              SM(T_MAIN, 12, "Black plays ...Ng4, which looks like a blunder on your part. Slap them in the face with Ng5. You counter-attack and make threats of your own.", "After 3...Nf6 and ...Bc5", { lit: ["g5", "f7"] }),
              SM(T_MAIN, 14, "Black castled. Now the nice move f5. It disconnects the bishop from the defence of the knight on g4.", "After 3...Nf6 and ...Bc5", { lit: ["f5", "g4"] }),
              SM(T_MAIN, 16, "Black checks with the bishop on f2. Step out with Kf1. The video's long line carries on from here.", "After 3...Nf6 and ...Bc5", { lit: ["f1", "f2"] }),
              SM(T_MAIN, 18, "Black checks with the knight on e3. Take it with the bishop.", "After 3...Nf6 and ...Bc5", { lit: ["e3", "c4"] }),
              SM(T_MAIN, 20, "Now h4. Black will have to take on g5.", "After 3...Nf6 and ...Bc5", { lit: ["h4", "g5"] }),
              SM(T_MAIN, 22, "Recapture with the h-pawn. The h-file is open for your rook.", "After 3...Nf6 and ...Bc5", { lit: ["g5", "h1"] }),
              SM(T_MAIN, 24, "Rh5 swings the rook into the attack. Black plays ...Qf4+ and you finish with Kg1.", "After 3...Nf6 and ...Bc5", { lit: ["h5", "g5"] }),
              SM(T_MAIN, 26, "Kg1 tucks the king away. This is the line from the video's PGN. It is complicated, so learn it move by move.", "After 3...Nf6 and ...Bc5", { lit: ["g1", "f4"] }),
              SM(T_OO, 12, "Black castles. Now push f5. The video's idea: f5 disconnects the bishop from the defence of the knight, so ...Nf2 can be met with Qh5.", "After 3...Nf6 and ...Bc5", { lit: ["f5", "g4"] })
            ]
          }
        ],
        quiz: {
          id: "v4q", title: "Chapter 4 quiz", count: 3,
          intro: "Mix of everything: the two knights, plus a review from earlier chapters.",
          pool: [
            { title: "Two knights: ...Ng4", prelude: 4, line: T_MAIN },
            { title: "Two knights: Black castles", prelude: 4, line: T_OO },
            { title: "Two knights, first moves", prelude: 4, line: T_MAIN.slice(0, 13) },
            { title: "Review: the Qg4 trick", prelude: 4, line: C_BC5 },
            { title: "Review: ...d6 declined", prelude: 4, line: GAM_D6 }
          ]
        }
      }
    ]
  };

  /* IDEAS_APPLIED: idea notes from tools/ideas, matched by the moves played so far. They replace empty or generic notes. */
  const IDEAS = {
   "e4": "You take the centre with the e-pawn and open lines for the queen and the f1 bishop.",
   "e4 e5": "Black mirrors you and fights for the centre. The e4 and e5 pawns now block each other, so the game is decided by piece play and by who breaks the centre first.",
   "e4 e5 Nc3": "The Vienna Game. The knight guards e4 and develops, while your f-pawn and c-pawn stay free. Your plan is usually f4, striking at the black centre.",
   "e4 e5 Nc3 Nf6": "Black develops with a counterattack on your e4 pawn. The e4 pawn is guarded by the knight, so you can play the sharp f4 or keep things calm.",
   "e4 e5 Nc3 Nf6 f4": "The Vienna Gambit. You offer the f-pawn to open the f-file and to build a big centre with d3 or d4. If Black takes, e5 kicks the knight back at once.",
   "e4 e5 Nc3 Nf6 f4 d5": "Black hits back in the centre straight away. The pawn on d5 attacks e4, and you can capture on e5 to open the game.",
   "e4 e5 Nc3 Nf6 f4 d5 fxe5": "Take the pawn. The new pawn on e5 attacks the knight on f6, so Black has to move it or capture on e4. The f-file is now open for your queen.",
   "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4": "Black captures on e4, and the knight is defended by the d5 pawn. You can now bring the queen out with a useful attack on that knight and on f7.",
   "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3": "The queen attacks the knight on e4 a second time and eyes the f7 pawn along the open f-file. Black will often trade knights on c3 to get rid of an attacker.",
   "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3": "Black removes your knight so that e4 stops being a battleground. You recapture on c3. Think about which pawn opens more lines for your pieces, bxc3 or dxc3.",
   "e4 e5 Nc3 Nf6 f4 exf4": "Black takes the pawn and accepts the gambit. You have a clear answer, which is to push e5 with a gain of time on the knight.",
   "e4 e5 Nc3 Nf6 f4 exf4 e5": "The pawn pushes forward and attacks the knight on f6. The knight has to move, and you use the time to develop and to aim at the pawn on f4.",
   "e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8": "The knight retreats home. Black is a pawn up for now, but has spent a move going backwards. You want to develop quickly, aim for d4 and regain the f4 pawn.",
   "e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3": "Develop the knight and prepare d4 and Bxf4 to regain the pawn. Black's usual reply is ...d6, which challenges your e5 pawn.",
   "e4 e5 Nc3 Nf6 f4 Nc6": "Black develops and adds a defender to the e5 pawn. You can open the centre with fxe5, which also attacks the knight on f6.",
   "e4 e5 Nc3 Nf6 f4 Nc6 fxe5": "Take the pawn and attack the knight on f6. If Black recaptures with the knight, you can chase it with d4.",
   "e4 e5 Nc3 Nf6 f4 Nc6 fxe5 Nxe5 d4": "The pawn attacks the knight on e5 and builds a broad centre. Black has to move the knight again, and you gain time to develop.",
   "e4 e5 Nc3 Nf6 f4 d6": "Black keeps the centre closed and guards e5 with a pawn. This is solid, and you can simply develop.",
   "e4 e5 Nc3 Nf6 f4 d6 Nf3": "Develop the knight. Together with your f4 pawn it puts two attackers on e5, which Black has to watch. You also prepare Bb5 or d4.",
   "e4 e5 Nc3 Nf6 f4 d6 Nf3 Nc6": "Black brings a second defender to e5. The knight on c6 now becomes a target for a pin along the diagonal from b5.",
   "e4 e5 Nc3 Nf6 f4 d6 Nf3 Nc6 Bb5": "Pin the knight. The d7 square is empty, so the knight on c6 is pinned to the king. Black will usually answer with ...Bd7 to unpin it.",
   "e4 e5 Nc3 Nc6": "Black develops the knight to its natural square and does not attack e4 yet. You can choose between f4 and a quiet bishop move.",
   "e4 e5 Nc3 Nc6 Bc4": "The bishop aims at f7, the weakest point in the black camp. This is a flexible setup, and you can still play f4 later or Qg4 at the right moment.",
   "e4 e5 Nc3 Nc6 Bc4 Bc5": "Black copies you and eyes the f2 pawn. This allows a sharp idea, which is to attack g7 with your queen.",
   "e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4": "The queen attacks the g7 pawn. Black must deal with the threat of Qxg7, which would also hit the rook on h8, and every way of defending has a drawback.",
   "e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 g6": "Black blocks the attack with a pawn move. This weakens f6 and the long diagonal, and the queen can switch to a new target, the f7 pawn.",
   "e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 g6 Qf3": "The queen and the bishop now both attack f7, so Qxf7 would be mate. Black has to defend, normally with ...Nf6, and you can continue with Nge2 and d3.",
   "e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6": "Black defends g7 with the queen. The queen on f6 also joins the bishop in eyeing f2, but it can be hit by a knight jump.",
   "e4 e5 Nc3 Nc6 Bc4 Bc5 Qg4 Qf6 Nd5": "The knight attacks the queen and eyes c7. Black has the counter ...Qxf2 with check, so this line is sharp and needs care on both sides.",
   "e4 e5 Nc3 Nc6 Bc4 Nf6": "Black develops and attacks e4 with the knight. The e4 pawn is guarded by the knight on c3, but it is sensible to add another defender.",
   "e4 e5 Nc3 Nc6 Bc4 Nf6 d3": "A quiet move that supports e4 and opens the c1 bishop. It prepares f4 and keeps a solid structure. Black will usually develop with ...Bc5.",
   "e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Bc5 f4": "Now the f-pawn strikes. It attacks the e5 pawn and aims to open the f-file for your rook once you have castled. Black normally answers with ...d6.",
   "e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Bc5 f4 d6 Nf3": "Develop the last minor piece on the kingside and get ready to castle. Black has good options such as ...O-O or ...Ng4, so keep an eye on f2 and h2.",
   "e4 e5 Nc3 Nc6 Bc4 d6": "Black plays a solid centre and leaves e5 well defended. You can build slowly with d3 and Nf3.",
   "e4 e5 Nc3 Nc6 Bc4 d6 d3": "Support e4 and free the c1 bishop. The structure is solid and you keep f4 in reserve as a way to change the character of the game."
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
        if (idea && (!it.note || /^A natural Vienna move here\.$/.test(it.note) || it.note === NOTE[it.san])) it.note = idea;
      });
    };
    globalThis.COURSE_DATA.vienna.chapters.forEach(ch => {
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
          if (!it.note) it.note = NOTE[it.san] || "A natural Vienna move here.";
        }
      });
    };
    globalThis.COURSE_DATA.vienna.chapters.forEach(ch => {
      ch.lessons.forEach(L => { L.runs.forEach(r => fix(r.line)); L.teach.forEach(sl => { if (sl.line) fix(sl.line); }); });
      ch.quiz.pool.forEach(v => fix(v.line));
    });
  })();
})();
