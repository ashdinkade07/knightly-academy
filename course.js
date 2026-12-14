"use strict";

/* Course player. A course has chapters. Each chapter has studies (one per branch of the opening)
   and then a chapter test. Every study has two steps on the chapter map:
     Learn (book): read the idea and play the moves as they are explained.
     Skill (dumbbell): play every variation of the branch from memory.
   The chapter test (cap) draws random variations, no hints, three hearts. */
(function () {
  const $ = id => document.getElementById(id);
  const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  const XP_KEY = "knightly-xp";
  const LEARN_XP = 15, SKILL_XP = 25, SKILL_XP_ASSISTED = 15, QUIZ_XP = 30, DRILL_XP = 10, HEARTS = 3;

  const params = new URLSearchParams(location.search);
  const DATA = (globalThis.COURSE_DATA || {})[params.get("c") || "london"];
  if (!DATA || !DATA.chapters) {
    $("course-title").textContent = "Course not found";
    $("course-blurb").textContent = "Go back to the courses page and pick a course.";
    return;
  }

  /* Turn each lesson's branches into studies. Slides with no runs of their own
     (the trunk, or an intro) join the next branch that has runs. */
  DATA.chapters.forEach(ch => {
    if (ch.studies) return;
    ch.studies = [];
    ch.lessons.forEach(L => {
      const branches = [];
      L.runs.forEach(r => { if (branches.indexOf(r.branch) === -1) branches.push(r.branch); });
      const made = {};
      let loose = [];
      L.teach.forEach(sl => {
        if (branches.indexOf(sl.branch) === -1) { loose.push(sl); return; }
        if (!made[sl.branch]) {
          made[sl.branch] = { id: L.id + "_" + branches.indexOf(sl.branch), title: sl.branch, slides: [], runs: L.runs.filter(r => r.branch === sl.branch) };
          ch.studies.push(made[sl.branch]);
        }
        loose.forEach(x => made[sl.branch].slides.push(x));
        loose = [];
        made[sl.branch].slides.push(sl);
      });
      branches.forEach(b => {
        if (!made[b]) { made[b] = { id: L.id + "_" + branches.indexOf(b), title: b, slides: [], runs: L.runs.filter(r => r.branch === b) }; ch.studies.push(made[b]); }
        made[b].slides.forEach(sl => { if (!sl.line) sl.line = made[b].runs[0].line; });
      });
    });
  });

  /* Every variation starts from the opening position: Learn walks through the moves that used to be skipped
     at the start of each variation, and Practice and the quizzes make the player play the whole line from move 1. */
  DATA.chapters.forEach(ch => ch.studies.forEach(st => {
    if (st.slides.fromStart) return;
    st.slides.fromStart = true;
    const side = DATA.side === "black" ? 1 : 0, opp = side ? "White" : "Black", out = [];
    st.slides.forEach((sl, k) => {
      if (sl.line && (k === 0 || st.slides[k - 1].line !== sl.line)) {
        for (let i = side; i < sl.at; i += 2) {
          const it = sl.line[i], prev = i > 0 ? sl.line[i - 1] : null;
          if (!it) break;
          out.push({ at: i, text: (prev ? opp + " played " + prev.san + ". " + (prev.note || "") + " " : "") + (it.full || it.note || ""),
                     lit: [], arrows: [[it.m.slice(0, 2), it.m.slice(2, 4)]], line: sl.line, branch: sl.branch });
        }
      }
      out.push(sl);
    });
    st.slides.length = 0;
    out.forEach(x => st.slides.push(x));
    st.slides.fromStart = true;
  }));

  function load(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } }

  const KEY = "knightly-course3-" + DATA.id;
  let saved = load(KEY, null);
  if (!saved || !Array.isArray(saved.done)) saved = { done: [], stars: {} };
  if (!saved.stars) saved.stars = {};
  let xp = load(XP_KEY, 0);
  if (typeof xp !== "number") xp = 0;

  /* A flat list of everything you can open, in order */
  const ITEMS = [];
  DATA.chapters.forEach((ch, ci) => {
    ch.studies.forEach((st, si) => {
      ITEMS.push({ type: "learn", ci: ci, si: si, id: st.id + ":learn", chapter: ch, study: st });
      ITEMS.push({ type: "skill", ci: ci, si: si, id: st.id + ":skill", chapter: ch, study: st });
    });
    ITEMS.push({ type: "quiz", ci: ci, id: ch.quiz.id, chapter: ch, quiz: ch.quiz });
  });

  let curItem = null, phase = "learn", slideIdx = 0;
  let runIdx = 0, runMisses = new Set(), reviewQueue = [], reviewing = false, endPly = 0;
  let line = [], ply = 0, hintLevel = 0, usedAssist = false, finished = false, token = 0;
  let quiz = null;                 // { hearts, picks, qi, wrongHere, mistakes }
  let learnMove = null, learnTrying = false;
  let primaryAction = null, backAction = null;
  let shown = { line: null, n: 0 };

  /* Which side the student plays. White moves are at even plies, Black moves at odd plies. */
  let stageArt = "";
  const SIDE = DATA.side === "black" ? 1 : 0;
  const ME = SIDE ? "Black" : "White", OPP = SIDE ? "White" : "Black";
  const mine = p => p % 2 === SIDE;
  const board = new ChessBoard($("board"), { interactive: false, flipTurn: true, flipped: !!SIDE, onMove: tryMove });
  /* engine evaluation bar (eval.js, Lichess cloud evaluation) */
  { const nav = document.querySelector ? document.querySelector(".coach-nav") : null; if (nav && $("btn-eval")) nav.append($("btn-eval")); }
  if (globalThis.KnightlyEval && $("board-col")) KnightlyEval.attachBar(board, $("board-col"), $("btn-eval"));
  if (globalThis.KnightlyHistory) KnightlyHistory.attach(board, $("nav-prev"), $("nav-next"), $("nav-first"), $("nav-last"));

  const item = () => curItem;
  const moveNo = i => Math.floor(i / 2) + 1;
  const isDone = id => saved.done.includes(id);
  const split = m => ({ from: m.slice(0, 2), to: m.slice(2, 4), promo: m[4] || null });

  /* ----- Small helpers ----- */
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }

  /* Put the board at position n of line l.
     With animate on (Learn slides), a different line first rewinds to the last position
     both lines share, then plays the new moves one at a time. done() runs when it settles. */
  let boardTok = 0, animating = false;
  function showAt(l, n, done, animate) {
    const t = ++boardTok;
    let from, reset = false;
    if (shown.line === l && n >= shown.n) {
      from = shown.n;
    } else {
      let common = 0;
      if (shown.line) {
        const cap = Math.min(shown.n, n);
        while (common < cap && shown.line[common] && l[common] && shown.line[common].m === l[common].m) common++;
      }
      board.setPosition(START_FEN);
      for (let k = 0; k < common; k++) { const mv = split(l[k].m); board.move(mv.from, mv.to, mv.promo); }
      shown = { line: l, n: common };
      reset = true; from = common;
    }
    board.clearMarks();
    board.clearNotes();
    if (reset) pop($("board"));
    const finish = () => { animating = false; if ($("btn-primary").disabled && !$("btn-primary").hidden) $("btn-primary").disabled = false; if (done) done(); };
    const remaining = n - from;
    if (!animate || remaining <= 0 || remaining > 4) {
      for (let k = from; k < n; k++) { const mv = split(l[k].m); board.move(mv.from, mv.to, mv.promo); }
      shown.n = n;
      animating = false;
      if (done) done();
      return;
    }
    animating = true;
    let k = from;
    const step = () => {
      if (t !== boardTok) return;
      const mv = split(l[k].m);
      board.move(mv.from, mv.to, mv.promo);
      k++; shown.n = k;
      if (k >= n) setTimeout(() => { if (t === boardTok) finish(); }, 300);
      else setTimeout(step, 600);
    };
    setTimeout(step, reset ? 650 : 200);
  }

  function movesText(l, n) {
    const parts = [];
    for (let k = 0; k < n; k++) parts.push((k % 2 === 0 ? moveNo(k) + ". " : "") + l[k].san);
    return parts.join(" ");
  }

  /* Restart a short fade-in on an element */
  function pop(el) {
    if (!el.classList) return;
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  }

  function setText(main, sub, kind) {
    const t = $("coach-text"), s = $("coach-sub");
    if (t.textContent !== (main || "")) { t.textContent = main || ""; pop(t); }
    if (s.textContent !== (sub || "")) { s.textContent = sub || ""; if (sub) pop(s); }
    s.className = "coach-sub" + (kind ? " " + kind : "") + (s.classList && s.classList.contains("pop") ? " pop" : "");
  }

  /* The explanation of the student's last move stays on screen after the reply */
  let lastMine = null;
  function showLastNote(it) {
    const el = $("last-note");
    if (!el) return;
    if (!it || !it.note) { el.hidden = true; el.textContent = ""; return; }
    el.hidden = false;
    el.textContent = "";
    const b = document.createElement("strong"); b.textContent = "Your move " + it.san + ": ";
    el.append(b, document.createTextNode(it.note));
  }

  /* Ask the engine why a wrong move is wrong, and add the answer under the message */
  function explainWrong(uci, it) {
    if (!globalThis.KnightlyEval || !it) return;
    const t = token, p = ply, main = $("coach-text").textContent, sub = $("coach-sub").textContent;
    let w;
    try { w = KnightlyEval.explainMiss(board, it.m, uci); } catch (e) { return; }
    w.then(words => {
      if (!words || t !== token || p !== ply || $("coach-sub").textContent !== sub) return;
      setText(main, sub + " " + words, / too /.test(words) ? "info" : "bad");
    }).catch(() => {});
  }

  function setMode(label, title, kind) {
    const pill = $("mode-pill");
    pill.textContent = label;
    pill.className = "mode-pill " + kind;
    $("stage-title").textContent = title;
    const it = curItem;
    $("stage-chnum").textContent = it && it.ci != null ? "Chapter " + (it.ci + 1) : "";
    $("stage-course").textContent = DATA.title;
    $("stage-art").textContent = stageArt;
    if (!(label === "Learn" || label === "Skill")) setSteps(0, 0);
  }

  /* the row of segments under the banner: one per step, filled up to the current one */
  function setSteps(total, at) {
    const el = $("stage-steps");
    el.textContent = "";
    el.hidden = !total;
    if (!total) return;
    const n = Math.min(total, 24);
    for (let i = 0; i < n; i++) {
      const seg = document.createElement("i");
      const pos = Math.floor(i * total / n);
      seg.className = pos < at ? "seg-done" : pos === at || (i === n - 1 && at >= total - 1) ? "seg-now" : "";
      el.append(seg);
    }
  }

  /* Learn bar: one segment per variation (slides that share a line), the current one filling as you go */
  function setVariationSteps(slides, at) {
    const el = $("stage-steps");
    el.textContent = "";
    const lines = [];
    slides.forEach(sl => { if (lines.indexOf(sl.line) === -1) lines.push(sl.line); });
    el.hidden = !lines.length;
    const cur = lines.indexOf(slides[at].line);
    const inLine = slides.filter(sl => sl.line === slides[at].line);
    const pct = Math.round(100 * (inLine.indexOf(slides[at]) + 1) / inLine.length);
    lines.forEach((ln, i) => {
      const seg = document.createElement("i");
      seg.className = i < cur ? "seg-done" : i === cur ? "seg-now" : "";
      if (i === cur) seg.style.background = "linear-gradient(90deg, #6fe3ff " + pct + "%, #2b3444 " + pct + "%)";
      el.append(seg);
    });
  }

  /* Show or hide the action buttons */
  function setButtons(o) {
    const set = (id, spec) => {
      const b = $(id);
      b.hidden = !spec;
      if (spec) { b.textContent = spec.label; b.disabled = !!spec.disabled; }
    };
    set("btn-back", o.back); set("btn-hint", o.hint); set("btn-restart", o.restart); set("btn-primary", o.primary);
    backAction = o.back ? o.back.run : null;
    primaryAction = o.primary ? o.primary.run : null;
    $("btn-hint").disabled = !!(o.hint && o.hint.disabled);
  }

  function showResult(title, text) {
    $("result").hidden = false;
    $("result-title").textContent = title;
    $("result-text").textContent = text;
  }
  function hideResult() { $("result").hidden = true; }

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

  function dots(n, at) {
    const out = [];
    for (let i = 0; i < n; i++) out.push({ text: i < at ? "●" : (i === at ? "●" : "○"), cls: i === at ? "dot-now" : (i < at ? "dot-seen" : "dot-todo") });
    return out;
  }

  /* ----- Page furniture ----- */
  document.title = DATA.title + " - Knightly Academy";
  $("crumb").textContent = DATA.title;
  $("course-title").textContent = DATA.title;
  $("course-blurb").textContent = DATA.blurb;
  $("xp-count").textContent = xp;
  if (document.querySelector) {
    const art = document.querySelector(".cv-art span");
    if (art) {
      /* Courses without their own label show the opening's first moves for the player's side */
      let label = DATA.art;
      if (!label) {
        const l = DATA.chapters[0].lessons[0].runs[0].line;
        label = l.slice(0, 4).filter((x, i) => i % 2 === SIDE).map(x => x.san).slice(-1)[0] || "";
        const at = l.findIndex(x => x.san === label);
        label = (Math.floor(at / 2) + 1) + (SIDE ? "..." : ".") + label;
      }
      art.textContent = label; stageArt = label;
    }
  }
  $("course-side").textContent = ME + " opening";
  {
    const nStudies = DATA.chapters.reduce((a, c) => a + c.lessons.length, 0);
    $("course-stats").textContent = DATA.chapters.length + (DATA.chapters.length === 1 ? " chapter" : " chapters") + " · " + nStudies + (nStudies === 1 ? " study" : " studies");
  }
  if ((DATA.sources && DATA.sources.length) || DATA.gameData) {
    $("source-card").hidden = false;
    const ul = $("source-list");
    (DATA.sources || []).forEach(v => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
      a.target = "_blank"; a.rel = "noopener";
      a.textContent = v.title;
      li.append(a);
      ul.append(li);
    });
    if (DATA.gameData) {
      /* extra lines and move statistics from tools/extend-from-games.js */
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = "https://lichess.org/analysis#explorer"; a.target = "_blank"; a.rel = "noopener";
      a.textContent = /Lichess online/.test(DATA.gameData) ? "Master and club games (Lichess databases)" : "Master games (Lichess masters database)";
      const note = document.createElement("span"); note.className = "source-note";
      note.textContent = "Longer lines and extra replies follow the moves strong players choose most. Their notes give the game numbers.";
      li.append(a, note);
      ul.append(li);
      if (/Chess\.com/.test(DATA.gameData)) {
        const li2 = document.createElement("li"), a2 = document.createElement("a");
        a2.href = "https://www.chess.com/news/view/published-data-api"; a2.target = "_blank"; a2.rel = "noopener";
        a2.textContent = "Chess.com public games (players rated 1000-2200)";
        const n2 = document.createElement("span"); n2.className = "source-note";
        n2.textContent = "Replies that are common in online play get their own lines, and notes say how often players choose each move.";
        li2.append(a2, n2);
        ul.append(li2);
      }
    }
  }
  $("year").textContent = new Date().getFullYear();

  const ICONS = {
    learn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5c3-1 6-.6 9 1.2 3-1.8 6-2.2 9-1.2V19c-3-1-6-.6-9 1.2C9 18.4 6 18 3 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6.7V20.2" stroke="currentColor" stroke-width="2"/></svg>',
    skill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8v8M4 10v4M17 8v8M20 10v4M7 12h10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  function renderProgress() {
    const n = ITEMS.filter(i => isDone(i.id)).length, total = ITEMS.length;
    const pct = Math.round(n / total * 100);
    $("course-progress-bar").style.width = pct + "%";
    $("course-progress").setAttribute("aria-valuemax", String(total));
    $("course-progress").setAttribute("aria-valuenow", String(n));
    $("progress-text").textContent = n + " of " + total + " steps complete";
    $("progress-pct").textContent = pct + "%";
  }

  function itemsOfChapter(ci) { return ITEMS.filter(i => i.ci === ci); }
  function firstOpenItem() { return ITEMS.find(i => !isDone(i.id)) || ITEMS[0]; }
  function chapterDone(ci) { return itemsOfChapter(ci).every(i => isDone(i.id)); }

  /* ----- Views: course home, chapter map, and the player ----- */
  let view = "home", chapterIdx = 0;
  function showView(v) {
    view = v;
    if (document.body && document.body.classList) document.body.classList.toggle("playing", v === "play");
    $("view-home").hidden = v !== "home";
    $("view-chapter").hidden = v !== "chapter";
    $("view-play").hidden = v !== "play";
    $("view-explorer").hidden = v !== "explorer";
    if (v !== "play") { token++; boardTok++; board.setInteractive(false); }
    if (v === "home") renderHome();
    if (v === "chapter") renderChapter();
    if (v === "explorer") renderExplorer();
  }

  function renderHome() {
    renderProgress();
    const list = $("chapter-cards");
    list.textContent = "";
    DATA.chapters.forEach((ch, ci) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      const its = itemsOfChapter(ci), nDone = its.filter(i => isDone(i.id)).length;
      btn.className = "chapter-card" + (chapterDone(ci) ? " done" : "") + (nDone && !chapterDone(ci) ? " started" : "");
      const num = document.createElement("span");
      num.className = "cc-num";
      num.textContent = chapterDone(ci) ? "✓" : String(ci + 1);
      const body = document.createElement("span");
      body.className = "cc-body";
      const eyebrow = document.createElement("span");
      eyebrow.className = "cc-eyebrow";
      eyebrow.textContent = "Chapter " + (ci + 1);
      const title = document.createElement("span");
      title.className = "cc-title";
      title.textContent = ch.title;
      const summary = document.createElement("span");
      summary.className = "cc-summary";
      summary.textContent = ch.summary || "";
      body.append(eyebrow, title, summary);
      const side = document.createElement("span");
      side.className = "cc-side";
      const meta = document.createElement("span");
      meta.className = "cc-meta";
      meta.textContent = ch.studies.length + (ch.studies.length === 1 ? " study" : " studies") + " · " + nDone + "/" + its.length;
      const bar = document.createElement("span");
      bar.className = "cc-bar";
      const fill = document.createElement("i");
      fill.style.width = Math.round(nDone / its.length * 100) + "%";
      bar.append(fill);
      side.append(meta, bar);
      const chev = document.createElement("span");
      chev.className = "cc-chev";
      chev.setAttribute("aria-hidden", "true");
      chev.textContent = "›";
      btn.append(num, body, side, chev);
      btn.addEventListener("click", () => { chapterIdx = ci; showView("chapter"); });
      li.append(btn);
      /* the chapter you are working on lists its studies, with a tick for each one finished */
      if (ci === firstOpenItem().ci) {
        li.className = "cc-open";
        const ol = document.createElement("ol");
        ol.className = "cc-studies";
        ch.studies.forEach((st, si) => {
          const learn = ITEMS.find(i => i.id === st.id + ":learn"), skill = ITEMS.find(i => i.id === st.id + ":skill");
          const done = isDone(learn.id) && isDone(skill.id);
          const sli = document.createElement("li");
          const b = document.createElement("button");
          b.type = "button";
          b.className = "cc-study" + (done ? " done" : "");
          const tag = document.createElement("span"); tag.className = "cc-study-tag"; tag.textContent = "Study " + (si + 1);
          const tt = document.createElement("span"); tt.className = "cc-study-title"; tt.textContent = st.title;
          const mk = document.createElement("span"); mk.className = "cc-study-mark"; mk.setAttribute("aria-hidden", "true"); mk.textContent = done ? "✓" : (isDone(learn.id) ? "½" : "");
          b.append(tag, tt, mk);
          b.setAttribute("aria-label", "Study " + (si + 1) + ": " + st.title + (done ? " (complete)" : ""));
          b.addEventListener("click", () => openItem(isDone(learn.id) && !isDone(skill.id) ? skill : learn));
          sli.append(b);
          ol.append(sli);
        });
        li.append(ol);
      }
      list.append(li);
    });
    const open = firstOpenItem();
    $("btn-continue").textContent = ITEMS.every(i => isDone(i.id)) ? "Review course" : (ITEMS.some(i => isDone(i.id)) ? "Continue" : "Start course");
    $("btn-continue").dataset.target = open.id;
  }

  function renderChapter() {
    const ch = DATA.chapters[chapterIdx];
    $("ch-eyebrow").textContent = "Chapter " + (chapterIdx + 1);
    $("ch-title").textContent = ch.title;
    $("ch-summary").textContent = ch.summary || "";
    $("ch-badge").textContent = String(chapterIdx + 1);
    {
      const its = itemsOfChapter(chapterIdx);
      $("ch-count").textContent = its.filter(i => isDone(i.id)).length + "/" + its.length;
    }

    const list = $("study-list");
    list.textContent = "";
    ch.studies.forEach((st, si) => {
      const learn = ITEMS.find(i => i.id === st.id + ":learn"), skill = ITEMS.find(i => i.id === st.id + ":skill");
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "study-row" + (isDone(learn.id) && isDone(skill.id) ? " done" : "");
      const chip = document.createElement("span");
      chip.className = "study-chip";
      chip.textContent = String(si + 1);
      const title = document.createElement("span");
      title.className = "study-title";
      title.textContent = st.title;
      const tick = document.createElement("span");
      tick.className = "study-tick";
      [["Learn", learn], ["Skill", skill]].forEach(([word, it]) => {
        const pill = document.createElement("span");
        pill.className = "st-pill " + word.toLowerCase() + (isDone(it.id) ? " done" : "");
        pill.textContent = (isDone(it.id) ? "✓ " : "") + word;
        tick.append(pill);
      });
      btn.append(chip, title, tick);
      btn.addEventListener("click", () => openItem(learn));
      li.append(btn);
      list.append(li);
    });

    /* The path: a book and a dumbbell for each study, then the chapter test */
    const path = $("path");
    path.textContent = "";
    const next = itemsOfChapter(chapterIdx).find(i => !isDone(i.id));
    const offsets = [0, 1, 0, -1];
    itemsOfChapter(chapterIdx).forEach((it, k) => {
      const row = document.createElement("div");
      row.className = "node-row o" + (offsets[k % 4] + 1);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "node " + it.type + (isDone(it.id) ? " done" : "") + (it === next ? " current" : "");
      const label = it.type === "quiz" ? "Chapter test" : (it.type === "learn" ? "Learn: " : "Skill: ") + it.study.title;
      btn.setAttribute("aria-label", label + (isDone(it.id) ? " (complete)" : ""));
      btn.innerHTML = '<span class="gem"></span>' + ICONS[it.type] + (isDone(it.id) ? '<span class="badge">✓</span>' : "");
      btn.addEventListener("click", () => openItem(it));
      const cap = document.createElement("span");
      cap.className = "node-label";
      cap.textContent = label;
      row.append(btn, cap);
      path.append(row);
    });
  }

  /* ----- Course explorer: browse every line, move by move ----- */
  const exBoard = new ChessBoard($("ex-board"), { interactive: false, flipTurn: true, flipped: !!SIDE });
  let exLine = null, exN = 0, exChapter = 0;
  function exLinesOf(ci) {
    const out = [], seen = new Set();
    DATA.chapters[ci].studies.forEach(st => st.runs.forEach(r => {
      if (seen.has(r.line)) return;
      seen.add(r.line);
      out.push({ study: st.title, title: r.title, line: r.line });
    }));
    return out;
  }
  function exShow(l, n) {
    exLine = l; exN = Math.max(0, Math.min(n, l.length));
    exBoard.setPosition(START_FEN);
    exBoard.clearMarks();
    for (let k = 0; k < exN; k++) { const mv = split(l[k].m); exBoard.move(mv.from, mv.to, mv.promo); }
    const mv = exN ? l[exN - 1] : null;
    $("ex-move").textContent = mv ? moveNo(exN - 1) + ((exN - 1) % 2 === 0 ? "." : "...") + mv.san + (mine(exN - 1) ? " (your move)" : "") : "Start position";
    $("ex-note").textContent = mv ? (mv.full || mv.note || (OPP + " plays " + mv.san + ".")) : "Click a move, or press the right arrow.";
    document.querySelectorAll("#ex-lines .ex-mv").forEach(b => b.classList.toggle("on", b.__line === l && b.__n === exN));
  }
  function renderExplorer() {
    const sel = $("ex-chapter");
    if (!sel.options || !sel.options.length) {
      DATA.chapters.forEach((ch, ci) => { const o = document.createElement("option"); o.value = String(ci); o.textContent = (ci + 1) + ". " + ch.title; sel.append(o); });
    }
    sel.value = String(exChapter);
    const box = $("ex-lines");
    box.textContent = "";
    let lastStudy = null, first = null;
    exLinesOf(exChapter).forEach(L => {
      if (L.study !== lastStudy) {
        const h = document.createElement("h3"); h.className = "ex-study"; h.textContent = L.study; box.append(h);
        lastStudy = L.study;
      }
      const row = document.createElement("div"); row.className = "ex-line";
      const t = document.createElement("p"); t.className = "ex-line-title"; t.textContent = L.title;
      const mv = document.createElement("p"); mv.className = "ex-moves";
      let pair = null;
      L.line.forEach((it, k) => {
        if (k % 2 === 0) {
          pair = document.createElement("span"); pair.className = "ex-pair"; mv.append(pair);
          const no = document.createElement("span"); no.className = "ex-no"; no.textContent = moveNo(k) + "."; pair.append(no);
        }
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ex-mv" + (mine(k) ? " mine" : "");
        b.textContent = it.san;
        b.__line = L.line; b.__n = k + 1;
        b.addEventListener("click", () => exShow(L.line, k + 1));
        pair.append(b);
      });
      row.append(t, mv);
      box.append(row);
      if (!first) first = L.line;
    });
    if (first) exShow(first, 0);
  }
  $("ex-chapter").addEventListener("change", () => { exChapter = +$("ex-chapter").value || 0; renderExplorer(); });
  $("ex-prev").addEventListener("click", () => { if (exLine) exShow(exLine, exN - 1); });
  $("ex-next").addEventListener("click", () => { if (exLine) exShow(exLine, exN + 1); });
  $("ex-start").addEventListener("click", () => { if (exLine) exShow(exLine, 0); });
  $("ex-end").addEventListener("click", () => { if (exLine) exShow(exLine, exLine.length); });
  $("btn-explorer").addEventListener("click", () => showView("explorer"));
  $("btn-ex-home").addEventListener("click", () => showView("home"));
  if (document.addEventListener) document.addEventListener("keydown", e => {
    if (view !== "explorer" || !exLine || /SELECT|INPUT|TEXTAREA/.test((e.target && e.target.tagName) || "")) return;
    if (e.key === "ArrowLeft") { exShow(exLine, exN - 1); e.preventDefault(); }
    if (e.key === "ArrowRight") { exShow(exLine, exN + 1); e.preventDefault(); }
  });

  /* Daily streak: shown next to XP; finishing a Skill step, chapter test or drill counts as practice today */
  const KP = globalThis.KnightlyProgress;
  function showStreak(info) {
    if (!info) return;
    $("streak-count").textContent = info.current;
    $("streak-chip").classList.toggle("lit", info.today);
  }
  if (KP) showStreak(KP.streakInfo());
  /* Returns a short note for the result card when this is the first practice of the day */
  function practiced() {
    if (!KP) return "";
    const before = KP.streakInfo(), info = KP.recordPractice();
    showStreak(info);
    KP.announceBadges(info.newBadges);
    return (before.today ? "" : " Streak: " + info.current + (info.current === 1 ? " day." : " days in a row!")) +
      info.newBadges.map(b => " New badge: " + b.name + "!").join("");
  }

  function awardXp(n) {
    xp += n;
    save(XP_KEY, xp);
    $("xp-count").textContent = xp;
  }
  function markDone(id) {
    if (!isDone(id)) saved.done.push(id);
    save(KEY, saved);
    renderProgress();
  }

  /* What comes after the current step? */
  function nextStep() {
    const idx = ITEMS.indexOf(curItem);
    const nx = idx === -1 ? null : ITEMS[idx + 1];
    if (!nx) return null;
    let label;
    if (nx.type === "skill") label = "Practice it";
    else if (nx.type === "quiz") label = "Take the chapter test";
    else label = nx.ci !== curItem.ci ? "Start next chapter" : "Next study";
    return { item: nx, label: label };
  }

  function openItem(it) {
    curItem = it; token++;
    chapterIdx = it.ci || 0;
    showView("play");
    if (it.type === "learn") startLearn();
    else if (it.type === "skill") startPractice(0);
    else startQuizIntro();
  }

  /* ================= Lessons ================= */
  function startLearn(at) {
    phase = "learn"; slideIdx = at || 0; finished = false;
    lastMine = null; showLastNote(null);
    board.setInteractive(false);
    hideResult();
    renderSlide();
  }

  function renderSlide() {
    const st = item().study, s = st.slides[slideIdx], last = slideIdx === st.slides.length - 1;
    setMode("Learn", "Study " + (item().si + 1) + ": " + st.title, "learn");
    const sl = s.line;
    /* If this slide points at the student's next book move, the player makes it right here */
    const prev = slideIdx > 0 ? st.slides[slideIdx - 1] : null;
    const first = s.arrows[0], book = sl[s.at];
    learnMove = null; learnTrying = false;
    showLastNote(lastMine && lastMine.slide === slideIdx - 1 ? lastMine : null);
    if (first && book && mine(s.at) && first[0] + first[1] === book.m.slice(0, 4) &&
        !(prev && prev.at === s.at && prev.line === sl && prev.arrows[0] && prev.arrows[0][0] + prev.arrows[0][1] === book.m.slice(0, 4))) learnMove = book.m;
    board.setInteractive(false);
    setText(s.text, "", "");
    $("moves-line").textContent = "";
    const metaParts = s.branch ? [{ text: "Branch: " + s.branch, cls: "branch" }] : [];
    const vi = st.runs.findIndex(r => r.line === s.line);
    if (st.runs.length > 1 && vi >= 0) metaParts.push({ text: "Variation " + (vi + 1) + " of " + st.runs.length + ": " + st.runs[vi].title, cls: "meta-text" });
    metaParts.push({ text: "Step " + (slideIdx + 1) + " of " + st.slides.length, cls: "meta-text" });
    setMeta(metaParts);
    setVariationSteps(st.slides, slideIdx);
    const back = { label: "Back", disabled: slideIdx === 0, run: () => { slideIdx--; renderSlide(); } };
    if (learnMove) {
      setButtons({ back: back, hint: { label: "Hint" } });
    } else {
      setButtons({
        back: back,
        primary: last
          ? { label: "Finish study", run: finishLearn }
          : { label: "Next", run: () => { slideIdx++; renderSlide(); } }
      });
    }
    /* Once the board has settled, show the arrows and let the player move */
    const decorate = () => {
      board.highlight(s.lit);
      s.arrows.forEach(a => board.arrow(a[0], a[1]));
      if (learnMove) {
        learnTrying = true;
        board.setInteractive(true);
        setText(s.text, "Your turn: make the move shown by the arrow.", "hint");
      }
    };
    showAt(sl, s.at, decorate, true);
    if (animating && !learnMove) $("btn-primary").disabled = true;
  }

  function startPractice(r, review) {
    const st = item().study;
    runIdx = typeof r === "number" ? r : 0;
    const run = st.runs[runIdx];
    phase = "practice"; token++;
    line = run.line; ply = 0; endPly = line.length; hintLevel = 0; finished = false;
    lastMine = null; showLastNote(null);
    if (review) { reviewing = true; runMisses.delete(runIdx); }
    else {
      reviewing = false;
      if (runIdx === 0) { usedAssist = false; runMisses.clear(); reviewQueue = []; }
    }
    hideResult();
    showAt(line, ply);
    setMode("Skill", "Study " + (item().si + 1) + ": " + st.title, "practice");
    setMeta((run.branch ? [{ text: "Branch: " + run.branch, cls: "branch" }] : []).concat([{ text: (reviewing ? "Review: " : "Variation " + (runIdx + 1) + " of " + st.runs.length + ": ") + run.title, cls: "meta-text" }]));
    refreshMovesLine();
    setButtons({
      back: { label: "Review the study", run: reviewStudy },
      hint: { label: "Hint" },
      restart: { label: "Restart" }
    });
    promptNext();
  }

  function refreshMovesLine() {
    $("moves-line").textContent = ply > 0 ? "Moves so far: " + movesText(line, ply) : "";
  }

  function promptNext() {
    if (ply >= endPly) { phase === "quiz" ? finishQuestion() : finishRun(); return; }
    if (mine(ply)) {
      board.setInteractive(true);
      const spot = phase === "quiz" && quiz.queue[quiz.qi] && quiz.queue[quiz.qi].kind === "spot";
      if (!spot) $("coach-text").textContent = phase === "quiz" ? "Play " + ME + "'s next move." : "Your move. Play the move you just learned.";
    } else {
      board.setInteractive(false);
      const t = token;
      setTimeout(() => { if (t === token) blackReply(); }, 650);
    }
  }

  function blackReply() {
    const it = line[ply], mv = split(it.m);
    board.move(mv.from, mv.to, mv.promo);
    shown.n = ply + 1;
    ply++;
    refreshMovesLine();
    if (phase === "quiz") setText("Play " + ME + "'s next move.", OPP + " played " + it.san + ".", "");
    else { setText("Your move. Play the move you just learned.", OPP + " played " + it.san + ". " + (it.note || ""), "info"); showLastNote(lastMine); }
    promptNext();
  }

  /* Called by the board when the player makes a legal move. Return false to reject it. */
  /* The title of another variation in this study that has the same moves so far and plays this move here, if any */
  function siblingVariation(uci) {
    const st = item().study;
    for (let i = 0; i < st.runs.length; i++) {
      const r = st.runs[i];
      if (i === runIdx || !r.line[ply] || r.line[ply].m !== uci) continue;
      let same = true;
      for (let k = 0; k < ply; k++) if (!r.line[k] || r.line[k].m !== line[k].m) { same = false; break; }
      if (same) return r.title;
    }
    return null;
  }

  function tryMove(from, to, promo) {
    if (phase === "learn") return learnTry(from, to, promo);
    if (finished || !mine(ply) || (phase !== "practice" && phase !== "quiz")) return false;
    let it = line[ply];
    /* In a quiz or drill, a move that another variation of the same position plays is also right: carry on in that variation */
    if (phase === "quiz" && from + to + (promo || "") !== it.m && quiz.queue[quiz.qi] && quiz.queue[quiz.qi].kind === "line") {
      const uci = from + to + (promo || "");
      const pool = (item().quiz && item().quiz.pool) || [];
      const alt = pool.find(v => v.line !== line && v.line[ply] && v.line[ply].m === uci && v.line.slice(0, ply).every((m, k) => m.m === line[k].m));
      if (alt) { line = alt.line; endPly = line.length; quiz.queue[quiz.qi].v = alt; it = line[ply]; }
    }
    if (from + to + (promo || "") === it.m) {
      shown.n = ply + 1;
      ply++; hintLevel = 0;
      board.clearMarks(); board.clearNotes();
      board.setInteractive(false);
      refreshMovesLine();
      const t = token;
      if (phase === "quiz") {
        quiz.wrongHere = 0;
        setText("Correct.", "", "good");
      } else {
        setText("Good move.", it.san + ": " + (it.note || ""), "good");
        lastMine = it; showLastNote(null);
      }
      setTimeout(() => { if (t === token) promptNext(); }, 450);
      return true;
    }
    if (phase === "quiz") { const r = quizMiss(it); if (phase === "quiz" && !finished) explainWrong(from + to + (promo || ""), it); return r; }
    usedAssist = true;
    runMisses.add(runIdx);
    const other = siblingVariation(from + to + (promo || ""));
    if (other) setText($("coach-text").textContent, "That is a real move, but it belongs to another variation (" + other + "). You are practising: " + item().study.runs[runIdx].title + ". Try again, or press Hint.", "bad");
    else
    setText($("coach-text").textContent, "That is not the move this lesson teaches. Try again, or press Hint.", "bad");
    explainWrong(from + to + (promo || ""), it);
    return false;
  }

  /* The player tries the move a Learn slide is showing */
  function learnTry(from, to, promo) {
    if (!learnMove || !learnTrying) return false;
    const st = item().study, s = st.slides[slideIdx];
    if (from + to + (promo || "") !== learnMove) {
      setText(s.text, "Not that one. Follow the arrow on the board.", "bad");
      return false;
    }
    shown.n = s.at + 1;
    board.setInteractive(false);
    board.clearNotes();
    const book = s.line[s.at], t = token, idx = slideIdx;
    learnMove = null; learnTrying = false;
    setText(s.text, "Good move. " + book.san + ": " + (book.note || ""), "good");
    lastMine = { san: book.san, note: book.note, slide: idx };
    const nextSlide = st.slides[idx + 1];
    const switching = nextSlide && nextSlide.line !== s.line;
    if (switching) {
      /* Moving on to a different variation is up to the player */
      setButtons({
        back: { label: "Back", run: () => { slideIdx--; renderSlide(); } },
        primary: { label: "Next variation", run: () => { slideIdx++; renderSlide(); } }
      });
      return true;
    }
    setTimeout(() => {
      if (t !== token || phase !== "learn" || idx !== slideIdx) return;
      if (idx >= st.slides.length - 1) finishLearn(); else { slideIdx++; renderSlide(); }
    }, 1100);
    return true;
  }

  function finishRun() {
    const st = item().study;
    let next = null, intro = "";
    if (reviewing) {
      reviewQueue.shift();
      if (runMisses.has(runIdx)) reviewQueue.push(runIdx);     // missed it again, so it comes back
      if (reviewQueue.length) { next = reviewQueue[0]; intro = "Next to review: "; }
    } else if (runIdx < st.runs.length - 1) {
      next = runIdx + 1; intro = "Next up: ";
    } else if (runMisses.size) {
      reviewQueue = Array.from(runMisses).sort();
      next = reviewQueue[0]; intro = "You made mistakes in " + reviewQueue.length + " variation" + (reviewQueue.length > 1 ? "s" : "") + ". Let's play again: ";
    }
    if (next === null) { finishLesson(); return; }
    showLastNote(lastMine);
    const goReview = reviewing || (runIdx >= st.runs.length - 1);
    board.setInteractive(false);
    setText(goReview && !reviewing ? "Almost there." : "Variation complete.", intro + st.runs[next].title + ".", "good");
    setButtons({
      back: { label: "Review the study", run: reviewStudy },
      restart: { label: "Replay this variation" },
      primary: goReview
        ? { label: "Review misses", run: () => startPractice(next, true) }
        : { label: "Next variation", run: () => startPractice(next) }
    });
  }

  /* Go back to this study's Learn step */
  function reviewStudy() {
    const it = ITEMS.find(i => i.id === item().study.id + ":learn");
    if (it) openItem(it);
  }

  function endButtons(nx, extra) {
    return Object.assign({
      back: { label: "Chapter map", run: () => showView("chapter") },
      primary: nx ? { label: nx.label, run: () => openItem(nx.item) } : { label: "Back to course", run: () => showView("home") }
    }, extra || {});
  }

  function finishLearn() {
    finished = true; phase = "done";
    board.setInteractive(false); board.clearMarks(); board.clearNotes();
    const it = item(), first = !isDone(it.id);
    if (first) awardXp(LEARN_XP);
    markDone(it.id);
    const nx = nextStep();
    setMode("Learned", "Study " + (it.si + 1) + ": " + it.study.title, "done");
    setText("You have learned this branch. Next, play it from memory in the skill step.", "", "");
    showResult(first ? "+" + LEARN_XP + " XP" : "Study complete", nx ? "Up next: " + (nx.item.type === "skill" ? "practice this study." : nx.item.type === "quiz" ? "your chapter test." : "the next study.") : "You finished the whole course!");
    setMeta([{ text: "Study complete", cls: "meta-text" }]);
    setButtons(endButtons(nx, { restart: { label: "Study again" } }));
  }

  function finishLesson() {
    finished = true; phase = "done";
    board.setInteractive(false);
    const it = item(), first = !isDone(it.id);
    let gained = 0;
    if (first) {
      gained = usedAssist ? SKILL_XP_ASSISTED : SKILL_XP;
      awardXp(gained);
    }
    markDone(it.id);
    const nx = nextStep();
    setMode("Skill complete", "Study " + (it.si + 1) + ": " + it.study.title, "done");
    setText("Well done. You played every variation in this branch.", "", "");
    const streakNote = practiced();
    showResult(first ? "+" + gained + " XP" : "Skill complete", (nx ? "Up next: " + (nx.item.type === "quiz" ? "your chapter test." : "the next study.") : "You finished the whole course!") + streakNote);
    setMeta([{ text: "Skill complete", cls: "meta-text" }]);
    setButtons(endButtons(nx, { restart: { label: "Play again" } }));
  }

  $("btn-hint").addEventListener("click", () => {
    if (phase === "learn" && learnTrying && learnMove) {
      board.clearMarks();
      board.mark("hint", split(learnMove).from);
      return;
    }
    if (finished || !mine(ply) || phase !== "practice") return;
    const it = line[ply], mv = split(it.m);
    usedAssist = true;
    board.clearMarks(); board.clearNotes();
    board.mark("hint", mv.from);
    setText($("coach-text").textContent, "Hint: the highlighted piece is the one to move.", "hint");
  });
  $("btn-restart").addEventListener("click", () => {
    if (item().type === "quiz") startQuizIntro();
    else if (item().type === "learn") startLearn(0);
    else startPractice(phase === "practice" ? runIdx : 0, phase === "practice" && reviewing);
  });
  $("btn-back").addEventListener("click", () => { if (backAction) backAction(); });
  $("btn-primary").addEventListener("click", () => { if (primaryAction) primaryAction(); });

  /* ================= Quizzes ================= */
  function startQuizIntro() {
    const q = item().quiz;
    phase = "quiz-intro"; finished = false; quiz = null;
    board.setInteractive(false);
    showAt([], 0);
    hideResult();
    setMode("Quiz", q.title, "quiz");
    const count = Math.min(q.count, q.pool.length);
    setText(q.intro, "You will play " + count + " random variations. You start with " + HEARTS + " hearts and each wrong move costs one. There are no hints. Keep at least one heart to pass. Any move you miss comes back at the end.", "");
    $("moves-line").textContent = "";
    setMeta([{ text: hearts(HEARTS), cls: "hearts", label: HEARTS + " hearts" }, { text: "Pool of " + q.pool.length + " variations", cls: "meta-text" }]);
    setButtons({ primary: { label: "Start quiz", run: startQuiz } });
  }

  const hearts = n => "♥".repeat(Math.max(0, n)) + "♡".repeat(Math.max(0, HEARTS - n));

  function startQuiz() {
    const q = item().quiz;
    const picks = shuffle(q.pool).slice(0, Math.min(q.count, q.pool.length));
    quiz = { hearts: HEARTS, picks: picks, queue: picks.map(v => ({ kind: "line", v: v })), qi: 0, wrongHere: 0 };
    phase = "quiz";
    startQuestion();
  }

  function quizMeta() {
    setMeta([
      { text: hearts(quiz.hearts), cls: "hearts", label: quiz.hearts + " hearts left" },
      { text: (quiz.queue[quiz.qi] && quiz.queue[quiz.qi].kind === "spot" ? "Retry " : "Question ") + (quiz.qi + 1) + " of " + quiz.queue.length, cls: "meta-text" }
    ]);
  }

  function startQuestion() {
    token++;
    const q = quiz.queue[quiz.qi], v = q.v;
    line = v.line; quiz.wrongHere = 0; finished = false;
    if (q.kind === "spot") { ply = q.ply; endPly = q.ply + 1; }
    else { ply = 0; endPly = line.length; }
    phase = "quiz";
    showAt(line, ply);
    hideResult();
    setMode("Quiz", item().quiz.title, "quiz");
    quizMeta();
    setText(q.kind === "spot" ? "You missed this one earlier. Play the right move." : "Play " + ME + "'s next move.", "", "");
    refreshMovesLine();
    setButtons({});
    promptNext();
  }

  /* A wrong move in a quiz. Returns false so the board slides the piece back. */
  function quizMiss(it) {
    const q = quiz.queue[quiz.qi], mv = split(it.m);
    if (q.kind === "spot") {
      /* No heart for a retry. Show the answer and ask again at the end. */
      quiz.wrongHere++;
      board.mark("hint", mv.from); board.arrow(mv.from, mv.to);
      if (!q.again && quiz.queue.filter(x => x.kind === "spot").length < 6) { q.again = true; quiz.queue.push({ kind: "spot", v: q.v, ply: q.ply }); quizMeta(); }
      setText($("coach-text").textContent, "Not quite. The move was " + it.san + ". It will come back once more.", "bad");
      return false;
    }
    quiz.hearts--; quiz.wrongHere++;
    if (!q.missed) {
      q.missed = true;
      quiz.queue.push({ kind: "spot", v: q.v, ply: ply });   // ask this exact position again at the end
    }
    quizMeta();
    if (quiz.hearts <= 0) { failQuiz(); return false; }
    if (quiz.wrongHere >= 2) {
      board.mark("hint", mv.from); board.arrow(mv.from, mv.to);
      setText($("coach-text").textContent, "Not quite. The move was " + it.san + ". You will see this position again.", "bad");
    } else {
      setText($("coach-text").textContent, "Not quite. You lose a heart. Think about the plan and try again.", "bad");
    }
    return false;
  }

  function finishQuestion() {
    const t = token;
    const done = quiz.queue[quiz.qi];
    /* a Drill shuffle line counts for the review schedule: clean run = later review, a miss = sooner */
    if (globalThis.KnightlySRS && curItem && curItem.virtual && done && done.kind === "line") KnightlySRS.grade(DATA.id, KnightlySRS.lineKey(done.v.line), !done.missed);
    quiz.qi++;
    if (quiz.qi >= quiz.queue.length) { passQuiz(); return; }
    const upcoming = quiz.queue[quiz.qi];
    setText(upcoming.kind === "spot" ? "Now the moves you missed." : "Variation complete.", upcoming.kind === "spot" ? "Each one comes back as a single position." : "Next question coming up.", "good");
    board.setInteractive(false);
    setTimeout(() => { if (t === token) { quizMeta(); startQuestion(); } }, 1000);
  }

  function failQuiz() {
    finished = true; phase = "quiz-over"; token++;
    board.setInteractive(false);
    setMode("Test", item().quiz.title, "quiz");
    setText("You are out of hearts.", "That happens. Go back over the studies, then try again. You will get new random variations.", "bad");
    showResult("Not passed", "Try again when you are ready.");
    setMeta([{ text: hearts(0), cls: "hearts", label: "no hearts left" }]);
    setButtons({
      back: { label: item().virtual ? "Back to course" : "Chapter map", run: () => showView(item().virtual ? "home" : "chapter") },
      primary: { label: "Try again", run: () => { hideResult(); startQuiz(); } }
    });
  }

  function passQuiz() {
    finished = true; phase = "done"; token++;
    board.setInteractive(false);
    const it = item(), virtual = !!it.virtual, first = virtual || !isDone(it.id), stars = Math.max(1, quiz.hearts);
    if (virtual) { awardXp(DRILL_XP); saved.drills = (saved.drills || 0) + 1; saved.lastDrill = Date.now(); save(KEY, saved); }
    else {
      if (first) awardXp(QUIZ_XP);
      saved.stars[it.id] = Math.max(saved.stars[it.id] || 0, stars);
      markDone(it.id);
    }
    const nx = virtual ? null : nextStep();
    setMode(virtual ? "Drill complete" : "Test passed", it.quiz.title, "done");
    setText(virtual ? "Drill finished." : "You passed the chapter test.", "Hearts left: " + quiz.hearts + " of " + HEARTS + ".", "good");
    const streakNote = practiced();
    showResult("★".repeat(stars) + (first ? "  +" + (virtual ? DRILL_XP : QUIZ_XP) + " XP" : ""), (virtual ? "Shuffle again for a new set of variations." : (nx ? "Next chapter: " + nx.item.chapter.title + "." : "You finished the whole course!")) + streakNote);
    setMeta([{ text: "★".repeat(stars), cls: "stars" }]);
    setButtons({
      back: virtual && FROM_PRACTICE ? { label: "Back to practice", run: () => { location.href = "index.html#practice"; } }
                                     : { label: virtual ? "Back to course" : "Chapter map", run: () => showView(virtual ? "home" : "chapter") },
      restart: { label: virtual ? "Drill again" : "Retake test" },
      primary: nx ? { label: "Start next chapter", run: () => openItem(nx.item) } : (virtual ? null : { label: "Back to course", run: () => showView("home") })
    });
  }

  /* Drill shuffle: random variations from the whole course, no progress saved.
     A link can ask for a drill straight away: course.html?c=id&drill=1&n=10&from=practice */
  const FROM_PRACTICE = params.get("from") === "practice";
  const DRILL_LEN = Math.max(3, Math.min(20, parseInt(params.get("n"), 10) || 5));
  function startDrill() {
    const learned = ITEMS.filter(i => i.type === "skill" && isDone(i.id));
    const studies = learned.length ? learned.map(i => i.study) : DATA.chapters.reduce((a, ch) => a.concat(ch.studies), []);
    const pool = [];
    studies.forEach(st => st.runs.forEach(r => pool.push({ title: r.title, prelude: r.prelude, line: r.line })));
    openItem({ type: "quiz", virtual: true, id: "drill", ci: chapterIdx, chapter: null,
      quiz: { title: "Drill shuffle", count: DRILL_LEN, pool: pool,
              intro: "Random variations from " + (learned.length ? "the studies you have practiced." : "the whole course.") } });
  }

  $("btn-continue").addEventListener("click", () => { openItem(ITEMS.find(i => i.id === $("btn-continue").dataset.target) || ITEMS[0]); });
  $("btn-practice").addEventListener("click", startDrill);
  $("btn-drill").addEventListener("click", startDrill);
  $("btn-to-home").addEventListener("click", () => showView("home"));
  $("btn-to-chapter").addEventListener("click", () => {
    if (curItem && curItem.virtual && FROM_PRACTICE) location.href = "index.html#practice";
    else if (curItem && curItem.virtual) showView("home"); else showView("chapter");
  });

  showView("home");
  if (params.get("drill") === "1") startDrill();
})();
