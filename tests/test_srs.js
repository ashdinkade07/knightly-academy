"use strict";
const fs = require("fs"), vm = require("vm");
const store = {};
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
vm.runInThisContext(fs.readFileSync(__dirname + "/../srs.js", "utf8"));
const S = globalThis.KnightlySRS, DAY = 86400000, HOUR = 3600000;
let p = 0, f = 0;
const ok = (c, m) => { c ? p++ : (f++, console.log("FAIL:", m)); };
const T0 = 1e12;
const mkLine = n => [{ m: "e2e4" }, { m: "e7e5" }, { m: "g1f" + n }];

// keys are stable and differ per line
ok(S.lineKey(mkLine(1)) === S.lineKey(mkLine(1)), "line key is stable");
ok(S.lineKey(mkLine(1)) !== S.lineKey(mkLine(2)), "different lines get different keys");

// seeding: new lines are spread, 8 per day starting tomorrow, and seeding twice adds nothing
const pool = []; for (let i = 0; i < 20; i++) pool.push({ line: mkLine(i) });
ok(S.seed("italian", pool, T0) === 20, "seeds 20 new lines");
ok(S.seed("italian", pool, T0) === 0, "seeding again adds nothing");
ok(S.dueList(T0).length === 0, "nothing due on the day they are first seen");
ok(S.dueList(T0 + DAY).length === 8, "8 lines due after one day");
ok(S.dueList(T0 + 2 * DAY).length === 16, "16 lines due after two days");
ok(S.dueList(T0 + 3 * DAY).length === 20, "all 20 due after three days");
let st = S.stats(T0 + DAY);
ok(st.total === 20 && st.due === 8 && st.fresh === 20, "stats count total, due and new");
ok(S.when(T0 + 3 * DAY, T0) === "in 3 days" && S.when(T0 + DAY, T0) === "tomorrow" && S.when(T0 - 1, T0) === "now", "when() wording");

// grading: clean runs climb the ladder 1,2,4,8 days
const key = S.lineKey(mkLine(0));
let e = S.grade("italian", key, true, T0 + DAY);
ok(e.s === 1 && e.due === T0 + DAY + 1 * DAY, "first clean run: next review in 1 day");
e = S.grade("italian", key, true, T0 + 2 * DAY);
ok(e.s === 2 && e.due === T0 + 2 * DAY + 2 * DAY, "second clean run: 2 days");
e = S.grade("italian", key, true, T0 + 4 * DAY);
ok(e.s === 3 && e.due === T0 + 4 * DAY + 4 * DAY, "third clean run: 4 days");
e = S.grade("italian", key, true, T0 + 8 * DAY);
ok(e.s === 4 && e.due === T0 + 8 * DAY + 8 * DAY, "fourth clean run: 8 days");
// a miss drops two stages and brings it back in four hours
e = S.grade("italian", key, false, T0 + 16 * DAY);
ok(e.s === 2 && e.due === T0 + 16 * DAY + 4 * HOUR && e.l === 1, "a miss drops two stages, due in 4 hours, lapse counted");
// the ladder tops out
for (let i = 0; i < 12; i++) e = S.grade("italian", key, true, T0 + (20 + i) * DAY);
ok(e.s === S.STEPS.length && e.due === T0 + 31 * DAY + 128 * DAY, "ladder stops at 128 days");
// a miss on a new line never goes below stage 0
const k2 = S.lineKey(mkLine(5));
e = S.grade("italian", k2, false, T0 + DAY);
ok(e.s === 0, "stage never below 0");

// due list is sorted most overdue first and carries the course
const dl = S.dueList(T0 + 10 * DAY);
ok(dl.every((x, i) => i === 0 || dl[i - 1].due <= x.due), "due list sorted by due date");
ok(dl.every(x => x.course === "italian" && typeof x.key === "string"), "due list entries carry course and key");
// grading a line that was never seeded starts tracking it
S.grade("vienna", "abc", true, T0);
ok(S.stats(T0).total === 21, "grading an unseen line adds it");
// mastery buckets
st = S.stats(T0 + 1000 * DAY);
ok(st.fresh + st.learning + st.solid + st.mastered === st.total, "buckets add up to the total");
console.log(p + " passed, " + f + " failed");
