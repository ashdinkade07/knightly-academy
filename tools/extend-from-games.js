"use strict";
/* Extends a course with lines from real master games (the Lichess masters database, about two million
   over-the-board games between strong players). For every course it:
     1. continues each line along the moves masters play most, while enough games remain;
     2. adds the opponent's popular replies the course does not cover yet, each followed for a few moves.
   Every added move gets a note with the game statistics behind it.
   The result goes to tools/data/<id>.json; build-course.js merges it into the course.
   Responses are cached in tools/data/cache.json, so a rerun only asks for new positions.
   Club games: with a Lichess API token in LICHESS_TOKEN (make one yourself at lichess.org/account/oauth/token,
   no scopes needed), the tool also reads the Lichess online database for 1600-2000 rated blitz, rapid and
   classical games. Then notes give club numbers too, and replies that are common in club play but rare among
   masters can become new branches. Without a token only master games are used.
   Chess.com games: when tools/data/chesscom/index.json exists (made by chesscom-games.js and chesscom-index.js),
   it is used as the club source instead, with no token needed: move rates from public Chess.com games between
   1000 and 2200 rated players.
   Usage: node tools/extend-from-games.js <id> [more ids]   or   --all */
const fs = require("fs"), path = require("path");
const realTimeout = setTimeout;                         // build-course.js stubs setTimeout for the board code
const { parsePgn, resolve, describe, specLines } = require("./build-course.js");
global.setTimeout = realTimeout;                         // fetch needs real timers

const DATA = path.join(__dirname, "data");
const CACHE_FILE = path.join(DATA, "cache.json");
const API = "https://explorer.lichess.ovh/masters";
const CLUB_API = "https://explorer.lichess.ovh/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=1600,1800";
const TOKEN = process.env.LICHESS_TOKEN || "";
const CC = require("./chesscom.js");
const CLUB_SRC = CC.available() ? "chesscom" : TOKEN ? "lichess" : null;
const CLUB = !!CLUB_SRC;
const CLUB_LABEL = CLUB_SRC === "chesscom" ? "Chess.com games between 1000 and 2200 players" : "online games between 1600 and 2000 players";
const CLUB_SHORT = CLUB_SRC === "chesscom" ? "On Chess.com (1000-2200)" : "In club games (1600-2000 online)";
const CLUB_MIN_SHARE = 0.2;                                     // a club-only branch must be this common...
const CLUB_MIN_GAMES = CLUB_SRC === "chesscom" ? 150 : 2000;     // ...and played in this many games
const CLUB_FOLLOW_MIN = CLUB_SRC === "chesscom" ? 60 : 500;      // follow a club branch while this many games remain
const CLUB_BRANCHES = 4;                                         // at most this many club-only branches per course

/* tuning */
const EXT_MIN_GAMES = 25;      // keep extending while the position has at least this many games
const EXT_MAX_PLIES = 6;       // at most this many half-moves added to an existing line
const BR_MIN_POS = 150;        // a position needs this many games before we look for missing replies
const BR_MIN_SHARE = 0.12;     // a missing reply must be at least this share of the games...
const BR_MIN_GAMES = 60;       // ...and at least this many games
const BR_MAX_PLY = 16;         // only look for missing replies in the first eight moves
const BR_PER_COURSE = 6;       // at most this many new branches per course
const BR_LEN = 8;              // follow a new branch for up to this many half-moves

fs.mkdirSync(DATA, { recursive: true });
let cache = {};
try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")); } catch (e) { /* first run */ }
let dirty = 0;
const saveCache = () => { if (dirty) { fs.writeFileSync(CACHE_FILE, JSON.stringify(cache)); dirty = 0; } };
const sleep = ms => new Promise(r => realTimeout(r, ms));

