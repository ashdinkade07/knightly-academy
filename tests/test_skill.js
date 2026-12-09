/* Checks every skill course (skill-*.js): the data is well formed and every line is legal, then plays each
   puzzle through the real player (skill.js) with a fake page: wrong moves are refused, the line solves the
   puzzle, progress and XP are saved. Usage: node tests/test_skill.js */
const fs = require("fs"), vm = require("vm");
const dir = __dirname + "/../";
function mk() {
  const e = { children: [], style: {}, dataset: {}, handlers: {}, attrs: {}, _cls: new Set(), _t: "", hidden: false, disabled: false,
    classList: { add(c) { e._cls.add(c); }, remove(c) { e._cls.delete(c); }, toggle(c, on) { on ? e._cls.add(c) : e._cls.delete(c); }, contains(c) { return e._cls.has(c); } },
    append(...a) { e.children.push(...a); }, appendChild(a) { e.children.push(a); return a; }, remove() {}, focus() {},
    addEventListener(t, f) { e.handlers[t] = f; }, setAttribute(k, v) { e.attrs[k] = v; }, getAttribute(k) { return e.attrs[k]; },
    setPointerCapture() {}, releasePointerCapture() {}, scrollIntoView() {}, getBoundingClientRect() { return { left: 0, top: 0, width: 400, height: 400 }; },
    cloneNode() { return mk(); }, replaceWith(n) { ids.board = n; }, querySelector() { return mk(); }, querySelectorAll() { return []; },
    set textContent(v) { e.children = []; e._t = String(v); }, get textContent() { return e._t; }, set innerHTML(v) {},
    set className(v) { e._cls = new Set(String(v).split(" ")); }, get className() { return [...e._cls].join(" "); } };
  return e;
}
let ids = {};
global.document = { getElementById: i => ids[i] || (ids[i] = mk()), createElement: () => mk(), createElementNS: () => mk(), createTextNode: s => ({ _t: s }), querySelectorAll: () => [], body: mk(), title: "" };
let timers = [];
global.setTimeout = f => { timers.push(f); return timers.length; }; global.clearTimeout = () => {};
const flush = () => { let n = 0; while (timers.length && n++ < 3000) timers.shift()(); };
global.localStorage = { _d: {}, getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } };
global.window = globalThis;
for (const f of ["pieces.js", "board.js"]) vm.runInThisContext(fs.readFileSync(dir + f, "utf8"));
const RealBoard = ChessBoard;
let current = null;
globalThis.ChessBoard = function (el, opts) { const b = new RealBoard(el, opts); current = b; return b; };
Object.assign(globalThis.ChessBoard, RealBoard);
globalThis.ChessBoard.prototype = RealBoard.prototype;

let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log("FAIL:", m)); };
const FILES = "abcdefgh";
const files = fs.readdirSync(dir).filter(f => /^skill-[a-z0-9-]+\.js$/.test(f));
ok(files.length > 0, "no skill courses found");

for (const f of files) {
  const id = f.slice(6, -3);
  vm.runInThisContext(fs.readFileSync(dir + f, "utf8"));
  const D = SKILL_DATA[id];
  ok(D && D.id === id && D.title && D.blurb && D.chapters.length, id + ": header");
  const seen = new Set();
  /* data: every line legal, alternating sides, last student move accepted, mates end in mate */
  for (const ch of D.chapters) {
    ok(ch.title && ch.intro && ch.puzzles.length, id + "/" + ch.id + ": chapter text");
    for (const p of ch.puzzles) {
      ok(!seen.has(p.id), id + ": duplicate puzzle id " + p.id); seen.add(p.id);
      ok(p.title && p.text && p.why && p.hints && p.hints.length >= 3, p.id + ": words");
      ok(["mate", "win", "draw"].includes(p.goal), p.id + ": goal");
      const b = new RealBoard(mk(), { flipTurn: true }); b.setPosition(p.fen);
      const side = b.turn;
      let msg = "";
      p.steps.forEach((s, i) => {
        const from = s.uci.slice(0, 2), to = s.uci.slice(2, 4), r = 8 - +from[1], c = FILES.indexOf(from[0]);
        if ((b.turn === side) !== (i % 2 === 0)) msg += " wrong side at " + i;
        if (!ChessBoard.legalMoves(b.grid, r, c, b.state()).includes(to)) msg += " illegal " + s.uci;
        if (i % 2 === 0 && !(s.accept || []).includes(s.uci)) msg += " own move not in accept " + s.uci;
        b.move(from, to, s.uci[4] || undefined);
      });
      ok(!msg, p.id + ":" + msg);
      ok(p.steps.length % 2 === 1, p.id + ": the student plays the last move");
      if (p.goal === "mate") ok(b.status().over === "checkmate", p.id + ": ends in mate");
      ok(b.status().over !== "stalemate", p.id + ": no stalemate");
    }
  }

  /* the player */
  ids = {}; timers = []; localStorage._d = { "knightly-xp": "0" };
  global.location = { search: "?c=" + id };
  vm.runInThisContext(fs.readFileSync(dir + "skill.js", "utf8"));
  ok(ids["course-title"].textContent === D.title, id + ": title shown");
  ok(ids["btn-continue"].textContent === "Start", id + ": start button");
  let solved = 0, total = 0;
  D.chapters.forEach((ch, ci) => {
    ids["chapter-cards"].children[ci].children[0].handlers.click();
    ch.puzzles.forEach((p, pi) => {
      total++;
      ok(ids["step-title"].textContent === p.title, p.id + ": puzzle shown (" + ids["step-title"].textContent + ")");
      /* a wrong move is refused */
      const legal = [];
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const pc = current.grid[r][c];
        if (pc && (pc === pc.toUpperCase()) === (current.turn === "w"))
          for (const to of ChessBoard.legalMoves(current.grid, r, c, current.state())) legal.push(FILES[c] + (8 - r) + to);
      }
      const wrong = legal.find(u => !(p.steps[0].accept || []).includes(u) && u !== p.steps[0].uci.slice(0, 4));
      if (wrong) {
        const before = JSON.stringify(current.grid);
        current.commit(wrong.slice(0, 2), wrong.slice(2, 4), null);
        ok(JSON.stringify(current.grid) === before, p.id + ": wrong move " + wrong + " refused");
        ok(/Not quite|also works/.test(ids["step-status"].textContent), p.id + ": wrong-move message");
      }
      /* play the line */
      for (let i = 0; i < p.steps.length; i += 2) {
        const s = p.steps[i];
        current.commit(s.uci.slice(0, 2), s.uci.slice(2, 4), s.uci[4] || null);
        flush();
      }
      if (ids["btn-next"].disabled === false && !ids["step-why"].hidden) solved++;
      else console.log("FAIL:", p.id, "not solved:", ids["step-status"].textContent);
      ids["btn-next"].handlers.click();
    });
    ok(ids["chapter-done"].hidden === false, id + "/" + ch.id + ": chapter complete screen");
  });
  ok(solved === total, id + ": solved " + solved + " of " + total);
  const saved = JSON.parse(localStorage._d["knightly-skill-" + id]);
  ok(saved.done.length === total, id + ": progress saved (" + saved.done.length + ")");
  ok(+localStorage._d["knightly-xp"] === total * 10, id + ": XP " + localStorage._d["knightly-xp"]);
  console.log(id + ": " + D.chapters.length + " chapters, " + total + " puzzles");
}
console.log(pass + " passed, " + fail + " failed");
