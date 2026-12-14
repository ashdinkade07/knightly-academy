"use strict";

/* ---------- Course catalogue (original, invented content) ---------- */
const COURSES = [
  { title: "How the Pieces Move", level: "Beginner", chapters: 6, lessons: 12, lesson: "skill.html?c=how-the-pieces-move", blurb: "Put each piece to work: use the knight's jump, the bishop's diagonals, the rook's lines and the queen's reach." },
  { title: "Your First Checkmates", level: "Beginner", chapters: 4, lessons: 34, lesson: "skill.html?c=first-checkmates", blurb: "Deliver mate with a queen, a rook and two rooks working together." },
  { title: "Opening Principles", level: "Beginner", chapters: 4, lessons: 10, course: "course.html?c=opening-principles", blurb: "Control the centre, develop your pieces and keep your king safe." },
  { title: "Tactics Level 1", level: "Beginner", lessons: 5, lesson: "lesson.html", blurb: "Spot hanging pieces, then learn forks, pins and skewers as simple repeatable patterns." },
  { title: "The Italian Game", level: "Intermediate", chapters: 3, lessons: 11, course: "course.html?c=italian", blurb: "3.Bc4 with the aggressive c3 and d4 plan. See how to meet ...Bc5, the Two Knights and Black's other replies. Built from master games and Chess.com games." },
  { title: "Defending with the Caro-Kann", level: "Intermediate", chapters: 7, lessons: 23, course: "course.html?c=caro-kann", blurb: "A solid reply to 1.e4 built on a healthy pawn structure." },
  { title: "Middlegame Planning", level: "Intermediate", chapters: 7, lessons: 20, lesson: "skill.html?c=middlegame-planning", blurb: "Find targets in the middlegame: weak kings, loose pieces and the right side of the board." },
  { title: "Rook Endgames", level: "Intermediate", chapters: 2, lessons: 5, lesson: "skill.html?c=rook-endgames", blurb: "The most common endgame, with the key positions you must know." },
  { title: "Attacking the King", level: "Advanced", chapters: 6, lessons: 17, lesson: "skill.html?c=attacking-the-king", blurb: "Sacrifices, open files and when an attack is really winning." },
  { title: "Positional Play", level: "Advanced", chapters: 6, lessons: 18, lesson: "skill.html?c=positional-play", blurb: "Quiet moves, zugzwang and patient improvement." },
  { title: "Calculation Training", level: "Advanced", chapters: 5, lessons: 18, lesson: "skill.html?c=calculation-training", blurb: "Longer forced lines: mates in three and four, and combinations that run many moves." },
  { title: "Endgame Technique", level: "Advanced", chapters: 5, lessons: 16, lesson: "skill.html?c=endgame-technique", blurb: "Convert small edges into wins and hold difficult draws." },
  { title: "Checkmate Patterns", level: "Beginner", chapters: 5, lessons: 11, lesson: "skill.html?c=checkmate-patterns", blurb: "Learn the shapes behind back-rank, smothered and corner mates." },
  { title: "King and Pawn Endgames", level: "Beginner", chapters: 3, lessons: 7, lesson: "skill.html?c=king-pawn-endgames", blurb: "Opposition, key squares and when a pawn can promote." },
  { title: "The London System", level: "Beginner", chapters: 5, lessons: 23, course: "course.html?c=london", blurb: "A simple setup you can play against almost anything." },
  { title: "Sicilian Defense Basics", level: "Intermediate", chapters: 7, lessons: 17, course: "course.html?c=sicilian", blurb: "Fight for the centre as Black with the most popular reply to 1.e4." },
  { title: "Queen's Gambit Essentials", level: "Intermediate", chapters: 6, lessons: 16, course: "course.html?c=queens-gambit", blurb: "Understand the main ideas for both colours in this 1.d4 opening." },
  { title: "Pawn Structures", level: "Intermediate", chapters: 5, lessons: 14, lesson: "skill.html?c=pawn-structures", blurb: "Passed pawns, promotion tricks and pawn breakthroughs." },
  { title: "Tactics Level 2", level: "Intermediate", chapters: 8, lessons: 21, lesson: "skill.html?c=tactics-level-2", blurb: "Discovered attacks, deflection, attraction and other combinations in two or three moves." },
  { title: "Analyzing Your Own Games", level: "Intermediate", chapters: 2, lessons: 8, lesson: "skill.html?c=analyzing-your-own-games", blurb: "Learn from the mistakes real players make: punish them, and spot the pieces you leave loose." },
  { title: "Ruy Lopez Deep Dive", level: "Advanced", chapters: 4, lessons: 19, course: "course.html?c=ruy-lopez", blurb: "3.Bb5, the oldest opening at the top level. Learn the Morphy Defence, the Berlin and Black's other main tries. Built from master games and Chess.com games." },
  { title: "King's Indian Defense", level: "Advanced", chapters: 2, lessons: 8, course: "course.html?c=kings-indian", blurb: "A counter-attacking system where Black lets White build a big centre." },
  { title: "Dynamic Play and Initiative", level: "Advanced", chapters: 5, lessons: 15, lesson: "skill.html?c=dynamic-play", blurb: "Use tempo, activity and piece play to keep control of the game." },
  { title: "Time Management", level: "Advanced", chapters: 3, lessons: 8, lesson: "skill.html?c=time-management", blurb: "Practice finding tactics fast, with advice on spending your clock." },

  /* ----- More skills courses ----- */
  { title: "Tactics Level 3", level: "Advanced", chapters: 8, lessons: 21, lesson: "skill.html?c=tactics-level-3", blurb: "Clearance sacrifices, in-between moves, quiet moves and mating combinations." },
  { title: "Tactics Masterclass", level: "Intermediate", chapters: 10, lessons: 40, lesson: "skill.html?c=tactics-masterclass", blurb: "A long path from basic patterns to multi-move combinations, with four puzzles at every step." },
  { title: "How to Attack", level: "Intermediate", chapters: 6, lessons: 18, lesson: "skill.html?c=how-to-attack", blurb: "Build an attack, know when to sacrifice, and finish with checkmate." },
  { title: "How to Defend", level: "Intermediate", chapters: 4, lessons: 15, lesson: "skill.html?c=how-to-defend", blurb: "Spot threats early and find the move that holds the position together." },
  { title: "How to Make a Plan", level: "Intermediate", chapters: 6, lessons: 18, lesson: "skill.html?c=how-to-make-a-plan", blurb: "Evaluate a position, find the weakness, and choose the move that follows from it." },
  { title: "How to Use Your Pieces", level: "Beginner", chapters: 6, lessons: 15, lesson: "skill.html?c=how-to-use-your-pieces", blurb: "See what each piece does best, with a tactic for the knight, bishop, rook, queen, king and pawn." },
  { title: "Beginner Strategy", level: "Beginner", chapters: 4, lessons: 12, lesson: "skill.html?c=beginner-strategy", blurb: "Spot loose pieces, trapped pieces and advanced pawns: the easy targets in a game." },
  { title: "Beginner Endgames", level: "Beginner", chapters: 5, lessons: 15, lesson: "skill.html?c=beginner-endgames", blurb: "Your first endgames: quick mates, winning loose pieces and pushing a pawn to promotion." },
  { title: "Endgame Masterclass", level: "Advanced", chapters: 7, lessons: 28, lesson: "skill.html?c=endgame-masterclass", blurb: "Pawn, rook, queen, bishop and knight endgames from real games." },
  { title: "Pawn Endgame Masterclass", level: "Advanced", chapters: 5, lessons: 16, lesson: "skill.html?c=pawn-endgame-masterclass", blurb: "Pawn endgame puzzles from real games: breakthroughs, zugzwang and promotion races." },
  { title: "Queen vs Pieces", level: "Advanced", chapters: 2, lessons: 7, lesson: "skill.html?c=queen-vs-pieces", blurb: "Positions where a queen faces several pieces: when she wins and when she is outnumbered." },
  { title: "Studying Master Games", level: "Advanced", chapters: 3, lessons: 12, lesson: "skill.html?c=studying-master-games", blurb: "Tactics from real games between strong players." },

  /* ----- Openings for White ----- */
  { side: "White", title: "Vienna Game", level: "Intermediate", chapters: 4, lessons: 9, course: "course.html?c=vienna", blurb: "Play Nc3 early, then choose between a quiet setup and a sharp f4 break." },
  { side: "White", title: "King's Knight Opening", level: "Beginner", chapters: 4, lessons: 14, course: "course.html?c=kings-knight", blurb: "A flexible start to 1.e4 e5 2.Nf3 that handles the most common replies. Built from master games and Chess.com games." },
  { side: "White", title: "Scotch Game", level: "Beginner", chapters: 4, lessons: 13, course: "course.html?c=scotch", blurb: "Open the centre at once with 3.d4. Learn the main answers 4...Nf6 and 4...Bc5, with the lines masters play most. Built from master games and Chess.com games." },
  { side: "White", title: "Ponziani Opening", level: "Beginner", chapters: 4, lessons: 13, course: "course.html?c=ponziani", blurb: "3.c3: prepare d4 and build the centre. An old idea that sets problems for unprepared players. Built from master games and Chess.com games." },
  { side: "White", title: "Fried Liver Attack", level: "Beginner", chapters: 4, lessons: 14, course: "course.html?c=fried-liver", blurb: "A sharp attack against the f7 square, and how to handle Black's best defenses." },
  { side: "White", title: "Danish Gambit", level: "Beginner", chapters: 5, lessons: 10, course: "course.html?c=danish", blurb: "Give up pawns for fast development and open lines toward the king." },
  { side: "White", title: "Smith-Morra Gambit", level: "Intermediate", chapters: 4, lessons: 9, course: "course.html?c=smith-morra", blurb: "Give a pawn against the Sicilian with 3.c3 for fast development and open lines. Built from master games and Chess.com games." },
  { side: "White", title: "Alapin Sicilian", level: "Beginner", chapters: 5, lessons: 16, course: "course.html?c=alapin", blurb: "2.c3 against the Sicilian: build a centre with d4 and avoid Black's sharpest lines. Built from master games and Chess.com games." },
  { side: "White", title: "Anti-Sicilian with 3.Nc3", level: "Intermediate", chapters: 4, lessons: 16, course: "course.html?c=anti-sicilian-nc3", blurb: "Sidestep the heaviest Sicilian theory with a setup you can learn quickly. Built from master games and Chess.com games." },
  { side: "White", title: "Trompowsky Attack", level: "Intermediate", chapters: 6, lessons: 10, course: "course.html?c=trompowsky", blurb: "Pin the knight early and steer 1.d4 games away from main-line theory." },
  { side: "White", title: "Larsen's Opening (1.b3)", level: "Intermediate", chapters: 4, lessons: 14, course: "course.html?c=larsen", blurb: "1.b3 and Bb2: aim the bishop down the long diagonal and play a flexible setup. Built from master games and Chess.com games." },
  { side: "White", title: "Bird Opening", level: "Intermediate", chapters: 3, lessons: 8, course: "course.html?c=bird", blurb: "1.f4: grab e5, fianchetto or build a Stonewall, and know how to meet From's Gambit. Built from master games and Chess.com games." },
  { side: "White", title: "English Opening", level: "Advanced", chapters: 5, lessons: 14, course: "course.html?c=english", blurb: "A flexible 1.c4 system that suits patient, positional players." },
  { side: "White", title: "Attacking the Caro-Kann", level: "Intermediate", chapters: 5, lessons: 19, course: "course.html?c=caro-kann-attack", blurb: "How White plays against 1...c6: the Advance, the Exchange and Panov, 3.Nc3, the Fantasy and the Two Knights. Built from master games and Chess.com games." },
  { side: "White", title: "Hillbilly Attack", level: "Advanced", chapters: 2, lessons: 4, course: "course.html?c=hillbilly", blurb: "2.Bc4 against the Caro-Kann: a cheeky bishop move that invites ...d5 and sets traps. Built from master games and Chess.com games." },
  { side: "White", title: "1.e4 Repertoire: Open Games", level: "Intermediate", chapters: 4, lessons: 20, course: "course.html?c=open-games", blurb: "A complete plan against 1.e4 e5, built from the openings above. Built from master games and Chess.com games." },
  { side: "White", title: "1.e4 Repertoire: Other Defenses", level: "Intermediate", chapters: 7, lessons: 17, course: "course.html?c=e4-repertoire", blurb: "Ready answers to the Caro-Kann, French, Pirc, Modern and Scandinavian." },
  { side: "White", title: "Annoying Openings: Ruy, Benko, Semi-Slav (White)", level: "Advanced", chapters: 5, lessons: 25, course: "course.html?c=annoying-white", blurb: "A tour of three openings GothamChess finds hardest to face: the Ruy Lopez and its many branches, the Benko Gambit with the king walk and calmer anti-Benko tries, and the Semi-Slav with the Meran, the Botvinnik and g3." },
  { side: "White", title: "The Blackmar-Diemer Gambit", level: "Intermediate", chapters: 4, lessons: 15, course: "course.html?c=blackmar-diemer", blurb: "Against 1...d5, give up the e-pawn with 2.e4 and 4.f3 for fast development, an open f-file and a kingside attack." },
  { side: "White", title: "The Catalan", level: "Intermediate", chapters: 5, lessons: 12, course: "course.html?c=catalan", blurb: "A solid system for White: d4 and c4, a knight on f3, the bishop on g2 and castle. Gambit c4, then win it back with Ne5 or Qc2 and take the centre." },
  { side: "White", title: "Evans Gambit", level: "Intermediate", chapters: 5, lessons: 10, course: "course.html?c=evans", blurb: "A gambit repertoire with Nf3 and Bc4: the Evans Gambit against ...Bc5, the Nakhmanson against ...Nf6, and the Steinitz attack against the Petrov." },
  { side: "White", title: "The 3.g4 Gambit", level: "Intermediate", chapters: 5, lessons: 9, course: "course.html?c=g4-gambit", blurb: "A new idea against 1...Nf6 and 2...e6: throw in g4. If the knight takes, grab the whole centre with e4 and use the open g-file." },
  { side: "White", title: "Every Gambit: White", level: "Beginner", chapters: 7, lessons: 24, course: "course.html?c=gambits-white", blurb: "A tour of White's gambits against every defence: the King's and Vienna Gambits, the Danish, Scotch, Jerome and Evans, the Wing and Smith-Morra against the Sicilian, and tricky tries against the French, Caro-Kann, Scandinavian, Dutch and ...Nf6." },
  { side: "White", title: "Grand Prix Attack", level: "Intermediate", chapters: 6, lessons: 16, course: "course.html?c=grand-prix", blurb: "An attacking answer to the Sicilian: Nc3 and f4, then Nf3, a bishop out, castle, Qe1-h4 and f5 against Black's king." },
  { side: "White", title: "The ICBM Gambit", level: "Beginner", chapters: 5, lessons: 9, course: "course.html?c=icbm", blurb: "1.Nf3 d5 2.e4: the Tennison Gambit. Learn the 'Intercontinental Ballistic Missile' queen win, the safer Bc4 plan and what to do against ...Bf5." },
  { side: "White", title: "London System: Attacking Ideas", level: "Intermediate", chapters: 6, lessons: 14, course: "course.html?c=london-attack", blurb: "A sharper London: the Ne5 clamp, Nc3 tricks against ...Qb6, Qb3 against an early ...Bf5, h4-h5 against the fianchetto and the Vaganian Gambit." },
  { side: "White", title: "The Monkey's Bum", level: "Beginner", chapters: 2, lessons: 2, course: "course.html?c=monkeys-bum", blurb: "A tricky answer to 1...g6: Bc4 and Qf3 threaten mate on f7, then d4 offers a pawn for fast development and a long-castle attack." },
  { side: "White", title: "The Prisoner's Gambit", level: "Beginner", chapters: 4, lessons: 10, course: "course.html?c=prisoner", blurb: "After 1.Nf3 d5 2.b3 c5, throw in 3.e4. Learn the five-move queen trap and Magnus Carlsen's Ng5 attack." },
  { side: "White", title: "The Stonewall Attack", level: "Beginner", chapters: 3, lessons: 5, course: "course.html?c=stonewall-attack", blurb: "A system for White: pawns on d4, e3 and f4, bishop on d3, a knight on e5 and a rook lift to h3 against the king." },
  { side: "White", title: "Fast Traps for White", level: "Beginner", chapters: 5, lessons: 16, course: "course.html?c=traps-white", blurb: "Quick wins with White: the Wayward Queen and Scholar's Mate, the Caro-Kann smothered mate, the Ponziani knight trap and the Fried Liver." },
  { side: "White", title: "The Vampire Gambit", level: "Beginner", chapters: 2, lessons: 4, course: "course.html?c=vampire", blurb: "A meme gambit in the English: answer 1...e5 with the vampire fangs, 2.f4, then Nf3 and take the centre slowly." },
  { side: "White", title: "The Wing Gambit", level: "Intermediate", chapters: 2, lessons: 7, course: "course.html?c=wing-gambit", blurb: "Against the French and the Sicilian, play b4 to deflect Black's c-pawn, grab the centre with c3 and d4, and attack on the kingside." },

  /* ----- Openings for Black ----- */
  { side: "Black", title: "Scandinavian Defense", level: "Beginner", chapters: 2, lessons: 10, course: "course.html?c=scandinavian", blurb: "1...d5: hit e4 at once, take back with the queen and set up quickly with ...Qa5, ...Nf6 and ...c6. Built from master games and Chess.com games." },
  { side: "Black", title: "Modern Defense", level: "Intermediate", chapters: 5, lessons: 13, course: "course.html?c=modern", blurb: "One setup against every first move: ...g6, ...Bg7 and ...d6, then strike with ...a6 and ...b5 or ...e5. Built from master games and Chess.com games." },
  { side: "Black", title: "Sicilian Dragon", level: "Advanced", chapters: 2, lessons: 8, course: "course.html?c=dragon", blurb: "The sharpest Sicilian: ...g6 and ...Bg7, castle, and race White's attack on the other wing. Built from master games and Chess.com games." },
  { side: "Black", title: "Four Knights Sicilian", level: "Intermediate", chapters: 4, lessons: 7, course: "course.html?c=four-knights-sicilian", blurb: "...e6, ...Nf6 and ...Nc6: develop quickly and use ...Bb4 to pin the knight. Built from master games and Chess.com games." },
  { side: "Black", title: "Anti-Sicilians for Black", level: "Intermediate", chapters: 5, lessons: 19, course: "course.html?c=anti-sicilians-black", blurb: "Answers to the Alapin, Smith-Morra, Rossolimo and other side lines. Built from master games and Chess.com games." },
  { side: "Black", title: "Dutch Defense: Stonewall", level: "Intermediate", chapters: 2, lessons: 6, course: "course.html?c=stonewall-dutch", blurb: "Build a firm pawn wall and aim for a kingside attack." },
  { side: "Black", title: "Dutch Defense: Leningrad", level: "Advanced", chapters: 4, lessons: 13, course: "course.html?c=dutch-leningrad", blurb: "A dynamic fianchetto against 1.d4 with chances to attack. Built from master games and Chess.com games." },
  { side: "Black", title: "Dutch Defense: Sidelines", level: "Intermediate", chapters: 4, lessons: 11, course: "course.html?c=dutch-sidelines", blurb: "Handle White's early gambits and off-beat tries against the Dutch. Built from master games and Chess.com games." },
  { side: "Black", title: "Grünfeld Defense", level: "Advanced", chapters: 2, lessons: 9, course: "course.html?c=grunfeld", blurb: "Let White build a big centre, then hit it with ...Bg7, ...c5 and ...Nc6. Built from master games and Chess.com games." },
  { side: "Black", title: "Queen's Gambit Declined", level: "Intermediate", chapters: 2, lessons: 8, course: "course.html?c=qgd", blurb: "2...e6: the solid answer to the Queen's Gambit. Hold d5, castle and free your game with ...c5 or ...e5. Built from master games and Chess.com games." },
  { side: "Black", title: "Queen's Gambit Accepted", level: "Beginner", chapters: 3, lessons: 7, course: "course.html?c=qga", blurb: "Take the c4 pawn, then give it back at the right time with ...e6, ...c5 and fast development. Built from master games and Chess.com games." },
  { side: "Black", title: "Czech Benoni", level: "Intermediate", chapters: 5, lessons: 5, course: "course.html?c=czech-benoni", blurb: "...c5 and ...e5 lock the centre. A solid, slow setup with a plan of ...f5 or ...b5. Built from master games and Chess.com games." },
  { side: "Black", title: "Budapest Gambit", level: "Beginner", chapters: 3, lessons: 8, course: "course.html?c=budapest", blurb: "A counterpunch to 1.d4 with a handful of quick traps. Built from master games and Chess.com games." },
  { side: "Black", title: "Englund Gambit", level: "Beginner", chapters: 5, lessons: 17, course: "course.html?c=englund", blurb: "A trappy try against 1.d4 for players who like to take risks." },
  { side: "Black", title: "Albin Countergambit", level: "Intermediate", chapters: 3, lessons: 9, course: "course.html?c=albin", blurb: "Hit back at the Queen's Gambit with an early pawn push to e5. Built from master games and Chess.com games." },
  { side: "Black", title: "Traxler Counterattack", level: "Intermediate", chapters: 5, lessons: 13, course: "course.html?c=traxler", blurb: "A wild reply to the Italian that can turn the tables fast." },
  { side: "Black", title: "The Schliemann Gambit", level: "Advanced", chapters: 7, lessons: 22, course: "course.html?c=schliemann", blurb: "Answer the Ruy Lopez with 3...f5. If White takes on f5, push ...e4; if White takes on c6, open your queen and bishop and hunt with ...Qd4." },
  { side: "Black", title: "Scandinavian: Portuguese Gambit", level: "Intermediate", chapters: 6, lessons: 15, course: "course.html?c=portuguese", blurb: "A Scandinavian with 2...Nf6. Bring the bishop to g4, offer the e-pawn, and when White grabs everything, attack the king on f2." },
  { side: "Black", title: "d4 Sidelines for Black", level: "Intermediate", chapters: 2, lessons: 17, course: "course.html?c=d4-sidelines-black", blurb: "Meet the London, Trompowsky and other early deviations with confidence. Built from master games and Chess.com games." },
  { side: "Black", title: "Caro-Kann Bonus Lines", level: "Advanced", chapters: 6, lessons: 19, course: "course.html?c=caro-kann-bonus", blurb: "Extra variations to widen your Caro-Kann repertoire. Built from master games and Chess.com games." },
  { side: "Black", title: "Annoying Openings: London and Catalan (Black)", level: "Advanced", chapters: 4, lessons: 12, course: "course.html?c=annoying-black", blurb: "How to meet two of the most annoying White systems: the ...c5 and ...Qb6 ideas and the ...Nh5 bishop hunt against the London, and the open Catalan with ...dxc4 and ...Bb4+." },
  { side: "Black", title: "Beating the London System", level: "Intermediate", chapters: 3, lessons: 7, course: "course.html?c=anti-london", blurb: "A rare weapon for Black against the London: ...c5, take on d4, then ...f6, ...g5 and ...e5 to grab the centre and attack." },
  { side: "Black", title: "The Beef Eater", level: "Beginner", chapters: 3, lessons: 8, course: "course.html?c=beef-eater", blurb: "A Modern Defence setup against 1.d4: trade your bishop on c3 to wreck White's pawns, then ...f5, ...Nf6, ...Qa5 and ...Nbd7." },
  { side: "Black", title: "The Dark Knight Gambit", level: "Intermediate", chapters: 4, lessons: 12, course: "course.html?c=dark-knight", blurb: "Against the Fried Liver knight jump 4.Ng5, take on e4. If White forks with Nxf7, ...Qh4 starts a ferocious attack." },
  { side: "Black", title: "Dutch Defense", level: "Intermediate", chapters: 3, lessons: 8, course: "course.html?c=dutch", blurb: "Answer 1.d4 with 1...f5. Build the Leningrad with ...g6, ...Bg7, ...d6 and ...e5, and know how to meet the Staunton and Lisitsin gambits." },
  { side: "Black", title: "French Defense", level: "Intermediate", chapters: 4, lessons: 8, course: "course.html?c=french", blurb: "1.e4 e6 2.d4 d5: pressure the Advance with ...c5, ...Nc6, ...Qb6 and ...Nf5, castle long in the Exchange, and keep it simple with the Rubinstein or Fort Knox." },
  { side: "Black", title: "Every Gambit: Black", level: "Beginner", chapters: 7, lessons: 22, course: "course.html?c=gambits-black", blurb: "Black's gambits and traps in one place: the Stafford, the Blackburne Shilling, the Traxler, the Latvian, the Portuguese, the Englund mate in eight, the Albin knight promotion, the Budapest's ...Nd3# trap and more." },
  { side: "Black", title: "The Godley Gambit", level: "Beginner", chapters: 2, lessons: 7, course: "course.html?c=godley", blurb: "A Caro-Kann gambit: after 3.exd5 play ...Nf6, give up a pawn for fast development, strike with ...e5 and castle long." },
  { side: "Black", title: "Nimzo-Indian Defense", level: "Intermediate", chapters: 5, lessons: 22, course: "course.html?c=nimzo", blurb: "Pin the knight with ...Bb4, take on c3 to double White's pawns, then ...b6, ...Bb7 and a knight on e4 held by ...f5." },
  { side: "Black", title: "The Rozman French", level: "Intermediate", chapters: 4, lessons: 12, course: "course.html?c=rozman-french", blurb: "A rare idea in the French Defence: trade knights on f6, take back with the g-pawn, castle long and attack down the g-file." },
  { side: "Black", title: "Slav Defense", level: "Intermediate", chapters: 4, lessons: 13, course: "course.html?c=slav", blurb: "The d5 and c6 setup against 1.d4 and 1.c4: the open Slav, the solid Semi-Slav triangle, and the 'London with Black' with ...Bf5." },
  { side: "Black", title: "Fast Traps for Black", level: "Beginner", chapters: 3, lessons: 13, course: "course.html?c=traps-black", blurb: "Quick wins with Black: the Blackburne Shilling, the Icelandic queen mate, the Englund's eight-move mate, the Albin's Lasker Trap and the Stafford." },
  { side: "White", title: "The Center Game", level: "Beginner", chapters: 3, lessons: 5, course: "course.html?c=center-game", blurb: "2.d4 and 3.Qxd4: bring the queen out early, castle queenside and attack. Built from master games and Chess.com games." },
  { side: "Black", title: "Alekhine's Defense", level: "Intermediate", chapters: 2, lessons: 5, course: "course.html?c=alekhine", blurb: "1...Nf6: invite White's pawns forward, then attack the big centre. Built from master games and Chess.com games." },
  { side: "Black", title: "The Kalashnikov Sicilian", level: "Advanced", chapters: 2, lessons: 5, course: "course.html?c=kalashnikov", blurb: "A fighting Sicilian with ...e5 and ...d6: kick the knight away and take space. Built from master games and Chess.com games." },
  { side: "Black", title: "Owen's Defense", level: "Intermediate", chapters: 2, lessons: 6, course: "course.html?c=owen", blurb: "1...b6 and ...Bb7: aim the bishop at e4 and play flexibly. Built from master games and Chess.com games." }
];

