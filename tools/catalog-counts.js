// Usage: node tools/catalog-counts.js
// Sets "lessons" in app.js to the number of studies in each linked course (same rule as course.js),
// and to the number of puzzles in each linked skill course.
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
globalThis.COURSE_DATA = {};
const stub = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : stub(), apply: () => stub() });
global.document = stub(); global.window = globalThis;
for (const f of fs.readdirSync(ROOT).filter(f => /^course-.*\.js$/.test(f))) {
  try { eval(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (e) { console.log("load fail", f, e.message); }
}
const count = c => c.chapters.reduce((a, ch) => a + (ch.studies ? ch.studies.length :
  ch.lessons.reduce((b, L) => b + new Set((L.runs || []).map(r => r.branch)).size, 0)), 0);
let src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8"), changed = 0;
src = src.replace(/(?:chapters: \d+, )?lessons: (\d+), course: "course\.html\?c=([a-z0-9-]+)"/g, (all, n, id) => {
  const c = COURSE_DATA[id];
  if (!c) { console.log("no course data for", id); return all; }
  const k = count(c);
  if (k !== +n) { changed++; console.log(id.padEnd(24), n, "->", k); }
  return 'chapters: ' + c.chapters.length + ', lessons: ' + k + ', course: "course.html?c=' + id + '"';
});
/* skill courses: one lesson per puzzle */
src = src.replace(/(?:chapters: \d+, )?lessons: (\d+), lesson: "skill\.html\?c=([a-z0-9-]+)"/g, (all, n, id) => {
  const f = path.join(ROOT, "skill-" + id + ".js");
  if (!fs.existsSync(f)) { console.log("no skill data for", id); return all; }
  require(f);
  const k = globalThis.SKILL_DATA[id].chapters.reduce((a, ch) => a + ch.puzzles.length, 0);
  if (k !== +n) { changed++; console.log(id.padEnd(24), n, "->", k); }
  return 'chapters: ' + SKILL_DATA[id].chapters.length + ', lessons: ' + k + ', lesson: "skill.html?c=' + id + '"';
});
fs.writeFileSync(path.join(ROOT, "app.js"), src);
console.log(changed + " counts changed");
