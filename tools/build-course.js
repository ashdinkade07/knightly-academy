"use strict";
/* Builds course-<id>.js from tools/specs/<id>.js.
   A spec holds the PGN from a video (with variations), the side the student plays,
   and explanation notes keyed by the moves played so far ("e4 e5 Nc3").
   Usage: node tools/build-course.js <id> [more ids]   or   node tools/build-course.js --all */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");

/* ---------- load the board rules in node ---------- */
function stub() { const e = { style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }, append() {}, remove() {}, addEventListener() {}, setAttribute() {}, getBoundingClientRect() { return { left: 0, top: 0, width: 400, height: 400 }; }, set textContent(v) {}, set className(v) {} }; return e; }
global.document = { createElement: stub, createElementNS: stub, getElementById: stub };
global.window = {}; global.setTimeout = () => 0;
for (const f of ["pieces.js", "board.js"]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), "utf8"));
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const FILES = "abcdefgh";

const clean = san => san.replace(/[+#!?]/g, "");
function resolve(sans, label) {
  const b = new ChessBoard(stub(), { flipTurn: true }); b.setPosition(START);
  return sans.map((san, i) => {
    const white = i % 2 === 0, c0 = clean(san);
    let from, to, promo = "", piece;
    if (c0 === "O-O" || c0 === "O-O-O") { const rank = white ? "1" : "8"; from = "e" + rank; to = (c0 === "O-O" ? "g" : "c") + rank; piece = "K"; }
    else {
      const m = c0.match(/^([NBRQK])?([a-h])?([1-8])?x?([a-h][1-8])(=?[NBRQ])?$/);
      if (!m) throw new Error(label + ": cannot read move '" + san + "' at ply " + i);
      piece = m[1] || "P"; to = m[4]; promo = m[5] ? m[5].replace("=", "").toLowerCase() : "";
      const cands = [];
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const p = b.grid[r][c]; if (!p || (p === p.toUpperCase()) !== white || p.toUpperCase() !== piece) continue;
        const sq = FILES[c] + (8 - r);
        if (m[2] && m[2] !== sq[0]) continue; if (m[3] && m[3] !== sq[1]) continue;
        if (ChessBoard.legalMoves(b.grid, r, c, b.state()).includes(to)) cands.push(sq);
      }
      if (cands.length !== 1) throw new Error(label + ": move " + (Math.floor(i / 2) + 1) + (white ? "." : "...") + san + " is " + (cands.length ? "ambiguous" : "illegal") + " in " + sans.slice(0, i + 1).join(" "));
      from = cands[0];
    }
    const captured = !!b.grid[8 - +to[1]][FILES.indexOf(to[0])] || (piece === "P" && from[0] !== to[0]);
    b.move(from, to, promo || undefined);
    return { m: from + to + promo, san: san.replace(/[!?]/g, ""), piece: piece, capture: captured, check: /[+#]/.test(san), mate: /#/.test(san), castle: c0.startsWith("O-O") ? c0 : "" };
  });
}

/* ---------- PGN with variations -> tree ---------- */
function parsePgn(text) {
  text = text.replace(/\{[^}]*\}/g, " ").replace(/\$\d+/g, " ").replace(/\d+\.(\.\.)?/g, " ").replace(/(\*|1-0|0-1|1\/2-1\/2)\s*$/, " ");
  const toks = text.replace(/\(/g, " ( ").replace(/\)/g, " ) ").split(/\s+/).filter(Boolean);
  const root = { san: null, kids: [] };
  let parent = root, last = null, lastParent = null; const stack = [];
  for (const t of toks) {
    if (t === "(") { stack.push({ parent, last, lastParent }); parent = lastParent; last = null; continue; }
    if (t === ")") { const s = stack.pop(); parent = s.parent; last = s.last; lastParent = s.lastParent; continue; }
    if (t === "*" || /^\.+$/.test(t)) continue;
    let node = parent.kids.find(k => clean(k.san) === clean(t));
    if (!node) { node = { san: t, kids: [] }; parent.kids.push(node); }
    lastParent = parent; last = node; parent = node;
  }
  return root;
}
function leaves(node, prefix, out) {
  out = out || []; prefix = prefix || [];
  const here = node.san ? prefix.concat([node.san]) : prefix;
  if (!node.kids.length) out.push(here); else node.kids.forEach(k => leaves(k, here, out));
  return out;
}

/* The course's lines as SAN arrays: the PGN's variations, the extra lines, and lines from game data */
function specLines(spec, gameData) {
  let all = leaves(parsePgn(spec.pgn));
  if (spec.extraLines) all = all.concat(spec.extraLines.map(s => s.trim().split(/\s+/)));
  if (gameData) all = all.concat(gameData.lines.map(s => s.trim().split(/\s+/)));
  /* a line that is only the start of another line adds nothing */
  all = all.filter((a, i) => !all.some((b, j) => j !== i && b.length > a.length && a.every((x, k) => clean(x) === clean(b[k]))));
  all = all.filter((a, i) => all.findIndex(b => b.length === a.length && a.every((x, k) => clean(x) === clean(b[k]))) === i);
  return all;
}
/* Game data for a course: <id>.tree.json (a course grown from master games by tree-from-games.js)
   and <id>.json (extra lines from extend-from-games.js). Earlier files win on notes and names. */
function readGameData(id) {
  const parts = [id + ".tree.json", id + ".json"].map(f => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, "data", f), "utf8")); } catch (e) { return null; } }).filter(Boolean);
  if (!parts.length) return null;
  const out = { source: parts[parts.length - 1].source, lines: [], notes: {}, names: {} };
  parts.forEach(p => {
    out.lines.push(...p.lines);
    Object.entries(p.notes || {}).forEach(([k, v]) => { if (!out.notes[k]) out.notes[k] = v; });
    Object.entries(p.names || {}).forEach(([k, v]) => { if (!out.names[k]) out.names[k] = v; });
  });
  return out;
}

