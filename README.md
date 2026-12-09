# Knightly Academy

A chess learning site in plain HTML, CSS and JavaScript. No build step is needed to run it: serve the folder
with any static server (for example `python3 -m http.server 5240`) and open `index.html`.

## What is here

| Page | Purpose |
| --- | --- |
| `index.html` + `app.js` | Home, course catalogue (search, filters, three sliders, in-progress area), practice board with evaluation bar, puzzles, leaderboard and progress backup |
| `course.html` + `course.js` | Opening courses (learn, skill and test steps, drills, explorer) |
| `skill.html` + `skill.js` | Skill and tactics courses (puzzles with accepted alternatives) |
| `lesson.html` + `lesson.js` | Tactics Level 1 |
| `drill.html` + `drill.js` | Mixed drill over lines you have learned |
| `board.js`, `pieces.js`, `eval.js`, `history.js`, `progress.js` | Board, piece art, Lichess cloud evaluation, move history (left/right arrow keys), saved progress |

Progress lives in `localStorage` (`knightly-*` keys). The Leaderboard page can download and load a backup file.

## Course data (generated files)

Do not edit these by hand:

- `course-<id>.js`: opening courses, built by `node tools/build-course.js <id>` from `tools/specs/<id>.js` and `tools/data/<id>.*`.
- `skill-<id>.js`: skill courses, built by `node tools/build-skill.js <id>` (checked against the Lichess endgame tablebase) or
  `node tools/build-tactics.js` (puzzle courses from the Lichess puzzle database, checked with Stockfish; specs in `tools/tactics.js`).
- `icons.js`: course icons, built by `node tools/catalog-icons.js`. Run it after adding a course.
- Lesson counts in `app.js`: updated by `node tools/catalog-counts.js`.

The big caches (`tools/data/puzzles.json`, engine caches) are git-ignored. `tools/extract-puzzles.js` rebuilds `puzzles.json` from the
Lichess puzzle CSV.

## Adding a course

1. Add a spec (opening: `tools/specs/<id>.js`, skill: `tools/skills/<id>.js` or an entry in `tools/tactics.js`).
2. Build it with the matching tool above.
3. Add an entry to `COURSES` in `app.js` (`course:` for openings, `lesson: "skill.html?c=<id>"` for skills).
4. Run `node tools/catalog-counts.js` and `node tools/catalog-icons.js`.
5. Bump the `?v=` numbers on changed scripts in the HTML files so browsers do not use old copies.

## Tests

```
bash tests/run-all.sh
```

Runs every unit test and checks every course file. It ends with `ALL TESTS PASSED` or a `*** FAILED ***` line naming what broke,
and exits non-zero on failure.
