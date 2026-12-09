"use strict";
/* Skill course player (checkmates, endgames). Data comes from skill-<id>.js, made by tools/build-skill.js.
   A course has chapters; a chapter has an idea and puzzles. A puzzle is a position and a line of moves:
   the student plays every other move and the computer answers. On the last move any move the tablebase
   rates as just as good is accepted. */
(function () {
  const $ = id => document.getElementById(id);
  const ID = (new URLSearchParams(location.search).get("c") || "").replace(/[^a-z0-9-]/g, "");
  /* ---------- puzzles you got wrong, kept in localStorage so they can be replayed (skill.html?c=review) ---------- */
  const MISSED_KEY = "knightly-missed", REVIEW = ID === "review";
  function readMissed() { try { const m = JSON.parse(localStorage.getItem(MISSED_KEY)); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; } }
  function writeMissed(m) { try { localStorage.setItem(MISSED_KEY, JSON.stringify(m)); } catch (e) { /* ignore */ } }
  function buildReview() {
    const missed = readMissed(), puzzles = [];
    Object.keys(missed).sort((a, b) => (missed[b].t || 0) - (missed[a].t || 0)).forEach(key => {
      const m = missed[key], course = (globalThis.SKILL_DATA || {})[m.c];
      if (!course) return;
      course.chapters.forEach(ch => ch.puzzles.forEach(p => {
        if (p.id === m.p) puzzles.push(Object.assign({}, p, { id: m.c + "|" + p.id, _c: m.c, _p: p.id }));
      }));
    });
    return { title: "Review your mistakes", level: "Review", blurb: "Puzzles you got wrong, newest first. Solve one and it leaves this list.",
             intro: "Every puzzle here is one you missed at least once. Take your time and think it through.",
             chapters: puzzles.length ? [{ title: "Puzzles you missed", intro: "Solve each one to clear it from your list.", puzzles: puzzles }] : [] };
  }
  globalThis.SKILL_DATA = globalThis.SKILL_DATA || {};
  if (REVIEW) globalThis.SKILL_DATA.review = buildReview();
  const DATA = globalThis.SKILL_DATA[ID];
  const year = $("year"); if (year) year.textContent = new Date().getFullYear();
  if (!DATA || !DATA.chapters.length) {
    $("course-title").textContent = REVIEW ? "Nothing to review" : "Course not found";
    $("course-blurb").textContent = REVIEW ? "You have no missed puzzles right now. Puzzles you get wrong in a skill course show up here." : "Go back to the courses page and pick a course.";
    $("btn-continue").hidden = true;
    return;
  }

  /* ---------- saved progress ---------- */
  const KEY = "knightly-skill-" + ID, XP_KEY = "knightly-xp";
  function load(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (e) { return fallback; } }
  function save(key, v) { if (key === KEY && REVIEW) return; try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  let saved = REVIEW ? { done: [] } : load(KEY, { done: [] });
  if (!saved || !Array.isArray(saved.done)) saved = { done: [] };
  let xp = load(XP_KEY, 0); if (typeof xp !== "number") xp = 0;
  const isDone = p => saved.done.includes(p.id);
  const allPuzzles = DATA.chapters.reduce((a, ch) => a.concat(ch.puzzles), []);
  const KP = globalThis.KnightlyProgress;

  function showXp() { $("xp-count").textContent = xp; }
  function showStreak() { if (KP && KP.streakInfo) $("streak-count").textContent = KP.streakInfo().current; }

  /* ---------- home ---------- */
  function renderHome() {
    document.title = DATA.title + " - Knightly Academy";
    $("crumb").textContent = DATA.title;
    $("course-title").textContent = DATA.title;
    $("course-blurb").textContent = DATA.blurb;
    $("course-intro").textContent = DATA.intro || "";
    $("course-level").textContent = DATA.level || "Skills";
    $("course-art").textContent = (DATA.chapters[0] && DATA.chapters[0].puzzles[0] && /mate/.test(DATA.chapters[0].puzzles[0].goal)) ? "#" : "♚";
    $("course-stats").textContent = DATA.chapters.length + " chapters · " + allPuzzles.length + " puzzles";
    const n = allPuzzles.filter(isDone).length;
    $("course-progress-bar").style.width = (n / allPuzzles.length * 100) + "%";
    $("course-progress").setAttribute("aria-valuenow", String(n / allPuzzles.length));
    $("progress-pct").textContent = Math.round(n / allPuzzles.length * 100) + "%";
    $("progress-text").textContent = n + " of " + allPuzzles.length + " puzzles solved";
    $("btn-continue").textContent = n === 0 ? "Start" : n === allPuzzles.length ? "Play again" : "Continue";
    const list = $("chapter-cards");
    list.textContent = "";
    DATA.chapters.forEach((ch, ci) => {
      const nDone = ch.puzzles.filter(isDone).length, full = nDone === ch.puzzles.length;
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-card" + (full ? " done" : "") + (nDone && !full ? " started" : "");
      const num = document.createElement("span"); num.className = "cc-num"; num.textContent = full ? "✓" : String(ci + 1);
      const body = document.createElement("span"); body.className = "cc-body";
      const eb = document.createElement("span"); eb.className = "cc-eyebrow"; eb.textContent = "Chapter " + (ci + 1);
      const t = document.createElement("span"); t.className = "cc-title"; t.textContent = ch.title;
      const s = document.createElement("span"); s.className = "cc-summary"; s.textContent = ch.intro;
      body.append(eb, t, s);
      const side = document.createElement("span"); side.className = "cc-side";
      const meta = document.createElement("span"); meta.className = "cc-meta"; meta.textContent = nDone + "/" + ch.puzzles.length;
      const bar = document.createElement("span"); bar.className = "cc-bar";
      const fill = document.createElement("i"); fill.style.width = (nDone / ch.puzzles.length * 100) + "%"; bar.append(fill);
      side.append(meta, bar);
      btn.append(num, body, side);
      btn.addEventListener("click", () => openChapter(ci));
      li.append(btn);
      list.append(li);
    });
    showXp(); showStreak();
  }
  function showView(v) {
    $("view-home").hidden = v !== "home";
    $("view-solve").hidden = v !== "solve";
    if (window.scrollTo) window.scrollTo(0, 0);
  }

  /* ---------- solving ---------- */
  let ci = 0, pi = 0, ply = 0, solved = false, hintLevel = 0, usedHint = false, busy = false, board = null, flipped = null;
  const chapter = () => DATA.chapters[ci], puzzle = () => chapter().puzzles[pi];

  function ensureBoard(black) {
    if (board && flipped === black) return;
    flipped = black;
    /* a fresh element, so the old board's pointer handlers do not linger */
    const old = $("board"), el = old.cloneNode(false);
    old.replaceWith(el);
    board = new ChessBoard(el, { interactive: true, flipTurn: true, flipped: black, onMove: tryMove });
    if (globalThis.KnightlyHistory) KnightlyHistory.attach(board);
  }
  function openChapter(i, at) {
    ci = i;
    const ch = chapter();
    $("chapter-eyebrow").textContent = "Chapter " + (i + 1) + " of " + DATA.chapters.length;
    $("chapter-title").textContent = ch.title;
    $("chapter-text").textContent = ch.intro;
    const first = ch.puzzles.findIndex(p => !isDone(p));
    showView("solve");
    loadPuzzle(at != null ? at : (first === -1 ? 0 : first));
  }
  function updateChapterBar() {
    const ch = chapter(), n = ch.puzzles.filter(isDone).length;
    $("chapter-progress-bar").style.width = (n / ch.puzzles.length * 100) + "%";
    $("chapter-progress").setAttribute("aria-valuenow", String(n / ch.puzzles.length));
  }
  function loadPuzzle(i) {
    pi = i; ply = 0; solved = false; hintLevel = 0; usedHint = false; busy = false;
    const p = puzzle();
    const black = p.fen.split(" ")[1] === "b";
    ensureBoard(black);
    board.setPosition(p.fen);
    board.setInteractive(true);
    $("puzzle-tag").textContent = p.practice ? "Practice" : "Lesson";
    $("step-title").textContent = p.title;
    $("step-text").textContent = p.text;
    $("step-status").textContent = (black ? "Black" : "White") + " to move.";
    $("step-why").hidden = true;
    $("btn-next").disabled = !isDone(p);
    $("btn-next").textContent = pi === chapter().puzzles.length - 1 ? "Finish chapter" : "Next";
    $("step-count").textContent = "Puzzle " + (i + 1) + " of " + chapter().puzzles.length;
    $("solve-body").hidden = false;
    $("chapter-done").hidden = true;
    $("chapter-intro").hidden = false;
    updateChapterBar();
  }
  const lastStudentPly = p => p.steps.length - 1 - ((p.steps.length - 1) % 2);

  /* Called by the board for each move the student makes. Return false to refuse it. */
  function tryMove(from, to, promo) {
    if (solved || busy) return false;
    const p = puzzle(), step = p.steps[ply];
    if (!step) return false;
    const uci = from + to + (promo || "");
    const final = ply === lastStudentPly(p);
    const okFinal = final && step.accept && (step.accept.includes(uci) || (!promo && step.accept.includes(uci + "q")));
    if (uci === step.uci || (promo == null && step.uci === uci + "q") || okFinal) {
      board.clearMarks();
      hintLevel = 0;
      if (final) { finish(to); return true; }
      busy = true;
      board.setInteractive(false);
      $("step-status").textContent = "Good. Now watch the reply.";
      const reply = p.steps[ply + 1];
      setTimeout(() => {
        board.move(reply.uci.slice(0, 2), reply.uci.slice(2, 4), reply.uci[4] || undefined);
        ply += 2; busy = false;
        board.setInteractive(true);
        $("step-status").textContent = (p.fen.split(" ")[1] === "b" ? "White" : "Black") + " played " + reply.san.replace(/[+#]/g, "") + ". Your move.";
      }, 550);
      return true;
    }
    if (step.accept && step.accept.includes(uci)) {
      $("step-status").textContent = "That also works, but this lesson is about another move. Try again or press Hint.";
    } else {
      $("step-status").textContent = "Not quite. Try again or press Hint.";
      const m = readMissed(), key = (p._c || ID) + "|" + (p._p || p.id);
      if (!m[key]) m[key] = { c: p._c || ID, p: p._p || p.id };
      m[key].t = Date.now();
      writeMissed(m);
    }
    return false;
  }
  function finish(to) {
    const p = puzzle();
    solved = true;
    board.mark("good", to);
    board.setInteractive(false);
    $("step-status").textContent = p.goal === "mate" ? "Checkmate! Well done." : "Correct!";
    $("step-why").textContent = "Why it works: " + p.why;
    $("step-why").hidden = false;
    $("btn-next").disabled = false;
    const missed = readMissed(), mkey = (p._c || ID) + "|" + (p._p || p.id);
    if (missed[mkey]) { delete missed[mkey]; writeMissed(missed); }
    if (!isDone(p)) {
      saved.done.push(p.id);
      save(KEY, saved);
      if (!REVIEW) { xp += usedHint ? 5 : 10; save(XP_KEY, xp); showXp(); }
    }
    updateChapterBar();
    $("btn-next").focus();
  }
  function hint() {
    if (solved || busy) return;
    const p = puzzle(), step = p.steps[ply];
    usedHint = true;
    hintLevel = Math.min(hintLevel + 1, 3);
    const words = ply === 0 ? p.hints : ["Look for the move that finishes the job.", "Move the highlighted piece.", "Play " + step.san.replace(/[+#]/g, "") + "."];
    $("step-status").textContent = "Hint: " + words[Math.min(hintLevel, words.length) - 1];
    board.clearMarks();
    if (hintLevel === 2) board.mark("hint", step.uci.slice(0, 2));
    else if (hintLevel >= 3) board.mark("hint", step.uci.slice(2, 4));
  }
  function next() {
    if (pi < chapter().puzzles.length - 1) { loadPuzzle(pi + 1); return; }
    /* chapter finished */
    $("solve-body").hidden = true;
    $("chapter-intro").hidden = true;
    $("chapter-done").hidden = false;
    const ch = chapter(), n = ch.puzzles.filter(isDone).length;
    $("done-text").textContent = "You solved " + n + " of " + ch.puzzles.length + " puzzles in “" + ch.title + "”. You now have " + xp + " XP.";
    $("btn-next-chapter").hidden = ci === DATA.chapters.length - 1;
    $("step-count").textContent = "Complete";
    if (KP && KP.recordPractice) {
      const info = KP.recordPractice();
      showStreak();
      if (info && info.newBadges && KP.announceBadges) KP.announceBadges(info.newBadges);
    }
  }

  $("btn-hint").addEventListener("click", hint);
  $("btn-reset").addEventListener("click", () => loadPuzzle(pi));
  $("btn-next").addEventListener("click", next);
  $("btn-home").addEventListener("click", () => { renderHome(); showView("home"); });
  $("btn-again").addEventListener("click", () => openChapter(ci, 0));
  $("btn-next-chapter").addEventListener("click", () => openChapter(ci + 1));
  $("btn-continue").addEventListener("click", () => {
    const i = DATA.chapters.findIndex(ch => ch.puzzles.some(p => !isDone(p)));
    openChapter(i === -1 ? 0 : i, i === -1 ? 0 : undefined);
  });

  renderHome();
  showView("home");
})();