/* ---------- words ---------- */
const PIECE = { N: "knight", B: "bishop", R: "rook", Q: "queen", K: "king", P: "pawn" };
const fmt = (i, san) => (Math.floor(i / 2) + 1) + (i % 2 === 0 ? "." : "...") + san;
const keyOf = sans => sans.map(clean).join(" ");
function describe(mv) {
  const to = mv.m.slice(2, 4);
  if (mv.castle === "O-O") return "Castle kingside to bring your king to safety.";
  if (mv.castle === "O-O-O") return "Castle queenside. Your rook comes to the centre.";
  const p = PIECE[mv.piece];
  let s;
  if (mv.capture) s = "Capture on " + to + " with the " + p + ".";
  else if (mv.piece === "P") s = "Push the " + mv.m[0] + "-pawn to " + to + ".";
  else if (mv.piece === "K") s = "Move the king to " + to + ".";
  else s = "Bring the " + p + " to " + to + ".";
  if (mv.mate) s += " It is checkmate!"; else if (mv.check) s += " It comes with check.";
  return s;
}

function build(spec, opts) {
  const SIDE = spec.side === "black" ? 1 : 0, ME = SIDE ? "Black" : "White", OPP = SIDE ? "White" : "Black";
  const mine = i => i % 2 === SIDE;
  const norm = o => { const r = {}; Object.keys(o || {}).forEach(k => { r[k.trim().split(/\s+/).map(clean).join(" ")] = o[k]; }); return r; };
  const notes = norm(spec.notes), names = norm(spec.names), sanNotes = norm(spec.sanNotes);
  spec.chapterIntro = norm(spec.chapterIntro); spec.summaries = norm(spec.summaries);
  /* lines from master games (tools/extend-from-games.js); the spec's own notes and names win */
  const gameData = spec.useGameData === false ? null : readGameData(spec.id);
  if (gameData) {
    Object.entries(norm(gameData.notes)).forEach(([k, v]) => {
      if (notes[k]) return;
      /* on your own moves, the course's explanation of the move replaces the generic first sentence;
         the game numbers stay */
      const ws = k.split(" "), own = sanNotes[ws[ws.length - 1]];
      const at = v.search(/ (Masters|Players) (play|choose) /);
      notes[k] = own && mine(ws.length - 1) && at > 0 ? own + v.slice(at) : v;
    });
    Object.entries(norm(gameData.names)).forEach(([k, v]) => { if (!names[k]) names[k] = v; });
  }
  /* Idea notes (tools/ideas/<id>.js): why each move is played. They go first, then the game numbers follow.
     The spec's own notes win. */
  const ideasFile = path.join(__dirname, "ideas", spec.id + ".js");
  if (fs.existsSync(ideasFile)) {
    const ownKeys = new Set(Object.keys(norm(spec.notes)));
    Object.entries(norm(require(ideasFile))).forEach(([k, idea]) => {
      if (ownKeys.has(k)) return;
      const ws = k.split(" "), g = notes[k] || "";
      const at = g.search(/ (Masters|Players) (play|choose) /);
      const stats = mine(ws.length - 1) ? (at > 0 ? g.slice(at + 1) : "") : g;   // on the opponent's moves the whole game note is numbers
      notes[k] = (idea + (stats ? " " + stats : "")).trim();
    });
  }
  let all = specLines(spec, gameData);
  /* resolve every leaf line */
  const lines = all.map((sans, i) => ({ sans: sans, mv: resolve(sans, spec.id + " line " + (i + 1)) }));
  /* build a trie of the resolved lines so shared moves are shared */
  const trie = { kids: [], leafs: [] };
  lines.forEach((L, li) => {
    let n = trie;
    L.sans.forEach((s, i) => { let k = n.kids.find(x => clean(x.san) === clean(s)); if (!k) { k = { san: s, kids: [], leafs: [], ply: i }; n.kids.push(k); } n = k; });
    (function mark(t, d) { t.leafs.push(li); })(n);
  });
  (function up(n) { n.kids.forEach(up); n.all = n.leafs.concat(...n.kids.map(k => k.all)); })(trie);
  /* the ply where a leaf splits from its nearest neighbour */
  const branchPly = lines.map(() => 0), forks = lines.map(() => []);
  (function walk(n, depth) { if (n.kids.length > 1 || (n.kids.length && n.leafs.length)) n.all.forEach(li => { branchPly[li] = Math.max(branchPly[li], depth); forks[li].push(depth); }); n.kids.forEach(k => walk(k, depth + 1)); })(trie, 0);
  /* drop lines where the student never moves after the split (the video only mentions them) */
  const dropped = [];
  const keep = lines.map((L, li) => { const ok = L.mv.some((_, i) => i >= branchPly[li] && mine(i)); if (!ok) dropped.push(L.sans.join(" ")); return ok; });
  const prune = n => { n.leafs = n.leafs.filter(li => keep[li]); n.kids.forEach(prune); n.kids = n.kids.filter(k => k.all.some(li => keep[li])); n.all = n.all.filter(li => keep[li]); };
  prune(trie);

  const MAXRUNS = spec.maxRuns || 4;
  const pathOf = n => n.path;
  (function setPath(n, p) { n.path = p; n.kids.forEach(k => setPath(k, p.concat([k.san]))); })(trie, []);
  const nextSplit = n => { while (n.kids.length === 1 && !n.leafs.length) n = n.kids[0]; return n; };
  /* studies: split a subtree until each part has at most MAXRUNS lines */
  function studiesOf(n, force) {
    if (n.all.length <= 1 || (!force && n.all.length <= MAXRUNS)) return [n];
    const s = nextSplit(n);
    if (s.kids.length < 1) return [n];
    const parts = [];
    if (s.leafs.length) parts.push({ path: s.path, all: s.leafs.slice(), kids: [], leafs: s.leafs.slice(), ply: s.ply, stub: true });
    s.kids.forEach(k => parts.push(...studiesOf(k)));
    return parts;
  }
  /* chapters: the subtrees at the first split, small ones merged into "Other tries" */
  const top = nextSplit(trie);
  let chapterRoots = top.kids.length ? top.kids.slice() : [top];
  if (spec.chapterRoots) {   /* optional: start chapters at the given move paths */
    const want = new Set(spec.chapterRoots.map(x => x.trim().split(/\s+/).map(clean).join(" ")));
    const hasRoot = n => want.has(keyOf(n.path)) || n.kids.some(hasRoot);
    const collect = n => (want.has(keyOf(n.path)) || !hasRoot(n)) ? [n] : [].concat(n.leafs.length ? [{ path: n.path, all: n.leafs.slice(), kids: [], leafs: n.leafs.slice(), ply: n.ply, stub: true }] : [], ...n.kids.map(collect));
    chapterRoots = [].concat(...(top.kids.length ? top.kids : [top]).map(collect));
    spec.chapterRoots.forEach(x => { if (!chapterRoots.some(r => keyOf(r.path) === x.trim().split(/\s+/).map(clean).join(" "))) throw new Error(spec.id + ": chapter root not found: " + x); });
  }
  if (spec.chapterAt) {   /* optional: split chapters at a deeper ply for the main line */
    chapterRoots = [];
    const go = n => { if (n.path.length >= spec.chapterAt || !n.kids.length) { chapterRoots.push(n); return; } n.kids.forEach(go); };
    top.kids.forEach(go);
  }
  let groups = chapterRoots.map(r => ({ roots: [r] }));
  /* chapters with a single line are merged into one "Other tries" chapter */
  const singles = groups.filter(g => g.roots.every(r => r.all.length === 1));
  if (singles.length >= 2 && groups.length - singles.length >= 1) {
    const at = groups.indexOf(singles[0]);
    groups = groups.filter(g => singles.indexOf(g) === -1);
    groups.splice(Math.min(at, groups.length), 0, { roots: [].concat(...singles.map(g => g.roots)), other: true });
  }
  const maxCh = spec.maxChapters || 6;
  if (groups.length > maxCh) {
    groups.sort((a, b) => b.roots[0].all.length - a.roots[0].all.length);
    const big = groups.slice(0, maxCh - 1), small = groups.slice(maxCh - 1);
    groups = big.concat([{ roots: [].concat(...small.map(g => g.roots)), other: true }]);
    groups.sort((a, b) => chapterRoots.indexOf(a.roots[0]) - chapterRoots.indexOf(b.roots[0]));
  }

  const LINES = []; const lineRef = new Map();
  const W = (mv, i, sans) => {
    const key = keyOf(sans.slice(0, i + 1));
    const n = notes[key] || sanNotes[clean(mv.san)];
    const first = n ? n.split(/(?<=\.)\s/)[0] : describe(mv);
    const o = { m: mv.m, san: mv.san, note: first, hint: "Move the highlighted piece." };
    if (n && n !== first) o.full = n;               // the whole note, for the course explorer
    return o;
  };
  function lineFor(li) {
    if (lineRef.has(li)) return lineRef.get(li);
    const L = lines[li];
    const arr = L.mv.map((mv, i) => mine(i) ? W(mv, i, L.sans) : { m: mv.m, san: mv.san, note: notes[keyOf(L.sans.slice(0, i + 1))] || "" });
    LINES.push(arr); lineRef.set(li, LINES.length - 1); return LINES.length - 1;
  }
  const nameFor = (p, fallback) => names[keyOf(p)] || fallback;
  const autoName = (p) => { const i = p.length - 1; return (mine(i) ? "You play " : OPP + " plays ") + fmt(i, p[i]); };
  const runTitle = (li, from, to) => { const s = lines[li].sans; let best = null; for (let k = s.length; k > 0; k--) if (names[keyOf(s.slice(0, k))] && k > from) { best = names[keyOf(s.slice(0, k))]; break; } return best || s.slice(from, Math.max(from + 3, Math.min(to + 2, from + 6))).map((x, j) => fmt(from + j, x)).join(" "); };
  /* a variation's name starts at its first fork inside the study (so the moves that tell it from its siblings are shown) */
  const titleFor = (li, divPly) => {
    const inside = forks[li].filter(d => d > divPly).sort((a, b) => a - b);
    const from = inside.length ? inside[0] : Math.max(branchPly[li], divPly);
    return runTitle(li, from, inside.length ? inside[inside.length - 1] : from);
  };

  let firstStudy = true, chNo = 0;
  const chapters = groups.map(g => {
    chNo++;
    const chId = spec.id + "c" + chNo;
    const rootPath = g.roots[0].path;
    const title = g.other ? (spec.otherTitle || "Other tries") : nameFor(rootPath, autoName(rootPath));
    let studies = [];
    g.roots.forEach(r => studies.push(...studiesOf(r, spec.splitStudies !== false)));
    const lessons = studies.map((st, si) => {
      const stPath = st.path, divPly = stPath.length - 1;
      const sTitle = st.stub ? "Main idea" : nameFor(stPath, autoName(stPath));
      const runs = st.all.map(li => ({ branch: sTitle, title: titleFor(li, divPly), prelude: Math.max(0, Math.min(divPly, branchPly[li]) - (spec.lead || 6)), line: lineFor(li) }));
      /* two variations with the same name: add the first move where they part */
      const titles0 = runs.map(r => r.title);
      st.all.forEach((li, a) => {
        const same = st.all.filter((lj, b) => b !== a && titles0[b] === titles0[a]);
        if (!same.length) return;
        let d = Infinity;
        same.forEach(lj => { let k = 0; const x = lines[li].sans, y = lines[lj].sans; while (k < x.length && k < y.length && x[k] === y[k]) k++; d = Math.min(d, k); });
        if (d < lines[li].sans.length) runs[a].title += " (with " + fmt(d, lines[li].sans[d]) + ")";
      });
      runs.forEach(r => { if (r.prelude % 2 !== SIDE && r.prelude > 0) r.prelude--; });
      const slides = [];
      const startTeach = firstStudy ? 0 : (si === 0 && !g.other ? Math.min(divPly, ...st.all.map(li => branchPly[li])) : divPly);
      if (firstStudy && spec.intro) slides.push({ at: 0, text: spec.intro, lit: [], arrows: [], line: lineFor(st.all[0]), branch: sTitle });
      if (si === 0 && spec.chapterIntro && spec.chapterIntro[keyOf(rootPath)]) slides.push({ at: Math.max(0, divPly), text: spec.chapterIntro[keyOf(rootPath)], lit: [], arrows: [], line: lineFor(st.all[0]), branch: sTitle });
      const taught = new Set();
      st.all.forEach(li => {
        const L = lines[li];
        const from = Math.min(startTeach, branchPly[li]);
        let firstOfRun = true;
        L.mv.forEach((mv, i) => {
          if (i < from || !mine(i)) return;
          const key = keyOf(L.sans.slice(0, i + 1));
          if (taught.has(key)) return;
          taught.add(key);
          let text = "";
          if (i > 0) {
            const prevKey = keyOf(L.sans.slice(0, i));
            const oppNote = notes[prevKey];
            if (oppNote) text += oppNote + " ";
            else if (firstOfRun || i - 1 >= from) text += OPP + " plays " + fmt(i - 1, L.sans[i - 1]) + ". ";
          }
          text += notes[key] || sanNotes[clean(mv.san)] || (fmt(i, mv.san) + ". " + describe(mv));
          firstOfRun = false;
          slides.push({ at: i, text: text.trim(), lit: [], arrows: [[mv.m.slice(0, 2), mv.m.slice(2, 4)]], line: lineFor(li), branch: sTitle });
        });
      });
      firstStudy = false;
      return { id: chId + "s" + (si + 1), title: sTitle, goal: "", runs: runs, teach: slides };
    });
    const pool = [];
    lessons.forEach(L => L.runs.forEach(r => pool.push({ title: r.title, prelude: r.prelude, line: r.line })));
    return {
      id: chId, title: title,
      summary: (spec.summaries && spec.summaries[keyOf(rootPath)]) || (lessons.length + (lessons.length === 1 ? " study" : " studies") + " with " + pool.length + (pool.length === 1 ? " line" : " lines") + " from " + (() => {
        const parts = [];
        if (spec.videos && spec.videos.length) parts.push("the video");
        if (gameData && gameData.lines.length) parts.push("master games");
        if (gameData && gameData.lines.length && /Chess\.com/.test(gameData.source || "")) parts.push("Chess.com games");
        if (!parts.length) parts.push("the course");
        return parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1] : parts[0];
      })() + "."),
      lessons: lessons,
      quiz: { id: chId + "q", title: "Chapter " + chNo + " test", count: Math.min(3, pool.length), intro: "Play the " + ME + " moves from this chapter. " + OPP + " picks a random line.", pool: pool }
    };
  });

  /* ---------- common mistakes (tools/mistakes-from-games.js) ----------
     A last chapter: moves club players often get wrong against this course, and the engine's way to punish them. */
  let mistakes = null;
  if (spec.useMistakes !== false) { try { mistakes = JSON.parse(fs.readFileSync(path.join(__dirname, "data", spec.id + ".mistakes.json"), "utf8")); } catch (e) { /* none */ } }
  if (mistakes && mistakes.mistakes.length) {
    chNo++;
    const chId = spec.id + "c" + chNo, branch = "Punish common mistakes", lessons = [], pool = [];
    mistakes.mistakes.forEach((x, k) => {
      const sans = x.path.concat(x.refute), mi = x.path.length - 1;
      let mv;
      try { mv = resolve(sans, spec.id + " mistake " + (k + 1)); } catch (e) { console.log("  skipped mistake " + (k + 1) + ": " + e.message); return; }
      const arr = mv.map((m, i) => {
        if (i === mi) return { m: m.m, san: m.san, note: x.notes.mistake };
        if (mine(i)) { const o = W(m, i, sans); if (i === mi + 1) { o.note = x.notes.first; delete o.full; } return o; }
        return { m: m.m, san: m.san, note: i < mi ? (notes[keyOf(sans.slice(0, i + 1))] || "") : "" };
      });
      LINES.push(arr);
      const li = LINES.length - 1, title = "After " + fmt(mi, x.path[mi]);
      let prelude = Math.max(0, mi - 4);
      if (prelude % 2 !== SIDE && prelude > 0) prelude--;
      const teach = [];
      for (let i = mi + 1; i < mv.length; i++) {
        if (!mine(i)) continue;
        const text = i === mi + 1 ? OPP + " plays " + fmt(mi, mv[mi].san) + ". " + x.notes.mistake + " " + x.notes.first
          : OPP + " plays " + fmt(i - 1, mv[i - 1].san) + ". " + fmt(i, mv[i].san) + ". " + describe(mv[i]);
        teach.push({ at: i, text: text, lit: [], arrows: [[mv[i].m.slice(0, 2), mv[i].m.slice(2, 4)]], line: li, branch: title });
      }
      lessons.push({ id: chId + "s" + (lessons.length + 1), title: title, goal: "", runs: [{ branch: title, title: title, prelude: prelude, line: li }], teach: teach });
      pool.push({ title: title, prelude: prelude, line: li });
    });
    if (lessons.length) chapters.push({
      id: chId, title: branch,
      summary: lessons.length + (lessons.length === 1 ? " mistake" : " mistakes") + " club players often make against this course, and how to punish " + (lessons.length === 1 ? "it" : "them") + ". Found in Chess.com games and checked with the Stockfish engine.",
      lessons: lessons,
      quiz: { id: chId + "q", title: "Chapter " + chNo + " test", count: Math.min(3, pool.length), intro: OPP + " makes one of the mistakes from this chapter. Punish it.", pool: pool }
    });
  }

  /* ---------- write JS ---------- */
  const J = v => JSON.stringify(v);
  const ref = o => "L[" + o + "]";
  let out = '"use strict";\n/* Generated by tools/build-course.js from tools/specs/' + spec.id + '.js. Edit the spec, not this file. */\n(function () {\n';
  out += "  const L = " + JSON.stringify(LINES) + ";\n";
  out += "  globalThis.COURSE_DATA = globalThis.COURSE_DATA || {};\n";
  out += "  globalThis.COURSE_DATA[" + J(spec.id) + "] = {\n    id: " + J(spec.id) + ", title: " + J(spec.title) + ", side: " + J(spec.side || "white") + ", art: " + J(spec.art || "") + ",\n    blurb: " + J(spec.blurb) + ",\n    sources: " + J(spec.videos || []) + ",\n    gameData: " + J(gameData && gameData.lines.length ? gameData.source : "") + ",\n    chapters: [\n";
  out += chapters.map(ch => {
    let s = "      { id: " + J(ch.id) + ", title: " + J(ch.title) + ", summary: " + J(ch.summary) + ",\n        lessons: [\n";
    s += ch.lessons.map(L => "          { id: " + J(L.id) + ", title: " + J(L.title) + ", goal: \"\",\n            runs: [" +
      L.runs.map(r => "{ branch: " + J(r.branch) + ", title: " + J(r.title) + ", prelude: " + r.prelude + ", line: " + ref(r.line) + " }").join(", ") + "],\n            teach: [\n" +
      L.teach.map(t => "              { at: " + t.at + ", text: " + J(t.text) + ", lit: [], arrows: " + J(t.arrows) + ", line: " + ref(t.line) + ", branch: " + J(t.branch) + " }").join(",\n") + "\n            ] }").join(",\n");
    s += "\n        ],\n        quiz: { id: " + J(ch.quiz.id) + ", title: " + J(ch.quiz.title) + ", count: " + ch.quiz.count + ", intro: " + J(ch.quiz.intro) + ",\n          pool: [" +
      ch.quiz.pool.map(p => "{ title: " + J(p.title) + ", prelude: " + p.prelude + ", line: " + ref(p.line) + " }").join(", ") + "] } }";
    return s;
  }).join(",\n");
  out += "\n    ]\n  };\n})();\n";
  /* A spec can absorb other courses: "merge: ['other-id']" appends their chapters (marked "Bonus: ") to this course,
     and the absorbed spec sets "mergedInto" so it no longer gets a course file of its own. */
  if (opts && opts.capture) opts.capture.out = out;
  else {
    for (const mid of spec.merge || []) {
      const cap = {}; build(require(path.join(__dirname, "specs", mid + ".js")), { capture: cap });
      out = mergeText(out, cap.out);
    }
    const file = path.join(ROOT, "course-" + spec.id + ".js");
    if (spec.mergedInto) { if (fs.existsSync(file)) fs.unlinkSync(file); } else fs.writeFileSync(file, out);
  }
  const studies = chapters.reduce((a, c) => a + c.lessons.length, 0);
  return { id: spec.id, chapters: chapters.length, studies: studies, lines: LINES.length, dropped: dropped };
}


