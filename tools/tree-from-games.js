"use strict";
/* Grows an opening course from master games (the Lichess masters database).
   The opponent's moves are the ones masters play most, branching where a reply has at least
   branchShare of the games. Our side plays the most popular master move, unless a move from the
   plan's "prefer" list is also played there (at least 6% of games), which lets a course keep to one plan.
   Lines that only reach a position another line already has (a different move order) are dropped.
   Writes tools/data/<id>.tree.json: the lines, a note with the game numbers for every move,
   and names from the opening names in the database. build-course.js merges it into the course.
   Usage: node tools/tree-from-games.js <id> [more ids]   (reads the "tree" object in tools/specs/<id>.js)
   tree: { roots: ["e4 e5 Nf3"], prefer: [], depth: 14, branchDepth: 10, maxBranches: 3, maxLines: 24,
           (depth and branchDepth are half-moves after the root line)
           minGames: 30, branchShare: 0.15, branchGames: 150,
           onlineShare: 0.15, onlineGames: 150 }
   Chess.com games: when tools/data/chesscom/index.json exists (chesscom-games.js, then chesscom-index.js), the opponent's
   replies that are common in online play (at least onlineShare of the Chess.com games and onlineGames games) become
   branches too, even if masters rarely play them, and where master games run out the line goes on with the moves
   Chess.com players (1000-2200) choose most. Notes then give both sets of numbers. */
const fs = require("fs"), path = require("path");
const realTimeout = setTimeout;
const { resolve, describe } = require("./build-course.js");
global.setTimeout = realTimeout;
const CC = require("./chesscom.js");
const ONLINE = CC.available();
const ONLINE_LABEL = "Chess.com games between 1000 and 2200 players";

/* TREE_CACHE lets two runs work side by side without overwriting each other's cache;
   they also read the shared cache so nothing is fetched twice */
const CACHE_FILE = path.join(__dirname, "data", process.env.TREE_CACHE || "tree-cache.json");
let cache = {};
for (const f of new Set(["tree-cache.json", process.env.TREE_CACHE || "tree-cache.json"])) {
  try { Object.assign(cache, JSON.parse(fs.readFileSync(path.join(__dirname, "data", f), "utf8"))); } catch (e) { /* none yet */ }
}
let dirty = 0;
const save = () => { if (dirty) { fs.writeFileSync(CACHE_FILE, JSON.stringify(cache)); dirty = 0; } };
const sleep = ms => new Promise(r => realTimeout(r, ms));
/* Lichess writes castling as the king taking its own rook (e1h1); the board code wants e1g1 */
const castleUci = m => {
  if (!/^O-O/.test(m.san)) return m;
  const r = m.uci[1], uci = "e" + r + (/^O-O-O/.test(m.san) ? "c" : "g") + r;
  return uci === m.uci ? m : Object.assign({}, m, { uci });
};
async function explore(ucis) {
  const ex = await exploreRaw(ucis);
  return ex.moves.some(m => /^O-O/.test(m.san)) ? Object.assign({}, ex, { moves: ex.moves.map(castleUci) }) : ex;
}
async function exploreRaw(ucis) {
  const key = ucis.join(",");
  if (cache[key]) return cache[key];
  for (let a = 0; a < 6; a++) {
    await sleep(350);
    let res; try { res = await fetch("https://explorer.lichess.ovh/masters?play=" + key + "&moves=12&topGames=0", { headers: { "User-Agent": "opening-course-builder" } }); } catch (e) { await sleep(5000); continue; }
    if (res.status === 429) { process.stdout.write(" (rate limited, waiting a minute)"); await sleep(61000); continue; }
    if (!res.ok) throw new Error("explorer " + res.status);
    const j = await res.json();
    cache[key] = { total: j.white + j.draws + j.black, opening: j.opening ? j.opening.name : null,
      moves: j.moves.map(m => ({ uci: m.uci, san: m.san, games: m.white + m.draws + m.black, white: m.white, draws: m.draws, black: m.black, opening: m.opening ? m.opening.name : null })) };
    if (++dirty >= 20) save();
    return cache[key];
  }
  throw new Error("explorer kept failing");
}

