"use strict";
/* Checks tools/ideas/<id>.js. node tools/ideas-lint.js <id> [<id> ...]   or   --all
   Every key must be a real position in the built course. Notes are flagged when they make claims that need an engine
   check (winning, losing, best, forced...), are too long or too short, or break the house style. */
const fs = require("fs"), path = require("path");
const stub = () => new Proxy(function () {}, { get: () => stub(), apply: () => stub() });
global.document = stub(); global.window = globalThis; globalThis.COURSE_DATA = {};
const ROOT = path.join(__dirname, "..");
let ids = process.argv.slice(2);
if (ids[0] === "--all") ids = fs.readdirSync(path.join(__dirname, "ideas")).map(f => f.replace(/\.js$/, ""));
const FLAG = /\b(wins?|winning|won|loses?|losing|lost|best move|the best|only move|forced|refut\w+|crushing|decisive|mate in|checkmates?|blunder\w*|mistake|winning|equal|equalis\w+|equaliz\w+|advantage|better for|worse for|trap|traps|plus\b|\+\/|=\/)/i;
let bad = 0, flagged = 0;
for (const id of ids) {
  const file = path.join(__dirname, "ideas", id + ".js");
  if (!fs.existsSync(file)) { console.log(id + ": no ideas file"); bad++; continue; }
  eval(fs.readFileSync(path.join(ROOT, "course-" + id + ".js"), "utf8"));
  const D = COURSE_DATA[id], nodes = new Set();
  for (const ch of D.chapters) for (const L of ch.lessons) for (const r of L.runs) { const s = []; r.line.forEach(m => { s.push(m.san.replace(/[+#]/g, "")); nodes.add(s.join(" ")); }); }
  const ideas = require(file); let n = 0;
  for (const [k, v] of Object.entries(ideas)) {
    n++;
    const key = k.trim().split(/\s+/).map(s => s.replace(/[+#]/g, "")).join(" ");
    if (!nodes.has(key)) { console.log(id + ": NOT A POSITION IN THE COURSE: " + k); bad++; }
    const first = v.split(/(?<=[.!?])\s/)[0];
    if (v.length < 40) { console.log(id + ": too short [" + k + "]"); bad++; }
    if (first.length > 190) { console.log(id + ": first sentence too long (" + first.length + ") [" + k + "]"); bad++; }
    if (v.length > 520) { console.log(id + ": too long (" + v.length + ") [" + k + "]"); bad++; }
    if (/(\bWe\b|\bwe\b|\bI\b)/.test(v)) { console.log(id + ": uses we/I [" + k + "]"); bad++; }
    if (/[–—]/.test(v)) { console.log(id + ": dash character [" + k + "]"); bad++; }
    const m = v.match(FLAG);
    if (m) { console.log(id + ": CHECK CLAIM '" + m[0] + "' [" + k.split(" ").slice(-4).join(" ") + "] " + v.slice(0, 110)); flagged++; }
  }
  console.log(id + ": " + n + " notes");
}
console.log(bad ? "PROBLEMS: " + bad : "No structural problems", "|", flagged, "notes flagged for an engine check");
process.exit(bad ? 1 : 0);