/* Joins the chapters of a second built course onto the end of the first (shifting its line numbers). */
function mergeText(host, extra) {
  const LRE = /^  const L = (.*);$/m, hostL = JSON.parse(host.match(LRE)[1]), extraL = JSON.parse(extra.match(LRE)[1]);
  const body = t => t.slice(t.indexOf("    chapters: [\n") + "    chapters: [\n".length, t.lastIndexOf("\n    ]\n  };"));
  const shifted = body(extra).replace(/\bL\[(\d+)\]/g, (a, n) => "L[" + (+n + hostL.length) + "]")
    .replace(/^(      \{ id: "[^"]*", title: ")/gm, "$1Bonus: ");
  let out = host.replace(LRE, () => "  const L = " + JSON.stringify(hostL.concat(extraL)) + ";");
  const end = out.lastIndexOf("\n    ]\n  };");
  return out.slice(0, end) + ",\n" + shifted + out.slice(end);
}

module.exports = { build, parsePgn, resolve, describe, specLines };
if (require.main === module) {
  let ids = process.argv.slice(2);
  if (ids[0] === "--all") ids = fs.readdirSync(path.join(__dirname, "specs")).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
  for (const id of ids) {
    const spec = require(path.join(__dirname, "specs", id + ".js"));
    const r = build(spec);
    console.log(r.id + ": " + r.chapters + " chapters, " + r.studies + " studies, " + r.lines + " lines" + (r.dropped.length ? "; mentioned only (no " + (spec.side === "black" ? "Black" : "White") + " move after the split): " + r.dropped.length + "\n    " + r.dropped.join("\n    ") : ""));
  }
}