const clean = s => s.replace(/[+#!?]/g, "");
const keyOf = sans => sans.map(clean).join(" ");
const n = x => x.toLocaleString("en-US");
const pct = (a, b) => Math.round(a / b * 100) + "%";
const fmt = (i, san) => (Math.floor(i / 2) + 1) + (i % 2 === 0 ? "." : "...") + san;
const variation = name => name && name.includes(": ") ? name.split(": ").slice(1).join(": ") : null;
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
function finalPos(ucis) {
  const b = new ChessBoard(document.createElement("div"), { flipTurn: true }); b.setPosition(START);
  ucis.forEach(u => b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined));
  return b.grid.map(r => r.map(p => p || ".").join("")).join("/") + (ucis.length % 2);
}

async function grow(id) {
  const spec = require(path.join(__dirname, "specs", id + ".js"));
  const plan = spec.tree;
  const SIDE = spec.side === "black" ? 1 : 0, mine = i => i % 2 === SIDE, ME = SIDE ? "Black" : "White", OPP = SIDE ? "White" : "Black";
  const MIN = plan.minGames || 30, SHARE = plan.branchShare || 0.15, BR_MIN = plan.branchGames || 150;
  const prefer = plan.prefer || [];
  const OSHARE = plan.onlineShare || 0.15, OGAMES = plan.onlineGames || 150, OMIN = 60;   // fewer online games than OMIN are not quoted
  /* " On Chess.com it is 23% of 4,120 games." for a move, when the online index is there */
  const onlineLine = (cx, san) => {
    const m = cx && cx.moves.find(x => clean(x.san) === clean(san));
    return m && cx.total >= OMIN ? " On Chess.com (1000-2200) it is " + pct(m.games, cx.total) + " of " + n(cx.total) + " games." : "";
  };
  const lines = [], notes = {}, names = {}, seenEnd = new Set(), seenPos = new Set();
  let rootLen = 0;                                     // depth limits count from the end of the root line
  async function walk(sans) {
    if (lines.length >= (plan.maxLines || 24)) return;
    const ucis = resolve(sans, id).map(m => m.m);
    const pos = finalPos(ucis);
    if (sans.length > 0 && seenPos.has(pos) && !mine(sans.length - 1)) return stop(sans.slice(0, -1), true);   // transposed
    seenPos.add(pos);
    let ex = await explore(ucis), db = "masters";
    const cx = ONLINE ? CC.explore(ucis) : null;
    /* past the master games, or only a handful of them against many more online: go on with online play */
    if (cx && cx.total >= OMIN && (ex.total < MIN || (ex.total < 100 && cx.total >= 3 * ex.total))) { ex = cx; db = "online"; }
    const i = sans.length;
    if (i >= rootLen + (plan.depth || 14) || !ex.moves.length || ex.total < (db === "online" ? OMIN : MIN)) return stop(sans);
    if (mine(i)) {
      const ok = ex.moves.filter(m => m.games >= Math.max(db === "online" ? 10 : MIN, ex.total * 0.06));
      let pick = null;
      for (const p of prefer) { pick = ok.find(m => clean(m.san) === p); if (pick) break; }
      pick = pick || ex.moves[0];
      const sc = Math.round(((SIDE ? pick.black : pick.white) + pick.draws / 2) / pick.games * 100);
      const nk = keyOf(sans.concat([pick.san]));
      if (!notes[nk]) notes[nk] = describe(resolve(sans.concat([pick.san]), id).slice(-1)[0]) + (db === "online"
        ? " Online players choose " + fmt(i, pick.san) + " in " + pct(pick.games, ex.total) + " of " + n(ex.total) + " " + ONLINE_LABEL + " here, and " + ME + " scores " + sc + "%."
        : " Masters play " + fmt(i, pick.san) + " in " + pct(pick.games, ex.total) + " of " + n(ex.total) + " games here, and " + ME + " scores " + sc + "%." + onlineLine(cx, pick.san));
      return walk(sans.concat([pick.san]));
    }
    let opts = [ex.moves[0]];
    const early = i < rootLen + (plan.branchDepth || 10);
    if (early) opts = ex.moves.filter((m, k) => k === 0 || (m.games >= (db === "online" ? OGAMES : BR_MIN) && m.games / ex.total >= (db === "online" ? OSHARE : SHARE))).slice(0, plan.maxBranches || 3);
    /* replies common in online play that masters rarely choose: up to two more branches */
    const online = new Set();
    if (early && db === "masters" && cx && cx.total >= OMIN) {
      cx.moves.filter(m => m.games >= OGAMES && m.games / cx.total >= OSHARE && !opts.some(o => o.uci === m.uci)).slice(0, 2)
        .forEach(m => { opts.push(m); online.add(m); });
    }
    for (const m of opts) {
      const nk = keyOf(sans.concat([m.san]));
      const mm = online.has(m) ? ex.moves.find(x => x.uci === m.uci) : m;
      const v = variation(mm && mm.opening);
      if (!notes[nk]) notes[nk] = online.has(m)
        ? OPP + " often plays " + fmt(i, m.san) + " online: " + pct(m.games, cx.total) + " of " + n(cx.total) + " " + ONLINE_LABEL + (v ? " (the " + v + ")" : "") + ". " + (mm && mm.games / ex.total >= 0.01 ? "Masters choose it in only " + pct(mm.games, ex.total) + " of their games" : "Masters almost never play it") + ", so it is worth knowing."
        : (opts.length > 1 && m !== opts[0] ? OPP + " can also play " : OPP + " most often plays ") + fmt(i, m.san) + " (" + pct(m.games, ex.total) + " of " + n(ex.total) + (db === "online" ? " " + ONLINE_LABEL + ")" : " master games)") + (v ? ": the " + v + "." : ".") + (db === "masters" ? onlineLine(cx, m.san) : "");
      if (opts.length > 1 && v && !names[nk]) names[nk] = v;
      else if (opts.length > 1 && !names[nk]) names[nk] = OPP + " plays " + fmt(i, m.san);
      await walk(sans.concat([m.san]));
    }
  }
  function stop(sans, transposed) {
    const s = sans.slice();
    while (s.length && !mine(s.length - 1)) s.pop();
    if (!s.length) return;
    const k = keyOf(s);
    if (lines.some(l => l.startsWith(k + " ") || l === k) || seenEnd.has(k)) return;
    seenEnd.add(k);
    lines.push(s.join(" "));
  }
  for (const r of plan.roots) { const sans = r.trim().split(/\s+/); rootLen = sans.length; await walk(sans); }
  /* drop lines that are only the start of a longer one */
  const final = lines.filter(a => !lines.some(b => b !== a && b.startsWith(a + " ")));
  fs.writeFileSync(path.join(__dirname, "data", id + ".tree.json"), JSON.stringify({ source: ONLINE ? "Lichess masters database and public Chess.com games, 1000-2200 (api.chess.com)" : "Lichess masters database (explorer.lichess.ovh/masters)", fetched: new Date().toISOString().slice(0, 10), lines: final, notes, names }, null, 1));
  save();
  console.log(id + ": " + final.length + " lines from " + (ONLINE ? "master and Chess.com games" : "master games"));
}

(async () => {
  for (const id of process.argv.slice(2)) {
    try { await grow(id); } catch (e) { save(); console.log(id + ": FAILED " + e.message); }
  }
  save();
})();