/* Tag the opening courses written earlier with the side they belong to */
const EARLIER_SIDES = {
  "The Italian Game": "White", "The London System": "White", "Queen's Gambit Essentials": "White", "Ruy Lopez Deep Dive": "White",
  "Defending with the Caro-Kann": "Black", "Sicilian Defense Basics": "Black", "King's Indian Defense": "Black"
};
COURSES.forEach(c => { if (!c.side && EARLIER_SIDES[c.title]) c.side = EARLIER_SIDES[c.title]; });

/* ---------- Course cards, icons and the three shelves ---------- */
const GROUP_HUE = { basics: 140, mates: 285, tactics: 18, endgames: 185, strategy: 225 };
function hueOf(text) { let h = 0; for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h % 360; }
/* An icon for one course: the piece of its first move (or its topic) over a short label, on a colour of its own */
function courseIcon(c) {
  const d = (typeof COURSE_ICONS !== "undefined" && COURSE_ICONS[c.title]) || { p: "P", t: "" };
  const el = document.createElement("div");
  el.className = "course-icon " + (c.side === "Black" ? "ci-black" : c.side === "White" ? "ci-white" : "ci-skill");
  el.style.setProperty("--h", c.side ? hueOf(c.title) : (GROUP_HUE[d.g] != null ? GROUP_HUE[d.g] : 150));
  el.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.className = "ci-label"; label.textContent = d.t;
  el.append(makePiece(c.side === "Black" ? d.p.toLowerCase() : d.p.toUpperCase()), label);
  return el;
}
const completedTitles = new Set();                          // courses finished on this browser (filled by renderInProgress)
function courseCard(c) {
  const el = document.createElement("article");
  el.className = "card course-card";
  const head = document.createElement("div"); head.className = "card-head";
  const text = document.createElement("div");
  const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = c.side ? c.level + " · " + c.side : c.level;
  const h = document.createElement("h3"); h.textContent = c.title;
  text.append(tag, h);
  if (completedTitles.has(c.title)) { const ok = document.createElement("span"); ok.className = "tag tag-done"; ok.textContent = "\u2713 Completed"; text.append(ok); }
  head.append(courseIcon(c), text);
  const p = document.createElement("p"); p.textContent = c.blurb;
  const m = document.createElement("div"); m.className = "meta"; m.textContent = c.chapters ? c.chapters + (c.chapters === 1 ? " chapter" : " chapters") : c.lessons + " steps";
  el.append(head, p, m);
  if (c.course || c.lesson) {
    const play = document.createElement("a");
    play.className = "btn btn-small"; play.href = c.course || c.lesson;
    play.textContent = c.course ? "Start course" : "Play lesson";
    el.append(play);
  }
  return el;
}
const SHELVES = [
  { title: "Skills and tactics", test: c => !c.side },
  { title: "White openings", test: c => c.side === "White" },
  { title: "Black openings", test: c => c.side === "Black" }
];
/* The Skills and tactics tab splits the skill courses into topics (the topic of each comes from icons.js) */
const skillGroup = c => ((typeof COURSE_ICONS !== "undefined" && COURSE_ICONS[c.title]) || {}).g || "basics";
const SKILL_SHELVES = [
  { title: "The basics", test: c => skillGroup(c) === "basics" },
  { title: "Checkmates", test: c => skillGroup(c) === "mates" },
  { title: "Tactics", test: c => skillGroup(c) === "tactics" },
  { title: "Strategy and planning", test: c => skillGroup(c) === "strategy" },
  { title: "Endgames", test: c => skillGroup(c) === "endgames" }
];
/* White and Black opening tabs: grouped by the family of the opening, matched on the course title.
   Anything that matches no group lands in "More openings" so a new course never disappears. */
