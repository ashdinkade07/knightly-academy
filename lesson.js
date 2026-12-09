"use strict";

/* ---------- Lesson content (original) ---------- */
const STEPS = [
  {
    title: "Hanging pieces",
    text: "A piece is hanging when nothing protects it. Before anything fancy, always check what your opponent has left undefended. Take the free queen.",
    fen: "6k1/5ppp/8/3q4/8/8/5PPP/3R2K1 w",
    from: "d1", to: "d5",
    hints: ["Look for a Black piece that nothing defends.", "Your rook has a clear line up the d-file.", "Capture the queen on d5."],
    why: "The queen on d5 had no protection, so Rxd5 wins it for nothing. Always ask: what is undefended?"
  },
  {
    title: "The knight fork",
    text: "A fork is one piece attacking two targets at once. Knights are great at it, because few pieces can hit them back. Find the check that also attacks the rook.",
    fen: "r3k3/5ppp/8/3N4/8/8/5PPP/6K1 w",
    from: "d5", to: "c7",
    hints: ["Which square attacks both the king on e8 and the rook on a8?", "Move the knight on d5.", "Play the knight to c7."],
    why: "Nc7+ checks the king and attacks the rook on a8 at the same time. Black must save the king, then the knight takes the rook."
  },
  {
    title: "The queen fork",
    text: "Queens fork too, usually with check. A check forces your opponent's reply, so the second target is left alone.",
    fen: "r5k1/6pp/5p2/8/8/8/6PP/3Q2K1 w",
    from: "d1", to: "d5",
    hints: ["Find a square that checks the king and also hits the rook.", "Use the queen on d1, along the file.", "Play the queen to d5."],
    why: "Qd5+ gives check along the diagonal and also attacks the rook on a8. After the king moves, the queen takes the rook."
  },
  {
    title: "The pin",
    text: "A pin attacks a piece that can't move without exposing something more valuable behind it. Pin the knight to the queen.",
    fen: "3q2k1/5ppp/5n2/8/8/8/5PPP/2B3K1 w",
    from: "c1", to: "g5",
    hints: ["Which diagonal points at the knight on f6?", "Your bishop is on c1.", "Play the bishop to g5."],
    why: "Bg5 pins the knight on f6 to the queen on d8. If the knight moves, Bxd8 wins the queen. The knight is stuck and under pressure."
  },
  {
    title: "The skewer",
    text: "A skewer is a pin in reverse: you attack the valuable piece first, and when it moves away you win what was behind it. Skewer the king and the rook.",
    fen: "r3k3/5pp1/8/8/8/8/8/6KR w",
    from: "h1", to: "h8",
    hints: ["Give a check along the back rank.", "Use the rook on h1 and go up the h-file.", "Play the rook to h8."],
    why: "Rh8+ forces the king to leave the eighth rank, and then the rook on a8 is attacked and undefended. Rxa8 wins it."
  }
];

const $ = id => document.getElementById(id);
const els = {
  board: $("board"), stepTitle: $("step-title"), stepText: $("step-text"), status: $("step-status"), why: $("step-why"),
  hint: $("btn-hint"), reset: $("btn-reset"), next: $("btn-next"), count: $("step-count"), bar: $("progress-bar"),
  progress: $("progress"), xp: $("xp-count"), body: $("lesson-body"), done: $("lesson-done"), doneText: $("done-text"),
  restart: $("btn-restart")
};

/* ---------- Saved progress ---------- */
const XP_KEY = "knightly-xp", DONE_KEY = "knightly-tactics1-done";
function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } }
let xp = load(XP_KEY, 0);
if (typeof xp !== "number") xp = 0;
let doneSteps = load(DONE_KEY, []);
if (!Array.isArray(doneSteps)) doneSteps = [];
els.xp.textContent = xp;

/* ---------- Lesson flow ---------- */
let stepIdx = 0, solved = false, hintLevel = 0, usedHint = false;
let board = new ChessBoard(els.board, { interactive: true, onMove: tryMove });
if (globalThis.KnightlyHistory) KnightlyHistory.attach(board);
let boardFlipped = false;
/* Black to move: turn the board round so Black's pieces are at the bottom */
function ensureBoard(black) {
  if (boardFlipped === black) return;
  boardFlipped = black;
  const old = els.board, el = old.cloneNode(false);      // a fresh element, so the old board's handlers do not linger
  old.replaceWith(el);
  els.board = el;
  board = new ChessBoard(el, { interactive: true, flipped: black, onMove: tryMove });
  if (globalThis.KnightlyHistory) KnightlyHistory.attach(board);
}

function updateProgress() {
  const n = doneSteps.length;
  els.bar.style.width = (n / STEPS.length * 100) + "%";
  els.progress.setAttribute("aria-valuenow", String(n));
}

function loadStep(i) {
  stepIdx = i;
  const s = STEPS[i];
  solved = false; hintLevel = 0; usedHint = false;
  ensureBoard(s.fen.split(" ")[1] === "b");
  board.setPosition(s.fen);
  board.setInteractive(true);
  els.stepTitle.textContent = s.title;
  els.stepText.textContent = s.text;
  els.count.textContent = "Step " + (i + 1) + " of " + STEPS.length;
  els.status.textContent = (board.turn === "w" ? "White" : "Black") + " to move.";
  els.why.hidden = true;
  els.next.disabled = true;
  els.next.textContent = i === STEPS.length - 1 ? "Finish" : "Next";
  els.body.hidden = false;
  els.done.hidden = true;
  updateProgress();
}

/* Called by the board when the player drops or clicks a legal move. Return false to reject it. */
function tryMove(from, to) {
  if (solved) return false;
  const s = STEPS[stepIdx];
  if (from === s.from && to === s.to) {
    solved = true;
    board.clearMarks();
    board.mark("good", to);
    board.setInteractive(false);
    els.status.textContent = "Correct!";
    els.why.textContent = "Why it works: " + s.why;
    els.why.hidden = false;
    els.next.disabled = false;
    award(stepIdx);
    els.next.focus();
    return true;
  }
  els.status.textContent = "Not quite. Try again or press Hint.";
  return false;
}

function award(i) {
  if (doneSteps.includes(i)) return;
  doneSteps.push(i);
  xp += usedHint ? 5 : 10;
  els.xp.textContent = xp;
  save(XP_KEY, xp);
  save(DONE_KEY, doneSteps);
  updateProgress();
}

els.hint.addEventListener("click", () => {
  if (solved) return;
  const s = STEPS[stepIdx];
  usedHint = true;
  hintLevel = Math.min(hintLevel + 1, s.hints.length);
  els.status.textContent = "Hint: " + s.hints[hintLevel - 1];
  board.clearMarks();
  if (hintLevel === 2) board.mark("hint", s.from);
  else if (hintLevel >= 3) board.mark("hint", s.to);
});
els.reset.addEventListener("click", () => loadStep(stepIdx));
els.next.addEventListener("click", () => {
  if (stepIdx < STEPS.length - 1) { loadStep(stepIdx + 1); return; }
  els.body.hidden = true;
  els.done.hidden = false;
  els.doneText.textContent = "You finished all " + STEPS.length + " steps. You now have " + xp + " XP. Next up: Tactics Level 2.";
  $("step-count").textContent = "Complete";
});
els.restart.addEventListener("click", () => {
  doneSteps = [];
  save(DONE_KEY, doneSteps);
  loadStep(0);
});

/* Resume at the first unfinished step */
const firstOpen = STEPS.findIndex((_, i) => !doneSteps.includes(i));
loadStep(firstOpen === -1 ? 0 : firstOpen);
$("year").textContent = new Date().getFullYear();
