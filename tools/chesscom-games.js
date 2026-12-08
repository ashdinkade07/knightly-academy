"use strict";
/* Collects a sample of public Chess.com games through the official Published-Data API (api.chess.com/pub),
   for an "opening explorer" of everyday online play. No login is needed: the API only serves public games.
   How players are found: the public leaderboards first, then the opponents in games already fetched.
   Each next player comes from the rating band (200 points wide) that has the fewest games so far,
   so the sample spreads over club ratings instead of staying at the top.
   Kept: rated standard-chess games at blitz, rapid or daily, the first 40 half-moves only.
   Writes tools/data/chesscom/games.ndjson (one game per line) and state.json (to resume a stopped run).
   Usage: node tools/chesscom-games.js [target games, default 200000]
   Then: node tools/chesscom-index.js  (builds the move counts the course scripts read) */
const fs = require("fs"), path = require("path");
const DIR = path.join(__dirname, "data", "chesscom");
fs.mkdirSync(DIR, { recursive: true });
const GAMES = path.join(DIR, "games.ndjson"), STATE = path.join(DIR, "state.json");
const TARGET = +process.argv[2] || 200000;
const BAND_LO = 1000, BAND_HI = 2200, BAND = 200;      // the ratings the sample is balanced over
const UA = { "User-Agent": "opening-course-builder (open-source chess course tool)" };
const sleep = ms => new Promise(r => setTimeout(r, ms));

let st = { done: [], queue: {}, seen: 0, bands: {} };
try { st = JSON.parse(fs.readFileSync(STATE, "utf8")); } catch (e) { /* new run */ }
const done = new Set(st.done), seenGames = new Set();
if (fs.existsSync(GAMES)) for (const l of fs.readFileSync(GAMES, "utf8").split("\n")) if (l) { try { seenGames.add(JSON.parse(l).id); } catch (e) {} }
const out = fs.createWriteStream(GAMES, { flags: "a" });
const bandOf = r => Math.floor(r / BAND) * BAND;
const saveState = () => fs.writeFileSync(STATE, JSON.stringify({ done: [...done], queue: st.queue, seen: seenGames.size, bands: st.bands }));

async function get(url) {
  for (let a = 0; a < 5; a++) {
    await sleep(250);
    let res; try { res = await fetch(url, { headers: UA }); } catch (e) { await sleep(3000); continue; }
    if (res.status === 429) { await sleep(30000); continue; }
    if (res.status === 404 || res.status === 410) return null;
    if (!res.ok) { await sleep(3000); continue; }
    return res.json();
  }
  return null;
}
/* "1. e4 {[%clk 0:03:00]} 1... e5 ..." -> ["e4","e5",...] */
function sans(pgn) {
  const body = pgn.split(/\n\n/).slice(1).join(" ");
  return body.replace(/\{[^}]*\}/g, " ").replace(/\d+\.(\.\.)?/g, " ").replace(/(1-0|0-1|1\/2-1\/2|\*)\s*$/, " ").split(/\s+/).filter(Boolean).slice(0, 40);
}
function enqueue(user, rating) {
  if (!user || done.has(user) || rating < 400) return;
  const b = bandOf(rating);
  (st.queue[b] = st.queue[b] || []);
  if (st.queue[b].length < 3000 && !st.queue[b].includes(user)) st.queue[b].push(user);
}
/* next player: the band inside BAND_LO..BAND_HI with the fewest games that still has someone queued,
   else any band (on the way down from the leaderboards) */
function next() {
  const bands = Object.keys(st.queue).map(Number).filter(b => st.queue[b].length);
  if (!bands.length) return null;
  const inRange = bands.filter(b => b >= BAND_LO && b < BAND_HI);
  let b;
  if (inRange.length) b = inRange.sort((x, y) => (st.bands[x] || 0) - (st.bands[y] || 0))[0];
  else b = bands.sort((x, y) => Math.abs(x - 1600) - Math.abs(y - 1600))[0];   // head towards the middle
  const q = st.queue[b];
  return q.splice(Math.floor(Math.random() * q.length), 1)[0];
}
async function player(user) {
  const arch = await get("https://api.chess.com/pub/player/" + user + "/games/archives");
  if (!arch || !arch.archives || !arch.archives.length) return 0;
  const months = arch.archives.slice(-2).reverse();
  let added = 0;
  for (const m of months) {
    const j = await get(m);
    if (!j || !j.games) continue;
    for (const g of j.games) {
      if (g.rules !== "chess" || !g.rated || !["blitz", "rapid", "daily"].includes(g.time_class) || !g.pgn) continue;
      enqueue(g.white.username.toLowerCase(), g.white.rating);
      enqueue(g.black.username.toLowerCase(), g.black.rating);
      const id = g.url.split("/").pop();
      if (seenGames.has(id)) continue;
      if (/\[SetUp "1"\]/.test(g.pgn)) continue;          // games from a set position
      const mv = sans(g.pgn);
      if (mv.length < 4) continue;
      const res = g.white.result === "win" ? 1 : g.black.result === "win" ? 0 : 0.5;
      seenGames.add(id); added++;
      const avg = Math.round((g.white.rating + g.black.rating) / 2);
      st.bands[bandOf(avg)] = (st.bands[bandOf(avg)] || 0) + 1;
      out.write(JSON.stringify({ id, w: g.white.rating, b: g.black.rating, r: res, tc: g.time_class, t: g.end_time, m: mv.join(" ") }) + "\n");
    }
    if (added >= 40) break;                                // one month is enough for an active player
  }
  return added;
}

(async () => {
  if (!Object.keys(st.queue).length) {
    const lb = await get("https://api.chess.com/pub/leaderboards");
    for (const k of ["live_blitz", "live_rapid", "daily"]) for (const p of (lb && lb[k]) || []) enqueue(p.username.toLowerCase(), p.score);
  }
  let n = 0;
  while (seenGames.size < TARGET) {
    const u = next();
    if (!u) { console.log("no more players to visit"); break; }
    done.add(u);
    const a = await player(u);
    if (++n % 25 === 0) {
      saveState();
      const bands = Object.keys(st.bands).sort((x, y) => x - y).map(b => b + ":" + st.bands[b]).join(" ");
      console.log(new Date().toISOString().slice(11, 19), "players", n, "games", seenGames.size, "|", bands);
    }
  }
  saveState(); out.end();
  console.log("done: " + seenGames.size + " games");
})();
