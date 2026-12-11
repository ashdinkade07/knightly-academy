"use strict";

/* Mixed drill: random lines from several courses in one session.
   drill.html?c=vienna,traps-black,london&n=10
   Each line is played from its own course's side, so the board turns round when the side changes.
   Rules match the chapter tests: no hints, three hearts, and every missed position comes back at the end. */
(function () {
  const $ = id => document.getElementById(id);
  const KP = globalThis.KnightlyProgress;
  const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  const HEARTS = 3, XP_PER_LINE = 2, MIN_XP = 10;
  const MIX_KEY = "knightly-mixed-drills";
  const params = new URLSearchParams(location.search);
  const dueAt = {};                                              // "course|line" -> due time (review mode)
  let IDS = (params.get("c") || "").split(",").map(s => s.trim()).filter(s => /^[a-z0-9-]+$/.test(s));
  if (params.get("due") === "1" && globalThis.KnightlySRS) {
    KnightlySRS.dueList().forEach(x => { dueAt[x.course + "|" + x.key] = x.due; });
    IDS = Array.from(new Set(KnightlySRS.dueList().map(x => x.course))).filter(s => /^[a-z0-9-]+$/.test(s));
  }
  const COUNT = Math.max(3, Math.min(30, parseInt(params.get("n"), 10) || 10));
  const SRS = globalThis.KnightlySRS;
  const DUE_MODE = params.get("due") === "1" && !!SRS;          // review the lines the schedule says are due


  const split = m => ({ from: m.slice(0, 2), to: m.slice(2, 4), promo: m[4] || null });
  const moveNo = i => Math.floor(i / 2) + 1;
  const hearts = n => "♥".repeat(Math.max(0, n)) + "♡".repeat(Math.max(0, HEARTS - n));
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function load(key, fb) { try { const v = localStorage.getItem(key); return v === null ? fb : JSON.parse(v); } catch (e) { return fb; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* ignore */ } }

  let xp = load("knightly-xp", 0);
  if (typeof xp !== "number") xp = 0;
  $("xp-count").textContent = xp;
  function showStreak(info) { $("streak-count").textContent = info.current; $("streak-chip").classList.toggle("lit", info.today); }
  showStreak(KP.streakInfo());
  $("year").textContent = new Date().getFullYear();

  /* ----- Board: rebuilt when the side to play changes ----- */
  let board = null, flipped = null;
  function ensureBoard(black) {
    if (board && flipped === black) return;
    const old = $("board");
    if (board && old.replaceWith) {
      const fresh = document.createElement("div");
      fresh.id = "board"; fresh.className = "board";
      fresh.setAttribute("role", "application");
      fresh.setAttribute("aria-label", "Drill board");
      old.replaceWith(fresh);
    }
    board = new ChessBoard($("board"), { interactive: false, flipTurn: true, flipped: black, onMove: tryMove });
    flipped = black;
  }

  /* ----- Coach panel helpers ----- */
  let primaryAction = null, backAction = null;
  function setText(main, sub, kind) {
    $("coach-text").textContent = main || "";
    const s = $("coach-sub");
    s.textContent = sub || "";
    s.className = "coach-sub" + (kind ? " " + kind : "");
  }
  function setButtons(o) {
    [["btn-back", o.back], ["btn-primary", o.primary]].forEach(([id, spec]) => {
      const b = $(id);
      b.hidden = !spec;
      if (spec) b.textContent = spec.label;
    });
    backAction = o.back ? o.back.run : null;
    primaryAction = o.primary ? o.primary.run : null;
  }
  function setMeta(parts) {
    const m = $("stage-meta");
    m.textContent = "";
    parts.forEach(p => {
      const s = document.createElement("span");
      s.className = "meta-item" + (p.cls ? " " + p.cls : "");
      s.textContent = p.text;
      if (p.label) s.setAttribute("aria-label", p.label);
      m.append(s);
    });
  }
  function showResult(title, text) { $("result").hidden = false; $("result-title").textContent = title; $("result-text").textContent = text; }
  function hideResult() { $("result").hidden = true; }
  $("btn-primary").addEventListener("click", () => { if (primaryAction) primaryAction(); });
  $("btn-back").addEventListener("click", () => { if (backAction) backAction(); });
  const toPractice = { label: "Back to practice", run: () => { location.href = "index.html#practice"; } };

  /* ----- Load the courses and build the pool ----- */
  let courses = [];   // { id, title, black, pool }
  async function init() {
    const loaded = await Promise.all(IDS.map(async id => {
      const D = await KP.loadCourseData(id);
      if (!D) return null;
      let pool = KP.drillPool(D, KP.readSaved(id));
      if (DUE_MODE) pool = pool.filter(v => dueAt[id + "|" + SRS.lineKey(v.line)] != null);
      return pool.length ? { id: id, title: D.title, black: D.side === "black", pool: pool } : null;
    }));
    courses = loaded.filter(Boolean);
    ensureBoard(false);
    board.setPosition(START_FEN);
    if (courses.length < 1 && DUE_MODE) {
      const st = SRS.stats();
      setText("Nothing is due for review right now.", st.next ? "Your next review is " + SRS.when(st.next) + "." : "Finish a Skill step in a course and its lines will join your schedule.", "info");
      setButtons({ primary: toPractice });
      return;
    }
    if (courses.length < 1) {
      setText("There is nothing to drill here yet.", "Pick courses on the Practice page. A course joins the mix once you have passed at least one Skill step in it.", "info");
      setButtons({ primary: toPractice });
      return;
    }
    intro();
  }

  function intro() {
    hideResult();
    $("line-info").hidden = true;
    $("moves-line").textContent = "";
    const total = courses.reduce((a, c) => a + c.pool.length, 0), n = Math.min(COUNT, total);
    $("stage-title").textContent = DUE_MODE ? "Review: lines due today" : courses.length > 1 ? "Mixed drill: " + courses.length + " courses" : "Drill: " + courses[0].title;
    setMeta([{ text: hearts(HEARTS), cls: "hearts", label: HEARTS + " hearts" }, { text: "Pool of " + total + " lines", cls: "meta-text" }]);
    const sides = new Set(courses.map(c => c.black));
    setText(DUE_MODE ? "You will review " + n + (n === 1 ? " line" : " lines") + " that " + (n === 1 ? "is" : "are") + " due, the most overdue first." : "You will play " + n + " random lines" + (courses.length > 1 ? ", mixed from these courses:" : "."),
      (sides.size > 1 ? "The board turns round to the side you play in each line. " : "") +
      "No hints and three hearts: each wrong move costs one. Any move you miss comes back at the end.", "");
    const ul = $("mix-list");
    ul.textContent = "";
    courses.forEach(c => {
      const li = document.createElement("li");
      const side = document.createElement("span"); side.className = "mix-side " + (c.black ? "black" : "white"); side.textContent = c.black ? "Black" : "White";
      const t = document.createElement("span"); t.className = "mix-course"; t.textContent = c.title;
      const k = document.createElement("span"); k.className = "mix-count"; k.textContent = c.pool.length + (c.pool.length === 1 ? " line" : " lines");
      li.append(side, t, k);
      ul.append(li);
    });
    ul.hidden = false;
    setButtons({ back: toPractice, primary: { label: "Start drill", run: startDrill } });
  }

  /* Take lines round-robin so every course gets a turn, in a fresh random order each round,
     and avoid two lines from the same course in a row where possible. */
  function pickLines() {
    if (DUE_MODE) {                                   // most overdue first
      const all = [];
      courses.forEach(c => c.pool.forEach(v => all.push({ course: c, v: v, due: dueAt[c.id + "|" + SRS.lineKey(v.line)] })));
      return all.sort((a, b) => a.due - b.due).slice(0, COUNT).map(x => ({ course: x.course, v: x.v }));
    }
    const queues = courses.map(c => ({ c: c, q: shuffle(c.pool) }));
    const picks = [];
    while (picks.length < COUNT && queues.some(x => x.q.length)) {
      let round = shuffle(queues.filter(x => x.q.length));
      const last = picks.length ? picks[picks.length - 1].course : null;
      if (round.length > 1 && round[0].c === last) round = round.slice(1).concat(round[0]);
      for (const x of round) {
        if (picks.length >= COUNT) break;
        picks.push({ course: x.c, v: x.q.pop() });
      }
    }
    return picks;
  }

  /* ----- The drill ----- */
  let drill = null, line = [], ply = 0, endPly = 0, black = false, token = 0, active = false;
  const mine = p => p % 2 === (black ? 1 : 0);

  function startDrill() {
    const picks = pickLines();
    drill = { hearts: HEARTS, queue: picks.map(p => ({ kind: "line", course: p.course, v: p.v })), qi: 0, wrongHere: 0 };
    $("mix-list").hidden = true;
    startQuestion();
  }

  function drillMeta() {
    const q = drill.queue[drill.qi];
    setMeta([
      { text: hearts(drill.hearts), cls: "hearts", label: drill.hearts + " hearts left" },
      { text: (q && q.kind === "spot" ? "Retry " : "Line ") + (drill.qi + 1) + " of " + drill.queue.length, cls: "meta-text" }
    ]);
  }

  function startQuestion() {
    token++;
    const q = drill.queue[drill.qi], v = q.v;
    black = q.course.black;
    ensureBoard(black);
    line = v.line; drill.wrongHere = 0; active = true;
    if (q.kind === "spot") { ply = q.ply; endPly = q.ply + 1; } else { ply = v.prelude; endPly = line.length; }
    board.setPosition(START_FEN);
    for (let k = 0; k < ply; k++) { const mv = split(line[k].m); board.move(mv.from, mv.to, mv.promo); }
    board.clearMarks();
    hideResult();
    $("line-info").hidden = false;
    $("line-side").textContent = "You play " + (black ? "Black" : "White");
    $("line-side").className = "mix-side " + (black ? "black" : "white");
    $("line-course").textContent = q.course.title;
    $("line-title").textContent = v.title || "";
    drillMeta();
    setText(q.kind === "spot" ? "You missed this one earlier. Play the right move." : "Play " + (black ? "Black" : "White") + "'s next move.", "", "");
    refreshMoves();
    setButtons({});
    promptNext();
  }

  function refreshMoves() {
    const parts = [];
    for (let k = 0; k < ply; k++) parts.push((k % 2 === 0 ? moveNo(k) + ". " : "") + line[k].san);
    $("moves-line").textContent = ply > 0 ? "Moves so far: " + parts.join(" ") : "";
  }

  function promptNext() {
    if (ply >= endPly) { finishQuestion(); return; }
    if (mine(ply)) { board.setInteractive(true); return; }
    board.setInteractive(false);
    const t = token;
    setTimeout(() => {
      if (t !== token) return;
      const mv = split(line[ply].m);
      board.move(mv.from, mv.to, mv.promo);
      ply++;
      refreshMoves();
      promptNext();
    }, 550);
  }

  function tryMove(from, to, promo) {
    if (!active || !drill || ply >= endPly || !mine(ply)) return false;
    const it = line[ply];
    if (from + to + (promo || "") === it.m) {
      ply++;
      board.clearMarks(); board.clearNotes();
      board.setInteractive(false);
      refreshMoves();
      setText("Correct.", "", "good");
      const t = token;
      setTimeout(() => { if (t === token) promptNext(); }, 400);
      return true;
    }
    return miss(it);
  }

  function miss(it) {
    const q = drill.queue[drill.qi], mv = split(it.m);
    if (q.kind === "spot") {
      board.mark("hint", mv.from); board.arrow(mv.from, mv.to);
      if (!q.again && drill.queue.filter(x => x.kind === "spot").length < 8) { q.again = true; drill.queue.push({ kind: "spot", course: q.course, v: q.v, ply: q.ply }); drillMeta(); }
      setText($("coach-text").textContent, "Not quite. The move was " + it.san + ". It will come back once more.", "bad");
      return false;
    }
    drill.hearts--; drill.wrongHere++;
    if (!q.missed) { q.missed = true; drill.queue.push({ kind: "spot", course: q.course, v: q.v, ply: ply }); }
    drillMeta();
    if (drill.hearts <= 0) { fail(); return false; }
    if (drill.wrongHere >= 2) {
      board.mark("hint", mv.from); board.arrow(mv.from, mv.to);
      setText($("coach-text").textContent, "Not quite. The move was " + it.san + ". You will see this position again.", "bad");
    } else {
      setText($("coach-text").textContent, "Not quite. You lose a heart. Try again.", "bad");
    }
    return false;
  }

  function gradeLine(q, ok) { if (SRS && q && q.kind === "line") SRS.grade(q.course.id, SRS.lineKey(q.v.line), ok); }
  function finishQuestion() {
    const t = token;
    board.setInteractive(false);
    gradeLine(drill.queue[drill.qi], !drill.queue[drill.qi].missed);
    drill.qi++;
    if (drill.qi >= drill.queue.length) { pass(); return; }
    const up = drill.queue[drill.qi];
    setText(up.kind === "spot" ? "Now the moves you missed." : "Line complete.",
      up.kind === "spot" ? "Each one comes back as a single position." :
        (up.course.black !== black ? "Next line: you play " + (up.course.black ? "Black" : "White") + "." : "Next line coming up."), "good");
    setTimeout(() => { if (t === token) startQuestion(); }, 1000);
  }

  function fail() {
    gradeLine(drill.queue[drill.qi], false);
    active = false; token++;
    board.setInteractive(false);
    setText("You are out of hearts.", "Go back over the courses that tripped you up, then try again. You will get new random lines.", "bad");
    showResult("Not passed", "Try again when you are ready.");
    setMeta([{ text: hearts(0), cls: "hearts", label: "no hearts left" }]);
    setButtons({ back: toPractice, primary: { label: "Try again", run: () => { hideResult(); startDrill(); } } });
  }

  function pass() {
    active = false; token++;
    board.setInteractive(false);
    const lines = drill.queue.filter(q => q.kind === "line").length;
    const gained = Math.max(MIN_XP, lines * XP_PER_LINE), stars = Math.max(1, drill.hearts);
    xp += gained;
    save("knightly-xp", xp);
    $("xp-count").textContent = xp;
    /* Record the drill: one mixed drill in total, and a fresh "last drilled" date on every course in it */
    const mix = load(MIX_KEY, { count: 0 });
    mix.count = (mix.count || 0) + 1; mix.last = Date.now();
    save(MIX_KEY, mix);
    const used = new Set(drill.queue.map(q => q.course.id));
    used.forEach(id => { const sv = KP.readSaved(id); if (sv) { sv.lastDrill = Date.now(); KP.writeSaved(id, sv); } });
    $("line-info").hidden = true;
    $("moves-line").textContent = "";
    setText("Drill finished.", "Hearts left: " + drill.hearts + " of " + HEARTS + ". " + lines + " lines from " + used.size + (used.size === 1 ? " course." : " courses."), "good");
    const before = KP.streakInfo(), streak = KP.recordPractice();
    showStreak(streak);
    showResult("★".repeat(stars) + "  +" + gained + " XP", "Drill again for a new random mix." +
      (before.today ? "" : " Streak: " + streak.current + (streak.current === 1 ? " day." : " days in a row!")) +
      streak.newBadges.map(b => " New badge: " + b.name + "!").join(""));
    KP.announceBadges(streak.newBadges);
    setMeta([{ text: "★".repeat(stars), cls: "stars" }]);
    setButtons({ back: toPractice, primary: { label: "Drill again", run: () => { hideResult(); startDrill(); } } });
  }

  /* Read-only view of the current position, used by the automated tests */
  globalThis.__drillState = () => ({ line: line, ply: ply, endPly: endPly, black: black, hearts: drill && drill.hearts,
    queue: drill && drill.queue.map(q => q.course.id + (q.kind === "spot" ? "*" : "")), qi: drill && drill.qi });

  init();
})();
