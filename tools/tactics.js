"use strict";
/* Course definitions for tools/build-tactics.js. Each chapter picks puzzles by theme and rating:
     theme: a theme (or a list that must ALL match), any: at least one of these, not: none of these,
     rating: [low, high], count, first: the piece the first move must be made with (Q R B N K P),
     title / intro: override the theme's words, maxPlies: longest solution, material: a test on the starting position.
   Themes are explained in tools/tactic-themes.js. */
const qvp = (fen, side) => {
  const own = side === "w", n = ch => fen.split(" ")[0].split("").filter(x => x === ch).length;
  const L = s => (own ? s.toUpperCase() : s), O = s => (own ? s : s.toUpperCase());
  const oppPieces = n(O("r")) + n(O("b")) + n(O("n"));
  const myOther = n(L("r")) + n(L("b")) + n(L("n"));
  return n(L("q")) >= 1 && n(O("q")) === 0 && oppPieces >= 2 && myOther <= 1;
};
const band = (theme, lo, hi, count, extra) => Object.assign({ theme, rating: [lo, hi], count }, extra || {});

module.exports = {
  "tactics-level-2": {
    id: "tactics-level-2", title: "Tactics Level 2", level: "Intermediate",
    blurb: "Discovered attacks, deflection, attraction and other combinations in two or three moves.",
    intro: "Level 1 taught you the basic patterns. Here the ideas are less direct: you uncover attacks, drag defenders away and play an in-between move before the expected reply. Every puzzle has one winning idea, and the explanation tells you which.",
    chapters: [
      band("discoveredAttack", 1000, 1600, 3), band("deflection", 1000, 1600, 3), band("attraction", 1000, 1600, 3),
      band("xRayAttack", 1000, 1700, 2), band("intermezzo", 1100, 1700, 3), band("doubleCheck", 1000, 1700, 2),
      band("capturingDefender", 1000, 1600, 3), band("interference", 1000, 1700, 2)
    ]
  },
  "tactics-level-3": {
    id: "tactics-level-3", title: "Tactics Level 3", level: "Advanced",
    blurb: "Clearance sacrifices, in-between moves, quiet moves and mating combinations.",
    intro: "These puzzles ask for more calculation. Expect sacrifices that only work at the end of the line, quiet moves with no check or capture, and mating nets three or four moves deep. Take your time and check every reply.",
    chapters: [
      band("clearance", 1500, 2100, 3), band("intermezzo", 1600, 2100, 3), band("quietMove", 1500, 2100, 3),
      band("mateIn3", 1500, 2100, 3), band("mateIn4", 1500, 2200, 2), band("zugzwang", 1500, 2200, 2),
      band("attraction", 1600, 2200, 3), band("xRayAttack", 1600, 2200, 2)
    ]
  },
  "tactics-masterclass": {
    id: "tactics-masterclass", title: "Tactics Masterclass", level: "Intermediate",
    blurb: "A long path from basic patterns to multi-move combinations, with four puzzles at every step.",
    intro: "Ten tactical themes, each with four puzzles that start easy and get harder. Work through a chapter in one sitting and the pattern will stay with you.",
    chapters: [
      band("fork", 700, 1800, 4), band("pin", 700, 1800, 4), band("skewer", 700, 1800, 4), band("discoveredAttack", 800, 1800, 4),
      band("deflection", 900, 1800, 4), band("trappedPiece", 800, 1800, 4), band("backRankMate", 700, 1700, 4),
      band("sacrifice", 1000, 1900, 4), band("quietMove", 1000, 1900, 4), band("mateIn2", 800, 1800, 4)
    ]
  },
  "calculation-training": {
    id: "calculation-training", title: "Calculation Training", level: "Advanced",
    blurb: "Longer forced lines: mates in three and four, and combinations that run many moves.",
    intro: "Calculation is a skill you can train. Before you move, write down every forcing move (checks, captures, threats), then follow each one to the end. These puzzles get longer as you go. Use the hints only when you are really stuck.",
    chapters: [
      band("mateIn3", 1500, 2000, 4), band("mateIn4", 1500, 2200, 3), band("long", 1600, 2200, 4), band("veryLong", 1600, 2300, 4),
      { theme: ["crushing", "long"], rating: [1700, 2300], count: 3, title: "Winning combinations", intro: "Long lines that end with decisive material or a winning position. Count the material at the end of each line to see what you gained.", show: "crushing" }
    ]
  },
  "attacking-the-king": {
    id: "attacking-the-king", title: "Attacking the King", level: "Advanced",
    blurb: "Sacrifices, open files and when an attack is really winning.",
    intro: "A king attack succeeds when you bring more attackers than they have defenders and open the lines in time. These puzzles show the typical sacrifices and the checks that make them work.",
    chapters: [
      band("kingsideAttack", 1400, 2000, 4), band("exposedKing", 1400, 2000, 3), band("attackingF2F7", 1300, 2000, 3),
      { theme: ["sacrifice", "kingsideAttack"], rating: [1400, 2100], count: 3, title: "Sacrifices that open the king", show: "sacrifice", intro: "A sacrifice near the king is justified only when the attack cannot be stopped. Follow each line to the end to see why it works." },
      band("doubleCheck", 1300, 2000, 2), band("smotheredMate", 1300, 2000, 2)
    ]
  },
  "how-to-attack": {
    id: "how-to-attack", title: "How to Attack", level: "Intermediate",
    blurb: "Build an attack, know when to sacrifice, and finish with checkmate.",
    intro: "An attack needs a target, pieces near it and open lines. These puzzles show the typical attacking ideas on both wings and against the weakest squares near the king.",
    chapters: [
      band("kingsideAttack", 900, 1400, 3), band("queensideAttack", 900, 1500, 3), band("exposedKing", 900, 1400, 3),
      band("attackingF2F7", 800, 1400, 3), band("mateIn2", 900, 1400, 3), band("sacrifice", 1000, 1500, 3)
    ]
  },
  "how-to-defend": {
    id: "how-to-defend", title: "How to Defend", level: "Intermediate",
    blurb: "Spot threats early and find the move that holds the position together.",
    intro: "Good defenders find out what the opponent is threatening before anything else. In each puzzle you are under pressure: find the move that solves the problem. Several of these positions are worse for you, and the task is to save the game.",
    chapters: [
      { theme: "defensiveMove", rating: [900, 1300], count: 4, title: "Defending: easier", intro: THEMES_DEF() },
      { theme: "defensiveMove", rating: [1300, 1700], count: 4, title: "Defending: harder", intro: "Tougher defensive puzzles. First list the opponent's threats, then look for a move that stops them and adds a threat of your own." },
      { theme: "equality", rating: [500, 1200], count: 4, title: "Saving the game: easier" },
      { theme: "equality", rating: [1200, 2200], count: 4, title: "Saving the game: harder" }
    ]
  },
  "dynamic-play": {
    id: "dynamic-play", title: "Dynamic Play and Initiative", level: "Advanced",
    blurb: "Use tempo, activity and piece play to keep control of the game.",
    intro: "The initiative means forcing the play: your threats come faster than theirs. These puzzles reward the move that keeps the opponent busy, whether it is a quiet move, an advanced pawn or an attraction.",
    chapters: [
      band("quietMove", 1600, 2200, 3), band("advancedPawn", 1600, 2200, 3), band("attraction", 1600, 2200, 3),
      band("interference", 1600, 2200, 3), band("discoveredAttack", 1600, 2200, 3)
    ]
  },
  "beginner-endgames": {
    id: "beginner-endgames", title: "Beginner Endgames", level: "Beginner",
    blurb: "Your first endgames: quick mates, winning loose pieces and pushing a pawn to promotion.",
    intro: "With fewer pieces on the board, every move matters more and the king becomes a fighting piece. These puzzles are easy endgame positions: find the mate, win the loose piece, or push the pawn.",
    chapters: [
      { theme: ["mateIn1", "endgame"], rating: [400, 1000], count: 3, show: "mateIn1" },
      { theme: ["mateIn2", "endgame"], rating: [500, 1200], count: 3, show: "mateIn2" },
      { theme: ["promotion", "endgame"], rating: [400, 1100], count: 3, show: "promotion" },
      { theme: ["advancedPawn", "endgame"], rating: [400, 1100], count: 3, show: "advancedPawn" },
      { theme: ["hangingPiece", "endgame"], rating: [400, 1100], count: 3, show: "hangingPiece" }
    ]
  },
  "endgame-technique": {
    id: "endgame-technique", title: "Endgame Technique", level: "Advanced",
    blurb: "Convert small edges into wins and hold difficult draws.",
    intro: "Endgames are won by technique: use your king, push the right pawn, and use zugzwang. These puzzles are positions where you are slightly better, or slightly worse and fighting for the draw.",
    chapters: [
      { theme: ["advantage", "endgame"], rating: [1200, 1800], count: 4, title: "Converting an edge", show: "advantage" },
      { theme: ["advancedPawn", "endgame"], rating: [1200, 1900], count: 3, show: "advancedPawn" },
      { theme: ["promotion", "endgame"], rating: [1200, 1900], count: 3, show: "promotion" },
      { theme: ["zugzwang", "endgame"], rating: [1200, 2000], count: 3, show: "zugzwang" },
      { theme: ["defensiveMove", "endgame"], rating: [1100, 2000], count: 3, title: "Holding the position", show: "defensiveMove" }
    ]
  },
  "endgame-masterclass": {
    id: "endgame-masterclass", title: "Endgame Masterclass", level: "Advanced",
    blurb: "Pawn, rook, queen, bishop and knight endgames from real games.",
    intro: "One chapter for each type of endgame, four puzzles each, from real games. Every type has its own habits: rooks go behind passed pawns, knights need outposts, queens give perpetual check. The explanations name the idea.",
    chapters: [
      band("pawnEndgame", 1400, 2100, 4), band("rookEndgame", 1400, 2100, 4), band("queenEndgame", 1400, 2100, 4),
      band("bishopEndgame", 1400, 2100, 4), band("knightEndgame", 1400, 2100, 4), band("queenRookEndgame", 1400, 2100, 4),
      { theme: ["zugzwang", "endgame"], rating: [1400, 2200], count: 4, show: "zugzwang" }
    ]
  },
  "pawn-endgame-masterclass": {
    id: "pawn-endgame-masterclass", title: "Pawn Endgame Masterclass", level: "Advanced",
    blurb: "Pawn endgame puzzles from real games: breakthroughs, zugzwang and promotion races.",
    intro: "In a pawn endgame one tempo decides the game. Count moves exactly, use the opposition, and look for breakthroughs that create a passed pawn. These positions come from real games.",
    chapters: [
      { theme: "pawnEndgame", rating: [900, 1400], count: 4, title: "Pawn endgames: easier" },
      { theme: "pawnEndgame", rating: [1400, 1900], count: 4, title: "Pawn endgames: harder" },
      { theme: ["pawnEndgame", "promotion"], rating: [1000, 2000], count: 3, title: "Racing to promote", show: "promotion" },
      { theme: ["pawnEndgame", "zugzwang"], rating: [1000, 2200], count: 3, title: "Zugzwang in pawn endings", show: "zugzwang" },
      { theme: ["pawnEndgame", "advancedPawn"], rating: [1000, 2000], count: 2, title: "Passed pawns", show: "advancedPawn" }
    ]
  },
  "queen-vs-pieces": {
    id: "queen-vs-pieces", title: "Queen vs Pieces", level: "Advanced",
    blurb: "Positions where a queen faces several pieces: when she wins and when she is outnumbered.",
    intro: "A queen is strong, but several rooks and minor pieces can trap her, fork her or build a mating net. In these positions you have the queen against the opponent's pieces. Look for forks and checks, and keep your king safe.",
    chapters: [
      { any: ["advantage", "crushing", "middlegame", "endgame", "defensiveMove"], rating: [800, 1600], count: 5, material: qvp, title: "Queen against pieces: easier", show: "crushing", intro: "Positions where you have the queen against several pieces, with a clear idea to find." },
      { any: ["advantage", "crushing", "middlegame", "endgame", "defensiveMove"], rating: [1600, 3000], count: 5, material: qvp, title: "Queen against pieces: harder", show: "crushing", intro: "Harder positions with the queen against several pieces. Watch for forks and for your own king." }
    ]
  },
  "how-the-pieces-move": {
    id: "how-the-pieces-move", title: "How the Pieces Move", level: "Beginner",
    blurb: "Put each piece to work: use the knight's jump, the bishop's diagonals, the rook's lines and the queen's reach.",
    intro: "You know the moves. Now use them: in every puzzle there is a loose piece to win, a pawn to promote or a special capture to find. Start with the knight and work through all the pieces.",
    chapters: [
      { theme: "hangingPiece", first: "N", rating: [400, 1000], count: 2, title: "The knight", intro: "A knight jumps in an L-shape and can leap over other pieces. Find the knight move that wins a loose piece." },
      { theme: "hangingPiece", first: "B", rating: [400, 1000], count: 2, title: "The bishop", intro: "A bishop moves along diagonals of one colour. Find the bishop move that wins a loose piece." },
      { theme: "hangingPiece", first: "R", rating: [400, 1000], count: 2, title: "The rook", intro: "A rook moves along ranks and files. Find the rook move that wins a loose piece." },
      { theme: "hangingPiece", first: "Q", rating: [400, 1000], count: 2, title: "The queen", intro: "The queen moves like a rook and a bishop together. Find the queen move that wins a loose piece." },
      { theme: "promotion", first: "P", rating: [400, 1200], count: 2, title: "Pawn promotion", intro: "A pawn that reaches the last rank becomes a queen, rook, bishop or knight. Push the pawn the right way." },
      { theme: "enPassant", rating: [1000, 1700], count: 2, title: "En passant", intro: "The special pawn capture. It is only possible on the move right after a pawn has advanced two squares." }
    ]
  },
  "how-to-use-your-pieces": {
    id: "how-to-use-your-pieces", title: "How to Use Your Pieces", level: "Beginner",
    blurb: "See what each piece does best, with a tactic for the knight, bishop, rook, queen, king and pawn.",
    intro: "Each piece has a job it does better than the others. In these puzzles the winning move is always made by the piece named in the chapter title.",
    chapters: [
      { theme: "fork", first: "N", rating: [600, 1300], count: 3, title: "The knight: forks", show: "fork", intro: "Knights are the best forkers because nothing can block their jump. Find the knight move that attacks two things." },
      { any: ["pin", "skewer"], first: "B", rating: [600, 1400], count: 3, title: "The bishop: pins and skewers", show: "pin", intro: "A bishop attacks along a diagonal from far away. Use it to pin or skewer pieces that stand on one." },
      { any: ["backRankMate", "skewer", "discoveredAttack"], first: "R", rating: [600, 1400], count: 3, title: "The rook: open lines", show: "backRankMate", intro: "Rooks like open files and the back rank. Find the rook move that wins." },
      { theme: "fork", first: "Q", rating: [600, 1400], count: 2, title: "The queen: double attacks", show: "fork", intro: "The queen attacks along lines and diagonals at once. Look for the square from which she hits two targets." },
      { theme: "endgame", first: "K", rating: [700, 1500], count: 2, title: "The king in the endgame", show: "endgame", intro: "In the endgame the king is a strong piece. Find the king move that decides the position." },
      { theme: "advancedPawn", first: "P", rating: [600, 1400], count: 2, title: "Pawns that run", show: "advancedPawn", intro: "Pawns are the soul of chess: a passed pawn that runs can win the game." }
    ]
  },
  "beginner-strategy": {
    id: "beginner-strategy", title: "Beginner Strategy", level: "Beginner",
    blurb: "Spot loose pieces, trapped pieces and advanced pawns: the easy targets in a game.",
    intro: "Strategy starts with seeing targets. Is a piece loose? Can a piece be trapped? Is a pawn about to promote? These puzzles train the habit of looking before you move.",
    chapters: [band("hangingPiece", 500, 900, 3), band("trappedPiece", 700, 1100, 3), band("capturingDefender", 700, 1100, 3), band("advancedPawn", 600, 1000, 3)]
  },
  "pawn-structures": {
    id: "pawn-structures", title: "Pawn Structures", level: "Intermediate",
    blurb: "Passed pawns, promotion tricks and pawn breakthroughs.",
    intro: "Pawns decide the long game. A passed pawn has no enemy pawn in front of it or on the neighbouring files, so it can run to the last rank. These puzzles are about creating, pushing and promoting passed pawns, and the special rules around promotion.",
    chapters: [band("advancedPawn", 900, 1500, 4), band("promotion", 900, 1500, 4), band("underPromotion", 1000, 2000, 2), band("enPassant", 1000, 1700, 2), band("pawnEndgame", 1000, 1600, 2)]
  },
  "positional-play": {
    id: "positional-play", title: "Positional Play", level: "Advanced",
    blurb: "Quiet moves, zugzwang and patient improvement.",
    intro: "Positional play is about the quiet moves: improving a piece, taking away squares and waiting for the opponent to run out of good moves. These puzzles have no flashy sacrifice: the key is a calm, precise move.",
    chapters: [band("quietMove", 1500, 2000, 4), band("zugzwang", 1500, 2200, 3), band("defensiveMove", 1500, 2000, 3), band("trappedPiece", 1400, 1900, 3),
      band("equality", 900, 1700, 2), { theme: ["advantage", "middlegame"], rating: [1500, 2000], count: 3, title: "Keeping the advantage", show: "advantage" }]
  },
  "middlegame-planning": {
    id: "middlegame-planning", title: "Middlegame Planning", level: "Intermediate",
    blurb: "Find targets in the middlegame: weak kings, loose pieces and the right side of the board.",
    intro: "A plan starts with a target. Look for an exposed king, a loose piece or an open line, then bring your pieces there. These middlegame puzzles each have a clear target.",
    chapters: [{ theme: ["middlegame", "advantage"], rating: [1000, 1500], count: 4, title: "Finding the target", show: "advantage" }, band("kingsideAttack", 1000, 1500, 3),
      band("queensideAttack", 1000, 1500, 3), band("exposedKing", 1000, 1500, 3), band("quietMove", 1000, 1500, 3), band("trappedPiece", 1000, 1500, 2),
      { theme: ["hangingPiece", "middlegame"], rating: [800, 1400], count: 2, show: "hangingPiece" }]
  },
  "how-to-make-a-plan": {
    id: "how-to-make-a-plan", title: "How to Make a Plan", level: "Intermediate",
    blurb: "Evaluate a position, find the weakness, and choose the move that follows from it.",
    intro: "Ask the same questions every time: what is weak in their position, what is weak in mine, and which move improves mine without helping theirs? These puzzles reward the move that follows from a good answer.",
    chapters: [{ theme: ["advantage", "middlegame"], rating: [1500, 2000], count: 4, title: "Evaluate and convert", show: "advantage" },
      { theme: ["advancedPawn", "middlegame"], rating: [1300, 1900], count: 3, show: "advancedPawn" },
      { theme: ["quietMove", "middlegame"], rating: [1300, 1900], count: 3, show: "quietMove" },
      band("queensideAttack", 1300, 1800, 3), band("kingsideAttack", 1300, 1800, 3),
      { theme: ["advantage", "endgame"], rating: [1300, 1900], count: 2, title: "Planning for the endgame", show: "advantage" }]
  },
  "time-management": {
    id: "time-management", title: "Time Management", level: "Advanced",
    blurb: "Practise finding tactics fast, with advice on spending your clock.",
    intro: "Good time management is mostly about not wasting time on easy moves so you have it for the hard ones. Spend seconds on obvious recaptures and short tactics, and minutes on the critical positions. These puzzles are short on purpose: try to solve each one in well under a minute.",
    chapters: [
      { theme: "oneMove", rating: [800, 1300], count: 3, title: "Seconds, not minutes", intro: "One accurate move wins. If you see it, play it: do not spend time on a move that is clearly best. If you do not see it in 20 seconds, press Hint and learn the pattern." },
      { theme: "short", rating: [1000, 1500], count: 3, maxPlies: 3, title: "Short tactics", intro: "Two- or three-move tactics. Save your clock for positions like this by recognising patterns fast." },
      { theme: "mateIn1", rating: [600, 1100], count: 2, title: "Never miss a mate", intro: "Always check for checkmate first. It costs seconds and saves the game." }
    ]
  },
  "analyzing-your-own-games": {
    id: "analyzing-your-own-games", title: "Analyzing Your Own Games", level: "Intermediate",
    blurb: "Learn from the mistakes real players make: punish them, and spot the pieces you leave loose.",
    intro: "When you review a game, find the moment the evaluation changed: usually a loose piece or an unsuspected tactic. The first chapter uses mistakes that club players actually make in these openings, found in Chess.com games and checked by Stockfish. The second is about loose pieces.",
    source: "Mistakes found in Chess.com games (ratings 1000-2200) and checked with Stockfish 19; loose-piece puzzles from the Lichess puzzle database (CC0).",
    chapters: [
      { source: "mistakes", count: 5, every: 3, title: "Punish a real mistake", intro: "Each position comes from an opening where many players go wrong. The opponent has just made a common mistake: find the move that punishes it. Notice which mistakes you would make too." },
      { theme: "hangingPiece", rating: [900, 1400], count: 3, title: "The loose piece you missed", intro: "In your own games, look for the pieces you left undefended. Here the opponent has one. Win it." }
    ]
  },
  "studying-master-games": {
    id: "studying-master-games", title: "Studying Master Games", level: "Advanced",
    blurb: "Tactics from real games between strong players.",
    intro: "Strong players still lose to tactics, and they win with them. These positions come from real games between titled players. Try to find the move before you read the explanation, then replay the idea.",
    chapters: [band("master", 1400, 1900, 4), band("masterVsMaster", 1600, 2200, 4), band("superGM", 1800, 2600, 4)]
  }
};
function THEMES_DEF() { return "You are under pressure: first find what the opponent threatens, then look for a move that stops it. Often the best defence is a counter-threat."; }
