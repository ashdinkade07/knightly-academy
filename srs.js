"use strict";

/* Spaced repetition for opening lines.
   Every line you have learned gets a review date. A clean run pushes the next review further away
   (1, 2, 4, 8, 16, 32, 64, 128 days); a miss drops the line back two steps and brings it back in four hours.
   Lines are identified by a short hash of their moves, so the schedule survives course rebuilds.
   Saved in localStorage under "knightly-srs": { "<course>|<line>": { c, s, due, n, l, t } }. */
(function () {
  const KEY = "knightly-srs";
  const DAY = 86400000, HOUR = 3600000;
  const STEPS = [1, 2, 4, 8, 16, 32, 64, 128];      // days until the next review at each stage
  const NEW_PER_DAY = 8;                            // a freshly seen batch of lines is spread out, this many per day
  const RETRY = 4 * HOUR;

  function lineKey(line) {
    const s = (line || []).map(m => m.m).join(",");
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h.toString(36);
  }
  function read() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; }
  }
  function write(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* ignore */ } }
  const id = (course, key) => course + "|" + key;

  /* Start tracking any lines of this course that are not tracked yet (pool: [{ line }]) */
  function seed(course, pool, now) {
    now = now == null ? Date.now() : now;
    const d = read();
    let fresh = 0;
    (pool || []).forEach(v => {
      const k = id(course, lineKey(v.line));
      if (d[k]) return;
      d[k] = { c: course, s: 0, due: now + DAY * (1 + Math.floor(fresh / NEW_PER_DAY)), n: 0, l: 0, t: 0 };
      fresh++;
    });
    if (fresh) write(d);
    return fresh;
  }

  /* Record how a line went. ok = played it through without a miss. */
  function grade(course, key, ok, now) {
    now = now == null ? Date.now() : now;
    const d = read(), k = id(course, key);
    const e = d[k] || { c: course, s: 0, due: now, n: 0, l: 0, t: 0 };
    if (ok) {
      e.due = now + STEPS[Math.min(e.s, STEPS.length - 1)] * DAY;
      e.s = Math.min(e.s + 1, STEPS.length);
    } else {
      e.s = Math.max(0, e.s - 2);
      e.l = (e.l || 0) + 1;
      e.due = now + RETRY;
    }
    e.n = (e.n || 0) + 1; e.t = now;
    d[k] = e;
    write(d);
    return e;
  }

  /* Lines due now, most overdue first: [{ course, key, due, s }] */
  function dueList(now) {
    now = now == null ? Date.now() : now;
    const d = read(), out = [];
    Object.keys(d).forEach(k => {
      const e = d[k];
      if (e && e.due <= now) out.push({ course: e.c, key: k.slice(k.indexOf("|") + 1), due: e.due, s: e.s });
    });
    return out.sort((a, b) => a.due - b.due);
  }

  /* Totals for the Practice page */
  function stats(now) {
    now = now == null ? Date.now() : now;
    const d = read(), r = { total: 0, due: 0, fresh: 0, learning: 0, solid: 0, mastered: 0, next: 0 };
    Object.keys(d).forEach(k => {
      const e = d[k];
      if (!e) return;
      r.total++;
      if (e.due <= now) r.due++; else if (!r.next || e.due < r.next) r.next = e.due;
      if (e.s === 0) r.fresh++; else if (e.s <= 3) r.learning++; else if (e.s <= 5) r.solid++; else r.mastered++;
    });
    return r;
  }

  /* "tomorrow", "in 3 days" ... for the next review */
  function when(ts, now) {
    now = now == null ? Date.now() : now;
    const diff = ts - now;
    if (diff <= 0) return "now";
    if (diff < DAY) return diff < 2 * HOUR ? "in under 2 hours" : "in " + Math.round(diff / HOUR) + " hours";
    const days = Math.round(diff / DAY);
    return days === 1 ? "tomorrow" : "in " + days + " days";
  }

  globalThis.KnightlySRS = { lineKey, seed, grade, dueList, stats, when, STEPS };
})();
