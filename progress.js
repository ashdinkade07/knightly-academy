"use strict";

/* Shared by the Practice page and the mixed drill: read saved course progress, load course data,
   and work out which lines a player has earned the right to drill. */
(function () {
  function readSaved(id) {
    try {
      const v = JSON.parse(localStorage.getItem("knightly-course3-" + id));
      return v && Array.isArray(v.done) ? v : null;
    } catch (e) { return null; }
  }
  function writeSaved(id, v) {
    try { localStorage.setItem("knightly-course3-" + id, JSON.stringify(v)); } catch (e) { /* ignore */ }
  }

  function loadCourseData(id) {
    globalThis.COURSE_DATA = globalThis.COURSE_DATA || {};
    if (globalThis.COURSE_DATA[id]) return Promise.resolve(globalThis.COURSE_DATA[id]);
    if (!/^[a-z0-9-]+$/.test(id)) return Promise.resolve(null);
    return new Promise(resolve => {
      const sc = document.createElement("script");
      sc.src = "course-" + id + ".js";
      sc.onload = () => resolve(globalThis.COURSE_DATA[id] || null);
      sc.onerror = () => resolve(null);
      document.head.append(sc);
    });
  }

  /* The same breakdown the course page uses: one study per branch of each lesson,
     with a Learn and a Skill step each, then one test per chapter. */
  function studiesOf(D) {
    const out = [];
    D.chapters.forEach(ch => ch.lessons.forEach(L => {
      const branches = [];
      L.runs.forEach(r => { if (branches.indexOf(r.branch) === -1) branches.push(r.branch); });
      branches.forEach((b, i) => out.push({ id: L.id + "_" + i, runs: L.runs.filter(r => r.branch === b) }));
    }));
    return out;
  }
  function courseSteps(D) {
    const ids = [], skills = [];
    const studies = studiesOf(D);
    let si = 0;
    D.chapters.forEach(ch => {
      ch.lessons.forEach(L => {
        const n = new Set(L.runs.map(r => r.branch)).size;
        for (let k = 0; k < n; k++, si++) { ids.push(studies[si].id + ":learn", studies[si].id + ":skill"); skills.push(studies[si].id + ":skill"); }
      });
      ids.push(ch.quiz.id);
    });
    return { ids: ids, skills: skills };
  }

  /* Summary of one course for the Practice page, or null when nothing can be drilled yet */
  function summarize(id, D, saved) {
    if (!D || !saved || !saved.done.length) return null;
    const st = courseSteps(D), done = new Set(saved.done);
    const nDone = st.ids.filter(x => done.has(x)).length;
    const skillsDone = st.skills.filter(x => done.has(x)).length;
    if (!skillsDone) return null;
    const complete = nDone === st.ids.length;
    const pool = drillPool(D, saved);
    if (globalThis.KnightlySRS) KnightlySRS.seed(id, pool);          // lines you can drill are put on the review schedule
    return { complete: complete, pct: Math.round(nDone / st.ids.length * 100), skillsDone: skillsDone, skillsTotal: st.skills.length,
             lines: pool.length };
  }

  /* Lines open for drilling: the whole course once finished, otherwise the studies whose Skill step is passed */
  function drillPool(D, saved) {
    const st = courseSteps(D), done = new Set(saved ? saved.done : []);
    const complete = st.ids.every(x => done.has(x));
    const pool = [];
    studiesOf(D).forEach(s => {
      if (!complete && !done.has(s.id + ":skill")) return;
      s.runs.forEach(r => pool.push({ title: r.title, branch: r.branch, prelude: r.prelude, line: r.line }));
    });
    return pool;
  }

  /* ----- Daily streak -----
     A day counts once you finish any drill, Skill step or chapter test.
     The streak is the run of days in a row ending today, or ending yesterday if you have not practiced yet today. */
  const STREAK_KEY = "knightly-streak";
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function shiftDay(d, n) { const r = new Date(d.getFullYear(), d.getMonth(), d.getDate()); r.setDate(r.getDate() + n); return r; }
  function readStreakData() {
    try {
      const v = JSON.parse(localStorage.getItem(STREAK_KEY));
      if (v && Array.isArray(v.days)) return { days: v.days, best: v.best || 0, earned: v.earned && typeof v.earned === "object" ? v.earned : {} };
    } catch (e) { /* ignore */ }
    return { days: [], best: 0, earned: {} };
  }
  function streakInfo(now) {
    now = now || new Date();
    const data = readStreakData(), days = new Set(data.days);
    const today = days.has(dayKey(now));
    let d = today ? now : shiftDay(now, -1), current = 0;
    while (days.has(dayKey(d))) { current++; d = shiftDay(d, -1); }
    const week = [];
    for (let k = 6; k >= 0; k--) { const x = shiftDay(now, -k); week.push({ key: dayKey(x), date: x, done: days.has(dayKey(x)), today: k === 0 }); }
    return { current: current, best: Math.max(data.best, current), today: today, week: week, total: data.days.length };
  }
  /* Call when a practice session finishes. Returns the streak afterwards. */
  function recordPractice(now) {
    now = now || new Date();
    const data = readStreakData(), key = dayKey(now);
    if (data.days.indexOf(key) === -1) {
      data.days.push(key);
      data.days.sort();
      if (data.days.length > 400) data.days = data.days.slice(-400);   // about a year is plenty
    }
    const put = () => { try { localStorage.setItem(STREAK_KEY, JSON.stringify(data)); } catch (e) { /* ignore */ } };
    put();
    const info = streakInfo(now);
    if (info.current > data.best) data.best = info.current;
    /* Unlock any milestone the best streak has now reached */
    const fresh = [];
    STREAK_BADGES.forEach(b => {
      if (data.best >= b.days && !data.earned[b.id]) { data.earned[b.id] = key; fresh.push(b); }
    });
    put();
    const out = streakInfo(now);
    out.newBadges = fresh;
    return out;
  }

  /* ----- Streak badges: earned for good once the best streak reaches the milestone ----- */
  const STREAK_BADGES = [
    { id: "streak3", days: 3, name: "Warming Up", tier: "bronze", desc: "Practice 3 days in a row" },
    { id: "streak7", days: 7, name: "Week Warrior", tier: "bronze", desc: "Practice 7 days in a row" },
    { id: "streak14", days: 14, name: "Fortnight Focus", tier: "silver", desc: "Practice 14 days in a row" },
    { id: "streak30", days: 30, name: "Monthly Master", tier: "silver", desc: "Practice 30 days in a row" },
    { id: "streak60", days: 60, name: "Iron Habit", tier: "gold", desc: "Practice 60 days in a row" },
    { id: "streak100", days: 100, name: "Centurion", tier: "gold", desc: "Practice 100 days in a row" },
    { id: "streak365", days: 365, name: "Year of Chess", tier: "diamond", desc: "Practice every day for a year" }
  ];
  function streakBadges(now) {
    const data = readStreakData(), info = streakInfo(now);
    let nextSet = false;
    return STREAK_BADGES.map(b => {
      const earned = info.best >= b.days;
      const out = Object.assign({}, b, { earned: earned, date: earned ? (data.earned[b.id] || null) : null,
        toGo: earned ? 0 : b.days - info.current, progress: earned ? 1 : Math.min(1, info.current / b.days), next: false });
      if (!earned && !nextSet) { out.next = true; nextSet = true; }
      return out;
    });
  }

  /* A short pop-up for a badge just earned (pages that have a body) */
  function announceBadges(list) {
    if (!list || !list.length || !document.body || !document.createElement) return;
    list.forEach((b, i) => setTimeout(() => {
      const t = document.createElement("div");
      t.className = "badge-toast tier-" + b.tier;
      t.setAttribute("role", "status");
      const medal = document.createElement("span"); medal.className = "medal tier-" + b.tier; medal.textContent = b.days;
      const txt = document.createElement("span"); txt.className = "badge-toast-text";
      const k = document.createElement("small"); k.textContent = "New badge unlocked";
      const n = document.createElement("strong"); n.textContent = b.name;
      const d = document.createElement("span"); d.textContent = b.days + "-day streak";
      txt.append(k, n, d);
      t.append(medal, txt);
      document.body.append(t);
      setTimeout(() => t.classList.add("leaving"), 4200);
      setTimeout(() => t.remove(), 4800);
    }, i * 600));
  }

  globalThis.KnightlyProgress = { STREAK_BADGES, streakBadges, announceBadges, readSaved, writeSaved, loadCourseData, courseSteps, summarize, drillPool, streakInfo, recordPractice, dayKey };
})();