function familyShelves(defs) {
  const shelvesOut = defs.map(d => ({ title: d.title, test: c => familyOf(defs, c) === d.title }));
  shelvesOut.push({ title: "More openings", test: c => familyOf(defs, c) === null });
  return shelvesOut;
}
function familyOf(defs, c) { const d = defs.find(x => x.re.test(c.title)); return d ? d.title : null; }
const WHITE_FAMILIES = [
  { title: "Open games (1.e4 e5)", re: /Vienna|King's Knight|Scotch|Ponziani|Center Game|Italian|Ruy Lopez|Open Games|Evans|Fried Liver|Danish/i },
  { title: "Against the Sicilian and other defences", re: /Smith-Morra|Alapin|Anti-Sicilian|Grand Prix|Other Defenses|Hillbilly|Wing Gambit/i },
  { title: "1.d4 and 1.c4 systems", re: /London|Trompowsky|Catalan|Queen's Gambit|Blackmar|3\.g4|English|Stonewall Attack/i },
  { title: "Flank openings", re: /Larsen|Bird|ICBM|Prisoner/i },
  { title: "Gambits and traps", re: /Every Gambit|Fast Traps|Monkey|Vampire|Annoying/i }
];
const BLACK_FAMILIES = [
  { title: "Against 1.e4 e5", re: /Traxler|Schliemann|Dark Knight|Open Game/i },
  { title: "Sicilian defences", re: /Sicilian|Dragon|Kalashnikov/i },
  { title: "Caro-Kann, French and other defences to 1.e4", re: /Caro-Kann|French|Scandinavian|Alekhine|Owen|Modern|Godley|Pirc/i },
  { title: "Queen's Gambit systems", re: /Queen's Gambit|Slav|Benoni|Albin/i },
  { title: "Indian defences", re: /Gr\u00fcnfeld|Grunfeld|Nimzo|King's Indian|Beef Eater/i },
  { title: "Dutch and gambits against 1.d4", re: /Dutch|Budapest|Englund/i },
  { title: "Against the London and sidelines", re: /London|Catalan|Sidelines|Trompowsky/i },
  { title: "Gambits and traps", re: /Every Gambit|Fast Traps/i }
];
const WHITE_SHELVES = familyShelves(WHITE_FAMILIES), BLACK_SHELVES = familyShelves(BLACK_FAMILIES);
const shelves = document.getElementById("course-grid");
let courseFilter = "all", courseQuery = "";
function matchesQuery(c) {
  if (!courseQuery) return true;
  const icon = (typeof COURSE_ICONS !== "undefined" && COURSE_ICONS[c.title]) || {};
  const hay = (c.title + " " + c.blurb + " " + c.level + " " + (c.side || "skills tactics") + " " + (icon.t || "")).toLowerCase();
  return courseQuery.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
}
function renderCourses(filter) {
  courseFilter = filter;
  shelves.textContent = "";
  const shown = COURSES.filter(c => (filter === "all" || c.level === filter || c.side === filter || (filter === "Skills" && !c.side)) && matchesQuery(c));
  document.getElementById("course-count").textContent = shown.length + (shown.length === 1 ? " course" : " courses") + (courseQuery ? " matching \u201c" + courseQuery + "\u201d" : "");
  if (!shown.length) { const none = document.createElement("p"); none.className = "no-results"; none.textContent = "No courses match. Try a different word, like an opening name or a skill such as \u201cendgame\u201d."; shelves.className = "shelves"; shelves.append(none); return; }
  /* every tab is a set of sliders: All and the level tabs have three (skills, White, Black); Skills, White and Black have one per topic or opening family */
  const sets = filter === "Skills" ? SKILL_SHELVES : filter === "White" ? WHITE_SHELVES : filter === "Black" ? BLACK_SHELVES : SHELVES;
  shelves.className = "shelves";
  sets.forEach((sh, i) => {
    const list = shown.filter(sh.test);
    if (!list.length) return;
    const box = document.createElement("section");
    box.className = "shelf";
    const head = document.createElement("div"); head.className = "shelf-head";
    const h = document.createElement("h3"); h.id = "shelf-title-" + i; h.textContent = sh.title;
    const n = document.createElement("span"); n.className = "shelf-count"; n.textContent = list.length;
    h.append(n);
    const nav = document.createElement("div"); nav.className = "shelf-nav";
    const left = document.createElement("button"), right = document.createElement("button");
    left.type = right.type = "button";
    left.className = right.className = "shelf-btn";
    left.textContent = "‹"; right.textContent = "›";
    left.setAttribute("aria-label", "Scroll " + sh.title + " left"); right.setAttribute("aria-label", "Scroll " + sh.title + " right");
    nav.append(left, right);
    head.append(h, nav);
    const rail = document.createElement("div");
    rail.className = "rail"; rail.tabIndex = 0;
    rail.setAttribute("role", "group"); rail.setAttribute("aria-labelledby", h.id);
    list.forEach(c => rail.append(courseCard(c)));
    const update = () => {
      left.disabled = rail.scrollLeft <= 2;
      right.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    };
    left.addEventListener("click", () => rail.scrollBy({ left: -rail.clientWidth * 0.9, behavior: "smooth" }));
    right.addEventListener("click", () => rail.scrollBy({ left: rail.clientWidth * 0.9, behavior: "smooth" }));
    rail.addEventListener("scroll", update, { passive: true });
    box.append(head, rail);
    shelves.append(box);
    update();
    window.addEventListener("resize", update);
  });
}
const searchBox = document.getElementById("course-search");
searchBox.addEventListener("input", () => { courseQuery = searchBox.value.trim(); renderCourses(courseFilter); });
searchBox.addEventListener("keydown", e => { if (e.key === "Escape") { searchBox.value = ""; courseQuery = ""; renderCourses(courseFilter); } });
document.querySelectorAll(".chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCourses(btn.dataset.filter);
  });
});
renderCourses("all");
document.getElementById("stat-courses").textContent = COURSES.length;

/* ---------- In-progress courses: started but not finished ---------- */
const progBox = document.getElementById("inprogress"), progRail = document.getElementById("inprogress-rail");
function readJSON(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
function loadSkillData(id) {
  globalThis.SKILL_DATA = globalThis.SKILL_DATA || {};
  if (globalThis.SKILL_DATA[id]) return Promise.resolve(globalThis.SKILL_DATA[id]);
  return new Promise(resolve => {
    const sc = document.createElement("script");
    sc.src = "skill-" + id + ".js";
    sc.onload = () => resolve(globalThis.SKILL_DATA[id] || null);
    sc.onerror = () => resolve(null);
    document.head.append(sc);
  });
}
/* { done, total } for one course, or null when nothing is saved for it */
async function courseProgress(c) {
  const link = c.course || c.lesson || "", m = /[?&]c=([a-z0-9-]+)/.exec(link);
  if (c.course && m) {
    const saved = readJSON("knightly-course3-" + m[1]);
    if (!saved || !Array.isArray(saved.done) || !saved.done.length || !globalThis.KnightlyProgress) return null;
    const D = await KnightlyProgress.loadCourseData(m[1]);
    if (!D) return null;
    const ids = KnightlyProgress.courseSteps(D).ids, set = new Set(saved.done);
    return { done: ids.filter(x => set.has(x)).length, total: ids.length };
  }
  if (c.lesson && m) {
    const saved = readJSON("knightly-skill-" + m[1]);
    if (!saved || !Array.isArray(saved.done) || !saved.done.length) return null;
    const D = await loadSkillData(m[1]);
    if (!D) return null;
    const ids = new Set(); D.chapters.forEach(ch => ch.puzzles.forEach(p => ids.add(p.id)));
    return { done: saved.done.filter(x => ids.has(x)).length, total: ids.size };
  }
  if (link === "lesson.html") {                           // Tactics Level 1
    const done = readJSON("knightly-tactics1-done");
    return Array.isArray(done) && done.length ? { done: done.length, total: c.lessons } : null;
  }
  return null;
}
async function renderInProgress() {
  const found = [], finished = new Set();
  for (const c of COURSES) {
    const p = await courseProgress(c);
    if (p && p.total && p.done > 0 && p.done < p.total) found.push({ c: c, p: p });
    else if (p && p.total && p.done >= p.total) finished.add(c.title);
  }
  const changed = finished.size !== completedTitles.size || [...finished].some(t => !completedTitles.has(t));
  if (changed) { completedTitles.clear(); finished.forEach(t => completedTitles.add(t)); renderCourses(courseFilter); }
  found.sort((x, y) => y.p.done / y.p.total - x.p.done / x.p.total);
  progRail.textContent = "";
  found.forEach(({ c, p }) => {
    const card = courseCard(c);
    const pct = Math.round(p.done / p.total * 100);
    const bar = document.createElement("span"); bar.className = "cc-bar";
    const fill = document.createElement("i"); fill.style.width = pct + "%"; bar.append(fill);
    bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-valuenow", String(pct)); bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100");
    bar.setAttribute("aria-label", c.title + " progress");
    const txt = document.createElement("div"); txt.className = "meta"; txt.textContent = pct + "% done (" + p.done + " of " + p.total + ")";
    const meta = card.querySelector(".meta");
    meta.replaceWith(txt);
    txt.after(bar);
    const btn = card.querySelector(".btn"); if (btn) btn.textContent = "Continue";
    progRail.append(card);
  });
  progBox.hidden = !found.length;
  document.getElementById("inprogress-count").textContent = found.length;
}
function renderReviewBox() {
  const m = readJSON("knightly-missed"), n = m && typeof m === "object" ? Object.keys(m).length : 0;
  const box = document.getElementById("review-box");
  box.hidden = !n;
  document.getElementById("review-text").textContent = n === 1 ? "You have 1 puzzle you got wrong. Replay it until you get it right." : "You have " + n + " puzzles you got wrong. Replay them until you get them right.";
}
renderReviewBox();
renderInProgress();
window.addEventListener("pageshow", () => { renderReviewBox(); });
window.addEventListener("pageshow", renderInProgress);
window.addEventListener("hashchange", () => { if (location.hash === "#courses") { renderInProgress(); renderReviewBox(); } });

/* Top courses row */
const topGrid = document.getElementById("top-grid");
["Tactics Level 1", "The London System", "Scandinavian Defense"].forEach(title => {
  const c = COURSES.find(x => x.title === title);
  if (c) topGrid.append(courseCard(c));
});

/* ---------- Boards ---------- */
const heroBoard = new ChessBoard(document.getElementById("hero-board"), { interactive: false });
heroBoard.setPosition("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w");

/* ---------- Practice board: full rules, both sides ---------- */
const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const freeStatus = document.getElementById("free-status");
const freeBoard = new ChessBoard(document.getElementById("free-board"), { interactive: true, flipTurn: true, onChange: updateFree });
/* the evaluation bar beside the practice board (eval.js; the Lichess cloud engine) */
if (globalThis.KnightlyEval) KnightlyEval.attachBar(freeBoard, document.getElementById("free-board-col"), document.getElementById("free-eval"));
/* Move history for the practice board: each entry is the position (FEN) and the move that led to it */
let freeHist = [], freeAt = 0;
function fenNow() { return globalThis.KnightlyEval ? KnightlyEval.fenOf(freeBoard) : START_FEN; }
let setFreeBar = null;
function updateFree(mv) {
  if (mv) {                                              // a real move was played: drop anything "ahead" of this point
    freeHist = freeHist.slice(0, freeAt + 1);
    freeHist.push({ fen: fenNow(), last: { from: mv.from, to: mv.to } });
    freeAt = freeHist.length - 1;
  }
  const s = freeBoard.status(), side = s.turn === "w" ? "White" : "Black", other = s.turn === "w" ? "Black" : "White";
  if (s.over === "checkmate") freeStatus.textContent = "Checkmate! " + other + " wins.";
  else if (s.over === "stalemate") freeStatus.textContent = "Stalemate. The game is a draw.";
  else freeStatus.textContent = side + " to move" + (s.check ? " (in check)" : "");
  freeBoard.setInteractive(!s.over);
  if (setFreeBar) setFreeBar(freeAt > 0, freeAt < freeHist.length - 1);
}
function freeGo(i) {
  if (i < 0 || i >= freeHist.length || i === freeAt) return;
  freeAt = i;
  freeBoard.setPosition(freeHist[i].fen);
  freeBoard.last = freeHist[i].last; freeBoard.refresh();
  updateFree();
}
if (globalThis.KnightlyHistory) setFreeBar = KnightlyHistory.mountBar(document.querySelector("#free-board-col").parentNode.querySelector(".puzzle-side") || document.getElementById("free-board-col"), () => freeGo(freeAt - 1), () => freeGo(freeAt + 1));
function resetFree() {
  freeBoard.setPosition(START_FEN);
  freeHist = [{ fen: fenNow(), last: null }]; freeAt = 0;
  updateFree();
}
document.addEventListener("keydown", e => {
  if (e.target.closest && e.target.closest("input, textarea, select")) return;
  const v = document.querySelector('.view[data-view="puzzles"]');
  if (!v || v.hidden || v.offsetParent === null) return;
  if (e.key === "ArrowLeft") { freeGo(freeAt - 1); e.preventDefault(); }
  else if (e.key === "ArrowRight") { freeGo(freeAt + 1); e.preventDefault(); }
});
document.getElementById("free-reset").addEventListener("click", resetFree);
resetFree();

/* ---------- Puzzles: mate in one ---------- */
/* Puzzles for the "Try a puzzle" box. The three below show straight away; once the course library has
   loaded, "Next puzzle" draws from every skill and tactics course. Each has a position (fen), the line of
   moves (steps: the player's move, the reply, and so on), the goal, hints and an explanation. */
const STARTER_PUZZLES = [
  { key: "starter-1", title: "Back-rank mate", fen: "6k1/5ppp/8/8/8/8/8/R5K1 w", goal: "mate", steps: [{ uci: "a1a8", san: "Ra8#" }],
    hints: ["The king is boxed in by its own pawns."], why: "Ra8 checks along the eighth rank. The king's own pawns block f7, g7 and h7, and the rook covers f8 and h8, so there is nowhere to run." },
  { key: "starter-2", title: "Scholar's mate pattern", fen: "r1bqk1nr/pppp1ppp/2n5/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w", goal: "mate", steps: [{ uci: "h5f7", san: "Qxf7#" }],
    hints: ["The f7 pawn is only defended by the king."], why: "Qxf7 is backed up by the bishop on c4, so the king can't capture it. The queen also covers e7 and f8, which seals every escape square." },
  { key: "starter-3", title: "Fool's mate (Black to move)", fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b", goal: "mate", steps: [{ uci: "d8h4", san: "Qh4#" }],
    hints: ["White weakened the king's diagonal."], why: "The f and g pawns have left the diagonal, so Qh4 gives check straight to the king. Nothing can block it and the king has no safe square." }
];
let PUZZLES = STARTER_PUZZLES, libraryLoaded = false;
const lastStudentPly = p => p.steps.length - 1 - ((p.steps.length - 1) % 2);
const GOAL_TEXT = { mate: "Find the checkmate.", win: "Find the winning move.", draw: "Find the move that holds the draw." };
/* load every skill course and pool their puzzles */
function loadLibrary() {
  if (!document.head) return;
  const ids = COURSES.map(c => /^skill\.html\?c=([a-z0-9-]+)$/.exec(c.lesson || "")).filter(Boolean).map(m => m[1]);
  Promise.all(ids.map(loadSkillData)).then(list => {
    const pool = [];
    list.forEach((D, i) => { if (D) D.chapters.forEach(ch => ch.puzzles.forEach(p => { if (p.steps && p.steps.length) pool.push(Object.assign({}, p, { key: ids[i] + "|" + p.id, course: D.title })); })); });
    if (pool.length) {
      PUZZLES = pool; libraryLoaded = true;
      /* the page opened on a starter puzzle: if nothing has been tried yet, swap it for a random one */
      if (!touched && !solved) { idx = 0; showPuzzle(PUZZLES[Math.floor(Math.random() * PUZZLES.length)]); }
    }
  });
}

const els = {
  board: document.getElementById("puzzle-board"),
  title: document.getElementById("puzzle-title"),
  status: document.getElementById("puzzle-status"),
  xp: document.getElementById("xp-count"),
  ach: document.getElementById("achievement"),
  reset: document.getElementById("puzzle-reset"),
  next: document.getElementById("puzzle-next"),
  coach: document.getElementById("puzzle-coach"),
  why: document.getElementById("puzzle-why"),
  badges: document.getElementById("badge-list"),
  board_lb: document.getElementById("leaderboard-body")
};

let idx = 0, solved = false, xp = 0, solvedSet = new Set(), hintLevel = 0, cur = STARTER_PUZZLES[0], ply = 0, busy = false, seen = new Set(), usedHintThisPuzzle = false, touched = false;
let puzzleBoard = new ChessBoard(els.board, { interactive: true, onMove: tryMove });
let puzzleFlipped = false;
/* Black to move: turn the board round so Black's pieces are at the bottom */
function ensurePuzzleBoard(black) {
  if (puzzleFlipped === black) return;
  puzzleFlipped = black;
  const old = els.board, el = old.cloneNode(false);      // a fresh element, so the old board's handlers do not linger
  old.replaceWith(el);
  els.board = el;
  puzzleBoard = new ChessBoard(el, { interactive: true, flipped: black, onMove: tryMove });
}

/* ---------- Leaderboard (sample players are made up) ---------- */
const SAMPLE_PLAYERS = [
  { name: "KnightOwl", xp: 120 }, { name: "PawnStorm", xp: 90 }, { name: "QueenSide", xp: 70 },
  { name: "BishopBeat", xp: 50 }, { name: "RookRoller", xp: 30 }
];
function renderLeaderboard() {
  const rows = SAMPLE_PLAYERS.concat([{ name: "You", xp: xp, me: true }]).sort((a, b) => b.xp - a.xp);
  els.board_lb.textContent = "";
  rows.forEach((r, i) => {
    const tr = document.createElement("tr");
    if (r.me) tr.className = "me";
    [i + 1, r.name, r.xp].forEach(v => { const td = document.createElement("td"); td.textContent = v; tr.append(td); });
    els.board_lb.append(tr);
  });
}

/* ---------- Achievements ---------- */
const BADGES = [
  { id: "first", name: "First Mate", desc: "Solve your first puzzle", test: () => solvedSet.size >= 1 },
  { id: "xp30", name: "Rising Pawn", desc: "Reach 30 XP", test: () => xp >= 30 },
  { id: "ten", name: "Puzzle Pro", desc: "Solve 10 puzzles", test: () => solvedSet.size >= 10 },
  { id: "nohint", name: "Own Thinking", desc: "Solve a puzzle without hints", test: () => noHintSolve }
];
let noHintSolve = false;
function renderBadges() {
  els.badges.textContent = "";
  BADGES.forEach(b => {
    const li = document.createElement("li");
    const earned = b.test();
    li.className = earned ? "badge earned" : "badge";
    li.textContent = (earned ? "Unlocked: " : "Locked: ") + b.name + " (" + b.desc + ")";
    els.badges.append(li);
  });
  /* Streak badges from daily practice */
  if (globalThis.KnightlyProgress) globalThis.KnightlyProgress.streakBadges().forEach(b => {
    const li = document.createElement("li");
    li.className = b.earned ? "badge earned streak-badge" : "badge streak-badge";
    const m = document.createElement("span"); m.className = "medal mini tier-" + b.tier; m.textContent = b.days; m.setAttribute("aria-hidden", "true");
    const t = document.createElement("span"); t.textContent = (b.earned ? "Unlocked: " : "Locked: ") + b.name + " (" + b.desc + ")";
    li.append(m, t);
    els.badges.append(li);
  });
}

try { xp = parseInt(localStorage.getItem("knightly-xp"), 10) || 0; } catch (e) { /* storage unavailable */ }
els.xp.textContent = xp;

function showPuzzle(p) {
  cur = p; ply = 0; busy = false; solved = false; hintLevel = 0; usedHintThisPuzzle = false; seen.add(p.key);
  ensurePuzzleBoard(p.fen.split(" ")[1] === "b");
  puzzleBoard.setPosition(p.fen);
  puzzleBoard.setInteractive(true);
  els.title.textContent = "Puzzle " + (idx + 1) + ": " + p.title + (p.course ? " (" + p.course + ")" : "");
  els.status.textContent = (puzzleBoard.turn === "w" ? "White" : "Black") + " to move. " + (GOAL_TEXT[p.goal] || "Find the best move.");
  els.ach.hidden = true;
  els.why.hidden = true;
}
/* the next puzzle: in order while only the starters are loaded, then a random one from the library that has not come up yet */
function nextPuzzle() {
  touched = true; idx++;
  if (!libraryLoaded) { showPuzzle(STARTER_PUZZLES[idx % STARTER_PUZZLES.length]); return; }
  let fresh = PUZZLES.filter(p => !seen.has(p.key));
  if (!fresh.length) { seen.clear(); fresh = PUZZLES; }
  showPuzzle(fresh[Math.floor(Math.random() * fresh.length)]);
}

els.coach.addEventListener("click", () => {
  if (solved || busy) return;
  touched = true;
  const p = cur, step = p.steps[ply];
  hintLevel++; usedHintThisPuzzle = true;
  puzzleBoard.clearMarks();
  const from = step.uci.slice(0, 2), to = step.uci.slice(2, 4);
  if (hintLevel === 1) {
    els.status.textContent = "Coach: " + (ply === 0 && p.hints && p.hints[0] ? p.hints[0] : "look for the move that finishes the job.");
  } else if (hintLevel === 2) {
    els.status.textContent = "Coach: look at the piece on " + from + ".";
    puzzleBoard.mark("hint", from);
  } else {
    els.status.textContent = "Coach: move the piece from " + from + " to " + to + ".";
    puzzleBoard.mark("hint", to);
  }
});

/* Called by the board when the player drops or clicks a legal move. Return false to reject it. */
function tryMove(from, to, promo) {
  if (solved || busy) return false;
  touched = true;
  const p = cur, step = p.steps[ply];
  if (!step) return false;
  const uci = from + to + (promo || "");
  const final = ply === lastStudentPly(p);
  const okFinal = final && step.accept && (step.accept.includes(uci) || (!promo && step.accept.includes(uci + "q")));
  if (uci === step.uci || (promo == null && step.uci === uci + "q") || okFinal) {
    puzzleBoard.clearMarks();
    hintLevel = 0;
    if (final) {
      solved = true;
      puzzleBoard.mark("good", to);
      puzzleBoard.setInteractive(false);
      els.status.textContent = p.goal === "mate" ? "Checkmate! Well done." : "Correct! Well done.";
      els.why.textContent = "Why it works: " + p.why;
      els.why.hidden = false;
      if (!usedHintThisPuzzle) noHintSolve = true;
      award(p);
      return true;
    }
    busy = true;
    puzzleBoard.setInteractive(false);
    els.status.textContent = "Good. Now watch the reply.";
    const reply = p.steps[ply + 1];
    setTimeout(() => {
      puzzleBoard.move(reply.uci.slice(0, 2), reply.uci.slice(2, 4), reply.uci[4] || undefined);
      ply += 2; busy = false;
      puzzleBoard.setInteractive(true);
      els.status.textContent = (p.fen.split(" ")[1] === "b" ? "White" : "Black") + " played " + String(reply.san || "").replace(/[+#]/g, "") + ". Your move.";
    }, 550);
    return true;
  }
  els.status.textContent = "Not quite. Press \u201cAsk the coach\u201d for a hint.";
  return false;
}

function award(p) {
  if (solvedSet.has(p.key)) { renderBadges(); return; }
  solvedSet.add(p.key);
  xp += 10;
  els.xp.textContent = xp;
  try { localStorage.setItem("knightly-xp", String(xp)); } catch (e) { /* ignore */ }
  if (solvedSet.size === 10) {
    els.ach.textContent = "Achievement unlocked: Puzzle Pro. You solved 10 puzzles!";
    els.ach.hidden = false;
  }
  renderLeaderboard();
  renderBadges();
}

els.reset.addEventListener("click", () => showPuzzle(cur));
els.next.addEventListener("click", nextPuzzle);
showPuzzle(STARTER_PUZZLES[0]);
loadLibrary();
renderLeaderboard();
renderBadges();

document.getElementById("year").textContent = new Date().getFullYear();


/* ---------- Practice: drill the courses you have worked through ---------- */
const PR_LEN_KEY = "knightly-drill-length";
let drillLen = 5;
try { drillLen = parseInt(localStorage.getItem(PR_LEN_KEY), 10) || 5; } catch (e) { /* storage unavailable */ }
if ([5, 10, 20].indexOf(drillLen) === -1) drillLen = 5;

const KP = globalThis.KnightlyProgress;
const MIX_SEL_KEY = "knightly-mix-selection";
let mixSel = null;   // ids picked for the mixed drill; null until the player changes it
try { mixSel = JSON.parse(localStorage.getItem(MIX_SEL_KEY)); } catch (e) { mixSel = null; }
function inMix(r) { return mixSel ? mixSel.indexOf(r.id) !== -1 : r.complete; }
function setInMix(id, on) {
  const cur = practiceRows.filter(inMix).map(r => r.id).filter(x => x !== id);
  if (on) cur.push(id);
  mixSel = cur;
  try { localStorage.setItem(MIX_SEL_KEY, JSON.stringify(mixSel)); } catch (e) { /* ignore */ }
  renderMix();
}
function mixHref() { return "drill.html?c=" + practiceRows.filter(inMix).map(r => r.id).join(",") + "&n=" + drillLen; }
function renderMix() {
  const chosen = practiceRows.filter(inMix);
  const lines = chosen.reduce((a, r) => a + r.lines, 0);
  const white = chosen.filter(r => r.side === "White").length, black = chosen.length - white;
  const btn = document.getElementById("mix-start");
  btn.textContent = "Start mixed drill";
  btn.setAttribute("aria-disabled", chosen.length ? "false" : "true");
  btn.classList.toggle("disabled", !chosen.length);
  btn.href = chosen.length ? mixHref() : "#practice";
  document.getElementById("mix-summary").textContent = !chosen.length ? "Tick courses below to add them to the mix." :
    chosen.length + (chosen.length === 1 ? " course" : " courses") + " · " + lines + " lines in the pool" +
    (white && black ? " · White and Black" : black ? " · all Black" : " · all White") + " · " + Math.min(drillLen, lines) + " lines per drill";
  document.querySelectorAll(".pr-mix input").forEach(cb => { cb.checked = chosen.some(r => r.id === cb.dataset.id); });
}
function drillHref(id) { return "course.html?c=" + id + "&drill=1&n=" + drillLen + "&from=practice"; }
function ago(t) {
  if (!t) return "Not drilled yet";
  const d = Math.floor((Date.now() - t) / 86400000);
  return "Last drilled " + (d <= 0 ? "today" : d === 1 ? "yesterday" : d + " days ago");
}

let practiceRows = [];
function practiceCard(r) {
  const el = document.createElement("article");
  el.className = "card pr-card" + (r.complete ? " complete" : "");
  const top = document.createElement("div"); top.className = "pr-top";
  const tag = document.createElement("span"); tag.className = "tag pr-side " + r.side.toLowerCase(); tag.textContent = r.side + " opening";
  const pct = document.createElement("span"); pct.className = "pr-pct"; pct.textContent = r.complete ? "✓ Finished" : r.pct + "%";
  top.append(tag, pct);
  const h = document.createElement("h3"); h.textContent = r.title;
  const bar = document.createElement("div"); bar.className = "pr-bar";
  const fill = document.createElement("i"); fill.style.width = r.pct + "%"; bar.append(fill);
  const meta = document.createElement("p"); meta.className = "pr-meta";
  meta.textContent = r.skillsDone + " of " + r.skillsTotal + " studies mastered · " + r.lines + " lines in the pool";
  const when = document.createElement("p"); when.className = "pr-when";
  when.textContent = ago(r.lastDrill) + (r.drills ? " · " + r.drills + (r.drills === 1 ? " drill" : " drills") : "");
  const acts = document.createElement("div"); acts.className = "pr-actions";
  const go = document.createElement("a"); go.className = "btn btn-small"; go.href = drillHref(r.id); go.textContent = "Drill " + drillLen + " lines";
  const open = document.createElement("a"); open.className = "btn btn-small btn-ghost"; open.href = "course.html?c=" + r.id; open.textContent = r.complete ? "Review" : "Continue";
  acts.append(go, open);
  const mix = document.createElement("label"); mix.className = "pr-mix";
  const cb = document.createElement("input"); cb.type = "checkbox"; cb.dataset.id = r.id; cb.checked = inMix(r);
  cb.addEventListener("change", () => setInMix(r.id, cb.checked));
  mix.append(cb, document.createTextNode(" In the mix"));
  acts.append(mix);
  el.append(top, h, bar, meta, when, acts);
  return el;
}
function renderPractice() {
  const done = practiceRows.filter(r => r.complete), partial = practiceRows.filter(r => !r.complete);
  const byRecent = (a, b) => (a.lastDrill || 0) - (b.lastDrill || 0) || a.title.localeCompare(b.title);   // least recently drilled first
  done.sort(byRecent); partial.sort((a, b) => b.pct - a.pct);
  const dg = document.getElementById("pr-done-grid"), pg = document.getElementById("pr-partial-grid");
  dg.textContent = ""; pg.textContent = "";
  done.forEach(r => dg.append(practiceCard(r)));
  partial.forEach(r => pg.append(practiceCard(r)));
  document.getElementById("pr-done-title").hidden = !done.length;
  document.getElementById("pr-partial-title").hidden = !partial.length;
  document.getElementById("pr-partial-note").hidden = !partial.length;
  document.getElementById("pr-empty").hidden = practiceRows.length > 0;
  document.getElementById("pr-done").textContent = done.length;
  document.getElementById("pr-studies").textContent = practiceRows.reduce((a, r) => a + r.skillsDone, 0);
  let mixed = 0;
  try { mixed = (JSON.parse(localStorage.getItem("knightly-mixed-drills")) || {}).count || 0; } catch (e) { /* ignore */ }
  document.getElementById("pr-drills").textContent = practiceRows.reduce((a, r) => a + (r.drills || 0), 0) + mixed;
  document.getElementById("pr-mix").hidden = !practiceRows.length;
  renderMix();
  document.getElementById("pr-status").textContent = !practiceRows.length ? "" :
    done.length ? "Courses you drilled least recently come first." : "Finish a course to drill all of it. For now you can drill the studies you have mastered.";
  const sur = document.getElementById("pr-surprise");
  sur.disabled = !practiceRows.length;
  sur.title = done.length ? "A random drill from a finished course" : "A random drill from a course in progress";
  document.querySelectorAll("[data-len]").forEach(b => b.classList.toggle("active", +b.dataset.len === drillLen));
}
function renderStreak() {
  const info = KP.streakInfo();
  document.getElementById("st-current").textContent = info.current;
  document.getElementById("st-best").textContent = info.best;
  document.getElementById("pr-streak").classList.toggle("lit", info.today);
  document.getElementById("pr-streak").classList.toggle("cold", info.current === 0);
  document.getElementById("st-msg").textContent =
    info.today ? "You practiced today. Come back tomorrow to make it " + (info.current + 1) + "." :
    info.current ? "Practice today to keep your " + info.current + "-day streak going." :
    info.best ? "Start a new streak today. Your best is " + info.best + (info.best === 1 ? " day." : " days.") :
    "Finish a drill, Skill step or chapter test to start a streak.";
  const week = document.getElementById("st-week");
  week.textContent = "";
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  info.week.forEach(d => {
    const li = document.createElement("li");
    li.className = (d.done ? "st-done" : "") + (d.today ? " st-today" : "");
    li.setAttribute("aria-label", (d.today ? "Today" : names[d.date.getDay()]) + (d.done ? ": practiced" : ": not practiced"));
    const dot = document.createElement("span"); dot.className = "st-dot"; dot.textContent = d.done ? "✓" : "";
    const lab = document.createElement("span"); lab.className = "st-day"; lab.textContent = d.today ? "Today" : names[d.date.getDay()].slice(0, 2);
    li.append(dot, lab);
    week.append(li);
  });
}
function fmtDay(key) {
  const p = key.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]);
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
}
function renderStreakBadges() {
  const list = KP.streakBadges(), ol = document.getElementById("sb-list");
  ol.textContent = "";
  list.forEach(b => {
    const li = document.createElement("li");
    li.className = "sb " + (b.earned ? "earned" : "locked") + (b.next ? " next" : "");
    const medal = document.createElement("span"); medal.className = "medal tier-" + b.tier; medal.textContent = b.days;
    medal.setAttribute("aria-hidden", "true");
    const name = document.createElement("strong"); name.textContent = b.name;
    const sub = document.createElement("span"); sub.className = "sb-sub";
    sub.textContent = b.earned ? (b.date ? "Earned " + fmtDay(b.date) : "Earned") : b.days + "-day streak";
    li.append(medal, name, sub);
    if (b.next) {
      const bar = document.createElement("span"); bar.className = "sb-bar";
      const i = document.createElement("i"); i.style.width = Math.round(b.progress * 100) + "%"; bar.append(i);
      li.append(bar);
    }
    li.setAttribute("aria-label", b.name + ": " + b.desc + (b.earned ? ". Earned." : ". Locked, " + b.toGo + " more days."));
    li.title = b.desc;
    ol.append(li);
  });
  const next = list.find(b => b.next), got = list.filter(b => b.earned).length;
  document.getElementById("sb-next").textContent = (got ? got + " of " + list.length + " earned. " : "") +
    (next ? (next.toGo === 1 ? "1 more day" : next.toGo + " more days") + " in a row for " + next.name + "." : "You have every streak badge!");
}
async function initPractice() {
  if (!KP) return;                                       // progress.js not loaded on this page
  renderStreak();
  renderStreakBadges();
  const ids = COURSES.filter(c => c.course).map(c => ({ id: c.course.split("c=")[1], title: c.title, side: c.side || "White" }));
  const rows = [];
  await Promise.all(ids.map(async c => {
    const sv = KP.readSaved(c.id);
    if (!sv || !sv.done.length) return;
    const D = await KP.loadCourseData(c.id);
    const sum = KP.summarize(c.id, D, sv);
    if (!sum) return;                                    // nothing practiced yet, nothing to drill
    rows.push(Object.assign({ id: c.id, title: c.title, side: D.side === "black" ? "Black" : (D.side === "white" ? "White" : c.side),
      drills: sv.drills || 0, lastDrill: sv.lastDrill || 0 }, sum));
  }));
  practiceRows = rows;
  renderPractice();
  renderDue();
}
/* The review schedule (srs.js): how many lines are due, and what the rest of the schedule looks like */
function renderDue() {
  if (!globalThis.KnightlySRS) return;
  const st = KnightlySRS.stats();
  const card = document.getElementById("srs-card"), box = document.getElementById("due-box");
  card.hidden = !st.total;
  box.hidden = !st.due;
  if (st.due) document.getElementById("due-text").textContent = st.due === 1 ? "1 opening line is due for review today." : st.due + " opening lines are due for review today.";
  if (!st.total) return;
  document.getElementById("srs-text").textContent = st.due
    ? st.due + (st.due === 1 ? " line is" : " lines are") + " due now. A short review keeps them from fading."
    : "Nothing is due right now. Your next review is " + KnightlySRS.when(st.next) + ".";
  document.getElementById("srs-levels").textContent = st.total + " lines tracked: " + st.fresh + " new, " + st.learning + " learning, " + st.solid + " solid, " + st.mastered + " mastered.";
  const btn = document.getElementById("srs-start");
  btn.classList.toggle("disabled", !st.due);
  btn.setAttribute("aria-disabled", st.due ? "false" : "true");
  btn.href = st.due ? "drill.html?due=1&n=" + Math.min(30, Math.max(5, st.due)) : "#practice";
}
window.addEventListener("pageshow", renderDue);
document.querySelectorAll("[data-len]").forEach(b => b.addEventListener("click", () => {
  drillLen = +b.dataset.len;
  try { localStorage.setItem(PR_LEN_KEY, String(drillLen)); } catch (e) { /* ignore */ }
  renderPractice();
}));
document.getElementById("mix-start").addEventListener("click", e => { if (!practiceRows.some(inMix)) e.preventDefault(); });
document.getElementById("mix-all").addEventListener("click", () => {
  mixSel = practiceRows.map(r => r.id);
  try { localStorage.setItem(MIX_SEL_KEY, JSON.stringify(mixSel)); } catch (e) { /* ignore */ }
  renderMix();
});
document.getElementById("mix-none").addEventListener("click", () => {
  mixSel = [];
  try { localStorage.setItem(MIX_SEL_KEY, JSON.stringify(mixSel)); } catch (e) { /* ignore */ }
  renderMix();
});
document.getElementById("pr-surprise").addEventListener("click", () => {
  const done = practiceRows.filter(r => r.complete), pool = done.length ? done : practiceRows;
  if (pool.length) location.href = drillHref(pool[Math.floor(Math.random() * pool.length)].id);
});
initPractice();

/* ---------- Tabs: show one view at a time, driven by the URL hash ---------- */
const VIEWS = ["home", "courses", "practice", "puzzles", "progress"];
const ALIASES = { top: "home", features: "home", leaderboard: "progress" };
function currentView() {
  const h = (location.hash || "").replace("#", "");
  const name = ALIASES[h] || h;
  return VIEWS.includes(name) ? name : "home";
}
function showView() {
  const name = currentView();
  document.querySelectorAll("[data-view]").forEach(el => { el.hidden = el.dataset.view !== name; });
  document.querySelectorAll("[data-tab]").forEach(a => {
    if (a.dataset.tab === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showView);
showView();


/* ---------- Back up and restore progress (everything this site saved, as one file) ---------- */
(function () {
  const msg = document.getElementById("backup-msg");
  const say = t => { msg.textContent = t; };
  document.getElementById("backup-export").addEventListener("click", () => {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith("knightly-")) data[k] = localStorage.getItem(k);
      }
    } catch (e) { say("This browser would not let me read your saved progress."); return; }
    const n = Object.keys(data).length;
    if (!n) { say("Nothing to back up yet. Finish a puzzle or lesson first."); return; }
    const blob = new Blob([JSON.stringify({ app: "knightly-academy", saved: new Date().toISOString(), data: data }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "knightly-academy-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    say("Backup downloaded (" + n + " saved items).");
  });
  document.getElementById("backup-import").addEventListener("change", e => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      let obj;
      try { obj = JSON.parse(rd.result); } catch (err) { say("That file is not a Knightly Academy backup."); return; }
      const d = obj && obj.app === "knightly-academy" && obj.data;
      const keys = d && typeof d === "object" ? Object.keys(d).filter(k => k.startsWith("knightly-") && typeof d[k] === "string") : [];
      if (!keys.length) { say("That file is not a Knightly Academy backup."); return; }
      if (!window.confirm("Replace the progress saved in this browser with the backup (" + keys.length + " items)?")) { say("Nothing was changed."); return; }
      try { keys.forEach(k => localStorage.setItem(k, d[k])); } catch (err) { say("This browser would not let me save the backup."); return; }
      say("Backup loaded. Reloading\u2026");
      setTimeout(() => location.reload(), 600);
    };
    rd.onerror = () => say("I could not read that file.");
    rd.readAsText(file);
  });
})();