/* Lichess writes castling as the king taking its own rook (e1h1); the board code wants e1g1 */
const castleUci = m => {
  if (!/^O-O/.test(m.san)) return m;
  const r = m.uci[1], uci = "e" + r + (/^O-O-O/.test(m.san) ? "c" : "g") + r;
  return uci === m.uci ? m : Object.assign({}, m, { uci });
};
async function explore(ucis, db) {
  const ex = await exploreRaw(ucis, db);
  return ex.moves.some(m => /^O-O/.test(m.san)) ? Object.assign({}, ex, { moves: ex.moves.map(castleUci) }) : ex;
}
async function exploreRaw(ucis, db) {
  const club = db === "club";
  if (club && CLUB_SRC === "chesscom") return CC.explore(ucis);
  const key = (club ? "club:" : "") + ucis.join(",");
  if (cache[key]) return cache[key];
  const url = club ? CLUB_API + "&play=" + ucis.join(",") + "&moves=12&topGames=0&recentGames=0" : API + "?play=" + ucis.join(",") + "&moves=12&topGames=0";
  const headers = { "User-Agent": "opening-course-builder" };
  if (club) headers.Authorization = "Bearer " + TOKEN;
  for (let attempt = 0; attempt < 6; attempt++) {
    await sleep(350);
    let res;
    try { res = await fetch(url, { headers: headers }); }
    catch (e) { await sleep(5000); continue; }
    if (res.status === 429) { process.stdout.write(" (rate limited, waiting a minute)"); await sleep(61000); continue; }
    if (res.status === 401) throw new Error("the club database refused the token (check LICHESS_TOKEN)");
    if (!res.ok) throw new Error("explorer " + res.status + " for " + key);
    const j = await res.json();
    const out = {
      total: j.white + j.draws + j.black,
      opening: j.opening ? j.opening.name : null,
      moves: j.moves.map(m => ({ uci: m.uci, san: m.san, games: m.white + m.draws + m.black, white: m.white, draws: m.draws, black: m.black, opening: m.opening ? m.opening.name : null }))
    };
    cache[key] = out; dirty++;
    if (dirty >= 25) saveCache();
    return out;
  }
  throw new Error("explorer kept failing for " + key);
}

