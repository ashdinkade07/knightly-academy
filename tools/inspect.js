"use strict";
/* Look at a position in a built course, with Stockfish's opinion.
   node tools/inspect.js <courseId> "<moves so far, e.g. e4 e5 Nf3>" [depth]
   Prints the board, the FEN, Stockfish's score (from White's point of view) and its best move, and
   the legal replies the course plays here. Use it to check any concrete claim before putting it in a note. */
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const [id, pathArg, depthArg] = process.argv.slice(2);
if (!id) { console.log("usage: node tools/inspect.js <courseId> \"<moves>\" [depth]"); process.exit(1); }
globalThis.COURSE_DATA = {};
const stub = () => new Proxy(function () {}, { get: () => stub(), apply: () => stub() });
global.document = stub(); global.window = globalThis;
eval(fs.readFileSync(path.join(__dirname, "..", "course-" + id + ".js"), "utf8"));
const D = COURSE_DATA[id], want = (pathArg || "").trim().split(/\s+/).filter(Boolean).map(s => s.replace(/[+#]/g, ""));
let found = null; const next = new Set();
for (const ch of D.chapters) for (const L of ch.lessons) for (const r of L.runs) {
  const sans = r.line.map(m => m.san.replace(/[+#]/g, ""));
  if (want.every((s, i) => sans[i] === s) && sans.length >= want.length) {
    if (!found) found = r.line.slice(0, want.length).map(m => m.m);
    if (sans[want.length]) next.add(sans[want.length]);
  }
}
if (!found) { console.log("That move sequence is not in this course."); process.exit(1); }
const depth = +depthArg || 16;
const input = "uci\nisready\nposition startpos" + (found.length ? " moves " + found.join(" ") : "") + "\nd\ngo depth " + depth + "\n";
/* Stockfish must be left running until it has answered "bestmove"; quitting straight after "go" cuts the search to nothing. */
const { spawn } = require("child_process");
const sf = spawn(process.env.STOCKFISH || "stockfish", [], { stdio: ["pipe", "pipe", "inherit"] });
let out = "";
const timer = setTimeout(() => { sf.kill(); }, 90000);
sf.stdout.on("data", d => { out += d; if (/bestmove/.test(out)) { sf.stdin.write("quit\n"); } });
sf.on("close", () => { clearTimeout(timer); report(out); });
sf.stdin.write(input);
function report(out) {
const board = out.split("\n").filter(l => /^ [|+]|^\s*[|+]|^ *\d? *\|/.test(l) || l.startsWith("+") || l.startsWith(" +") || l.includes("|")).join("\n");
console.log(board);
const fen = (out.match(/Fen: (.*)/) || [])[1]; console.log("FEN:", fen);
const info = out.split("\n").filter(l => l.startsWith("info depth " + depth + " ") && l.includes(" pv "))[0] || out.split("\n").filter(l => l.startsWith("info depth") && l.includes(" pv ")).pop() || "";
const sc = (info.match(/score (cp|mate) (-?\d+)/) || []);
const white = (fen || "").split(" ")[1] === "w" ? 1 : -1;
if (sc[1] === "cp") console.log("Score (White's view): " + (white * sc[2] / 100).toFixed(2) + " pawns at depth " + depth);
else if (sc[1] === "mate") console.log("Mate in " + Math.abs(sc[2]) + " for " + ((white * sc[2]) > 0 ? "White" : "Black"));
console.log("Best move:", (out.match(/bestmove (\S+)/) || [])[1]);
console.log("Course continues with:", [...next].join(", ") || "(end of line)");
}
