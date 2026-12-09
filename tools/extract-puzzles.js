"use strict";
/* Reads the Lichess puzzle database and keeps a small, good subset in tools/data/puzzles.json.
   Download the database first (free, CC0 licence): https://database.lichess.org/#puzzles
     curl -O https://database.lichess.org/lichess_db_puzzle.csv.zst
   Usage: node tools/extract-puzzles.js path/to/lichess_db_puzzle.csv.zst
   For every theme and every 100-point rating band it keeps the PER best puzzles, judged by how many players
   liked them and how many played them. Puzzles with a very uncertain rating are skipped.
   Columns of the database: PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags
   The FEN is the position BEFORE the opponent's first move; the first move in Moves is that move. */
const fs = require("fs"), path = require("path"), zlib = require("zlib"), readline = require("readline");

const file = process.argv[2];
if (!file) { console.log("Usage: node tools/extract-puzzles.js lichess_db_puzzle.csv.zst"); process.exit(1); }
const PER = 40, MIN_POP = 80, MIN_PLAYS = 400, MAX_DEV = 110, MAX_PLIES = 12;
const buckets = new Map();           // "theme|band" -> [{score,row}]
let seen = 0, kept = 0;

const rl = readline.createInterface({ input: fs.createReadStream(file).pipe(zlib.createZstdDecompress()), crlfDelay: Infinity });
rl.on("line", line => {
  if (line.startsWith("PuzzleId")) return;
  seen++;
  const c = line.split(",");
  if (c.length < 8) return;
  const rating = +c[3], dev = +c[4], pop = +c[5], plays = +c[6];
  const moves = c[2].split(" ");
  if (dev > MAX_DEV || pop < MIN_POP || plays < MIN_PLAYS || moves.length > MAX_PLIES) return;
  const score = pop + Math.min(plays, 60000) / 3000;
  const band = Math.floor(rating / 100);
  const themes = c[7].split(" ");
  const row = [c[0], c[1], c[2], rating, c[7], c[9] || ""];
  for (const t of themes) {
    const key = t + "|" + band;
    let a = buckets.get(key);
    if (!a) buckets.set(key, a = []);
    a.push({ score, row });
    if (a.length > PER * 3) { a.sort((x, y) => y.score - x.score); a.length = PER; }
  }
});
rl.on("close", () => {
  const byId = new Map();
  for (const a of buckets.values()) {
    a.sort((x, y) => y.score - x.score);
    for (const e of a.slice(0, PER)) byId.set(e.row[0], e.row);
  }
  const rows = [...byId.values()].sort((x, y) => x[3] - y[3]);
  kept = rows.length;
  fs.writeFileSync(path.join(__dirname, "data", "puzzles.json"), JSON.stringify({
    source: "Lichess puzzle database (CC0), https://database.lichess.org/#puzzles",
    columns: ["id", "fen", "moves", "rating", "themes", "opening"], rows
  }));
  console.log("Read " + seen + " puzzles, kept " + kept + " in tools/data/puzzles.json");
});