const clean = s => s.replace(/[+#!?]/g, "");
const keyOf = sans => sans.map(clean).join(" ");
const n = x => x.toLocaleString("en-US");
const pct = (a, b) => Math.round(a / b * 100) + "%";
const fmt = (i, san) => (Math.floor(i / 2) + 1) + (i % 2 === 0 ? "." : "...") + san;
const shortName = name => name && name.includes(": ") ? name.split(": ").slice(1).join(": ") : null;   // the variation, not the family
/* How the moving side scores from here, as a short phrase */
function scoreFor(m, white) {
  const s = ((white ? m.white : m.black) + m.draws / 2) / m.games;
  return "scores " + Math.round(s * 100) + "% for " + (white ? "White" : "Black");
}

async function extendCourse(id) {
  const spec = require(path.join(__dirname, "specs", id + ".js"));
  const SIDE = spec.side === "black" ? 1 : 0, mine = i => i % 2 === SIDE;
  let tree = null;                                     // a course grown by tree-from-games.js counts as its own lines
  try { tree = JSON.parse(fs.readFileSync(path.join(DATA, id + ".tree.json"), "utf8")); } catch (e) { /* none */ }
  const base = specLines(spec, tree);                  // the course's own lines, as SAN arrays
  const resolved = base.map((s, i) => resolve(s, id + " line " + (i + 1)));
  const out = { source: CLUB_SRC === "chesscom" ? "Lichess masters database and public Chess.com games, 1000-2200 (api.chess.com)" : CLUB ? "Lichess masters database and Lichess online games, 1600-2000 (explorer.lichess.ovh)" : "Lichess masters database (explorer.lichess.ovh/masters)", fetched: new Date().toISOString().slice(0, 10), lines: [], notes: {}, names: {} };
  const ownNotes = new Set(Object.keys(Object.assign({}, tree ? tree.notes : {}, spec.notes || {})).map(k => k.trim().split(/\s+/).map(clean).join(" ")));
  const ownNames = new Set(Object.keys(spec.names || {}).map(k => k.trim().split(/\s+/).map(clean).join(" ")));
  const note = (key, text) => { if (!ownNotes.has(key) && !out.notes[key]) out.notes[key] = text; };

  /* all positions the course already reaches, so new replies are really new */
  const known = new Set();
  base.forEach(s => s.forEach((_, i) => known.add(keyOf(s.slice(0, i + 1)))));
  /* positions (not move orders) the course reaches, to spot transpositions */
  const posKeys = ucis => {
    const b = new ChessBoard(document.createElement("div"), { flipTurn: true });
    b.setPosition("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
    return ucis.map((u, i) => { b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined); return b.grid.map(r => r.map(p => p || ".").join("")).join("/") + (i % 2); });
  };
  const knownPos = new Set();
  resolved.forEach(r => posKeys(r.map(m => m.m)).forEach(k => knownPos.add(k)));
  /* common start of every line: the opening the course is about */
  let common = 0;
  while (base.every(s => s[common] && clean(s[common]) === clean(base[0][common]))) common++;

  /* follow the most-played moves from a position; returns added SANs (ending on the student's move) */
  async function follow(sans, ucis, maxPlies, minGames, db) {
    const add = [], addU = [], info = [];
    for (let k = 0; k < maxPlies; k++) {
      const ply = sans.length + add.length;
      const ex = await explore(ucis.concat(addU), db);
      const top = ex.moves[0];
      if (!top || top.games < minGames) break;
      add.push(top.san); addU.push(top.uci); info.push({ top: top, total: ex.total, ply: ply, db: db });
    }
    while (add.length && !mine(sans.length + add.length - 1)) { add.pop(); addU.pop(); info.pop(); }
    return { add, info };
  }
  /* "In club games ..." sentence for a move, when the club database is on */
  async function clubLine(sans, san) {
    if (!CLUB) return "";
    const ucis = resolve(sans, id).map(m => m.m);
    const ex = await explore(ucis, "club");
    const m = ex.moves.find(x => clean(x.san) === clean(san));
    if (!m || ex.total < (CLUB_SRC === "chesscom" ? 60 : 1)) return "";   // too few games to quote
    return " " + CLUB_SHORT + " it is " + pct(m.games, ex.total) + " of " + n(ex.total) + " games.";
  }
  async function noteAdded(sans, add, info, lead) {
    for (let k = 0; k < add.length; k++) {
      const san = add[k];
      const i = sans.length + k, key = keyOf(sans.concat(add.slice(0, k + 1))), it = info[k], white = i % 2 === 0;
      const games = it.db === "club" ? " " + CLUB_LABEL : " master games";
      const share = pct(it.top.games, it.total) + " of " + n(it.total) + games;
      let t;
      if (mine(i)) {
        t = describe(resolve(sans.concat(add.slice(0, k + 1)), id).slice(-1)[0]) + (it.db === "club" ? " Online players choose " : " Masters choose ") + fmt(i, san) + " here in " + share + ", and it " + scoreFor(it.top, white) + ".";
      } else {
        t = (k === 0 && lead ? lead : (white ? "White" : "Black") + " most often answers " + fmt(i, san) + " (" + share + ").");
      }
      if (it.db !== "club") t += await clubLine(sans.concat(add.slice(0, k)), san);
      note(key, t);
    }
  }

  /* 1. continue each line */
  let extended = 0, plies = 0;
  for (let li = 0; li < base.length; li++) {
    const s = base[li];
    if (/#/.test(s[s.length - 1])) continue;          // ends in mate
    const ucis = resolved[li].map(m => m.m);
    const ex = await explore(ucis);
    if (ex.total < EXT_MIN_GAMES) continue;
    const { add, info } = await follow(s, ucis, EXT_MAX_PLIES, EXT_MIN_GAMES);
    if (!add.some((_, k) => mine(s.length + k))) continue;
    await noteAdded(s, add, info, null);
    out.lines.push(s.concat(add).join(" "));
    extended++; plies += add.length;
    process.stdout.write(".");
  }

  /* 2. popular replies the course does not cover */
  const cands = new Map();
  for (let li = 0; li < base.length; li++) {
    const s = base[li], ucis = resolved[li].map(m => m.m);
    for (let i = Math.max(common, 2); i < Math.min(s.length, BR_MAX_PLY); i++) {
      if (mine(i)) continue;                             // only the opponent's choices
      const pre = s.slice(0, i), key = keyOf(pre);
      const ex = await explore(ucis.slice(0, i));
      if (ex.total >= BR_MIN_POS) ex.moves.forEach(m => {
        const k2 = key ? key + " " + m.san : m.san;
        if (known.has(keyOf(pre.concat([m.san])))) return;
        if (m.games < BR_MIN_GAMES || m.games / ex.total < BR_MIN_SHARE) return;
        if (!cands.has(k2)) cands.set(k2, { pre, preU: ucis.slice(0, i), m, total: ex.total, opening: ex.opening, db: "masters" });
      });
      if (CLUB) {
        const cx = await explore(ucis.slice(0, i), "club");
        cx.moves.forEach(m => {
          const k2 = key ? key + " " + m.san : m.san;
          if (known.has(keyOf(pre.concat([m.san]))) || cands.has(k2)) return;
          if (m.games < CLUB_MIN_GAMES || m.games / cx.total < CLUB_MIN_SHARE) return;
          /* rank club-only replies by their club share, scaled to sit beside master counts */
          const mm = ex.moves.find(x => x.uci === m.uci);
          cands.set(k2, { pre, preU: ucis.slice(0, i), m: Object.assign({}, m, { games: Math.round(m.games / cx.total * Math.max(ex.total, BR_MIN_POS)), opening: mm ? mm.opening : null }), clubGames: m.games, total: cx.total, masterShare: mm ? mm.games / ex.total : 0, opening: ex.opening, db: "club" });
        });
      }
    }
  }
  const sorted = [...cands.values()].sort((a, b) => b.m.games - a.m.games);
  let branches = 0, clubBranches = 0, transposed = 0, rejoined = 0, tries = 0;
  const branchPos = new Set();
  for (const c of sorted) {
    if (++tries > 60) break;
    if (c.db === "club" ? clubBranches >= CLUB_BRANCHES : branches >= BR_PER_COURSE) continue;
    const sans = c.pre.concat([c.m.san]), ucis = c.preU.concat([c.m.uci]);
    const startPos = posKeys(ucis).pop();
    if (knownPos.has(startPos) || branchPos.has(startPos)) continue;      // just another move order
    let { add, info } = await follow(sans, ucis, BR_LEN - 1, EXT_MIN_GAMES, "masters");
    if (c.db === "club" && add.filter((_, k) => mine(sans.length + k)).length < 2) ({ add, info } = await follow(sans, ucis, BR_LEN - 1, CLUB_FOLLOW_MIN, "club"));
    /* stop where the branch walks back into a position the course already teaches */
    const addU = add.length ? resolve(sans.concat(add), id).slice(sans.length).map(m => m.m) : [];
    const keys = posKeys(ucis.concat(addU)).slice(ucis.length);
    const hit = keys.findIndex(k => knownPos.has(k));
    let rejoins = false;
    if (hit !== -1) {
      let cut = hit + 1;
      if (!mine(sans.length + hit)) cut = hit;                             // end on the student's own move
      add = add.slice(0, cut); info = info.slice(0, cut); rejoins = cut === hit + 1;
    }
    if (add.filter((_, k) => mine(sans.length + k)).length < 2) { if (hit !== -1) transposed++; continue; }   // need at least two moves to play
    if (hit !== -1 && rejoined >= 2) { transposed++; continue; }         // at most two move-order lines per course
    if (hit !== -1) rejoined++;
    if (rejoins) note(keyOf(sans.concat(add)), describe(resolve(sans.concat(add), id).slice(-1)[0]) + " This reaches the same position as a line from earlier in the course, so you already know how to go on.");
    const i = c.pre.length, nm = shortName(c.m.opening);
    const side = i % 2 === 0 ? "White" : "Black";
    note(keyOf(sans), c.db === "club"
      ? side + " often plays " + fmt(i, c.m.san) + " online: " + pct(c.clubGames, c.total) + " of " + n(c.total) + " " + CLUB_LABEL + (nm ? " (" + nm + ")" : "") + ". " + (c.masterShare >= 0.01 ? "Masters choose it in only " + pct(c.masterShare, 1) + " of their games" : "Masters almost never play it") + ", so it is worth knowing."
      : side + " can also play " + fmt(i, c.m.san) + ", the choice in " + pct(c.m.games, c.total) + " of " + n(c.total) + " master games here" + (nm ? " (" + nm + ")" : "") + "." + (await clubLine(c.pre, c.m.san)));
    await noteAdded(sans, add, info, null);
    if (!ownNames.has(keyOf(sans))) out.names[keyOf(sans)] = nm || ("Against " + fmt(i, c.m.san));
    out.lines.push(sans.concat(add).join(" "));
    known.add(keyOf(sans)); branchPos.add(startPos);
    if (c.db === "club") { clubBranches++; process.stdout.write("*"); } else { branches++; process.stdout.write("+"); }
  }
  fs.writeFileSync(path.join(DATA, id + ".json"), JSON.stringify(out, null, 1));
  saveCache();
  console.log("\n" + id + ": " + extended + " lines extended (+" + plies + " half-moves), " + branches + " new branches from master games, " + clubBranches + " from online games" + (transposed ? " (" + transposed + " skipped: they only reach the course's own positions)" : ""));
}

(async () => {
  let ids = process.argv.slice(2);
  if (ids[0] === "--all") ids = fs.readdirSync(path.join(__dirname, "specs")).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3));
  for (const id of ids) {
    try { await extendCourse(id); } catch (e) { saveCache(); console.log("\n" + id + ": FAILED " + (process.env.DEBUG ? e.stack : e.message)); }
  }
  saveCache();
})();
