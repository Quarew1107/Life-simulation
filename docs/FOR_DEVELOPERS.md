# For developers: start here

A one-page guide for a developer (and their Claude) joining the project in December 2026. The owner wants a fresh
perspective and new improvements. Read this first, then `docs/HANDOFF.md` section 1 (how the engine works) and
section 0 (the latest work, newest first).

## What the project is
**Life Evolution Simulator**: a town of a few hundred people, each trying to reach a money goal (RM100 million in
Malaysia). Nobody is scripted: every choice is a weighted dice roll from abilities, personality, strategy, needs
and money. It covers jobs, businesses, a stock market, families, schools, crime, government and elections, festivals,
floods, sport and arts careers, four countries (Malaysia, UK, US, China) and up to three towns.

On top of that, **Play a Life** lets you live one person's life from birth to death. You make their decisions (320
life moments, plans on a day bar, three views: Hub, Planner, Story), and the rest of the town carries on around them.
When they die or leave, you pick the next life. This is where most recent work has gone.

Plain JavaScript, no build step, no packages. It runs by opening `index.html` (from disk is fine), with pixel art,
music and five languages (English, Simplified Chinese, Japanese, Korean, Spanish).

## Get it running (5 minutes)
1. **Branch:** `playtest` has the newest work. `main` has everything up to Dec 3 2026 and is behind by the commits
   listed in HANDOFF section 0. Start from `playtest` unless the owner says otherwise.
2. **Run:** double-click `Start Simulation.bat`, or open `index.html` in Edge or Chrome. In the setup screen, the
   *Play a Life* card picks a random resident or your own character (and a life stage) to play.
3. **Tests** need Python 3.11+ with `pip install websockets`, and Microsoft Edge (Node: an installed one, or the one inside VS Code):
   ```
   python tools/test.py
   ```
   - It runs everything: the suite in the browser, checks on the real game page, the suite in Node, and the website copy. It ends
     with ALL GREEN or NOT GREEN. The number of checks is in `docs/TEST_COUNTS.md` (written by the run; not repeated elsewhere).
     About 17 minutes; run it in the background.
   - One group: `python tools/test.py browser playSportCityTests` (or `node`, or `game` for a page check). The group names are in
     `window.LES_TESTS` at the end of `js/tests/tests.js`.
   - Run only one headless browser at a time.
   - You can also open `tests.html` in a browser and click *Run all tests*.
4. **Preview while working:** `python -m http.server 8765` in the project folder, then open http://localhost:8765. Scripts are
   cached: reload with `fetch(src, {cache: 'reload'})` before `location.reload()`.

More setup detail: `docs/NEW_LAPTOP.md`.

## Where things are
| Folder | What it holds |
|---|---|
| `js/core/` | random numbers (`rng.js`), helpers (`util.js`), translations engine (`i18n.js`) |
| `js/data/` | settings and defaults (`params.js`), the town map (new games use the hand-designed maps; `town.js` and `town-real.js` still make the older street layouts, for old saves and the stored fingerprints), countries. Hand-designed maps are in `maps/`; the four big ones are written by `tools/draw-maps.py` from the plans in `tools/map-plans.py` |
| `js/sim/` | the engine: `world.js` (the daily and monthly loop), `person.js`, `labour.js`, `finance.js`, `ledger.js`, `government.js`, `crime.js`, `sport*.js`, `talent*.js` ... |
| `js/sim/player*.js` | **Play a Life**: `player.js` (start, person, succession), `player-flow.js` (the clock, important vs everyday decisions, auto-decide), `player-moments*.js` and `player-catalog.js` (the 320 moments), one file per area (adult, teen, couple, home, sport, talent, move, pressure ...) |
| `js/render/` | everything that is drawn (canvas, all by code, no picture files): `iso.js` (the 2.5D view: camera, layers, turning the map) on top of `renderer.js` (where people are during the day, clicks, zoom); `iso-*.js` the buildings, people, rooms, weather and signs; `room.js` / `public-room.js` who is where inside (furniture sizes: `js/data/room-pieces.js`); `ink-portrait.js` the faces; `region-view.js` the map of several towns |
| `js/ui/` | panels; `shell.js` is the frame (Menu, View, tour), `panels.js` the five side-panel sections and their sub-tabs, `player-ui.js` the Play a Life hub, `life-planner.js` and `life-story.js` the other two views |
| `css/` | three looks: Heritage house (default), Evening, High contrast. `style.css` (layout), `skin.css` (panels and menus), `themes.css` (base colours; High contrast), `storybook.css` (Heritage house colours), then one file per screen: `heritage.css` and `evening.css` (setup), `town.css`, `life.css`, `character.css`. Use the colour tokens, never raw colours; `tools/contrast-check.py` checks them |
| `js/i18n/` | texts: `<lang>.js` (UI), `<lang>-moments.js`, `<lang>-sentences.js` (engine sentences translated at display time) |
| `js/tests/tests.js` | all the tests, in groups |
| `tools/` | test runner (`edge.py`), screenshots at any window size (`shot.py`), translation checks (`i18n-check.py`), website build (`build-site.py`), art and music import |
| `docs/` | `HANDOFF.md` (the full history and status), `ROADMAP.md`, `TRANSLATING.md`, `WEBSITE.md`, `AUDIO_PROMPTS.md`, `playtest/` (AI playtest reports and measuring scripts) |
| `Idea/Life simulation expansion/` | the Play a Life design package and task cards (PL-00 to PL-17) |

## Rules that must hold
1. **Determinism.** Every random choice uses a seeded stream (`w.rng.<name>`, or `Player.rng(w)` for the played
   person). Never `Math.random()` in the engine. Same seed and settings must give the same history.
2. **Stored fingerprints.** `foundationTests` and others check hashes of whole simulated histories (Classic,
   Malaysia, the report). Never change a stored fingerprint without the owner's approval. If your change moves one,
   you changed how the town behaves: find out why.
   Note: the game's default is 500 founders (Dec 12 2026), but the test page keeps the 100 founders the fingerprints
   were recorded with (`SHIPPED` at the top of `tests.js`).
3. **The town stays the same unless the player acts.** Play a Life features only change things for the played
   person, and only once they have taken part (`w.player.played`). That is how new player features leave the
   fingerprints alone. Engine hooks for the player are one line, guarded by the player's id (see `sport.js`,
   `talent.js`, `goals.js`).
4. **Money moves only through the ledger** (`w.ledger.move / pay / spend`, whole sen). Named sectors (`EMPLOYER`,
   `MERCHANT`, `GENESIS` ...) are the outside world. `w.checkInvariants()` must stay empty.
5. **Texts:** every new key goes into all five languages (`LES.I18n.add(lang, {...})` blocks at the end of each
   file). `python tools/i18n-check.py audit --lang zh-Hans` finds gaps. Plural forms use `{ one, other }` with a
   `count` parameter.
6. **Editing:** files mix CRLF and LF; keep each file's own line endings. Never put a `//` comment in the middle of a
   line before more code (it once switched off every break-up in town).

## Working with the owner
- The owner is Malaysian and learning AI-assisted development: explain things plainly.
- **Plan first:** for anything big, propose a plan (with your recommendation) and wait for approval. The owner
  likes to see a demo.
- **Finish each task properly:** targeted tests, then the full suite, a short entry at the top of HANDOFF section 0,
  and a commit.
- **Branches:** work on your own branch, never force-push, and never merge into `main` without the owner.
- **Private files:** `Prompt for later.txt` and the rest of `Idea/` stay on the owner's laptop and are not in this
  copy. Never ask for them, and never add `Idea/` files to git (except `Idea/Life simulation expansion/`).
- **Claude:** `CLAUDE.md` holds the owner's working rules, and Claude Code reads it automatically. Two of its rules are
  about the owner's own setup: pushing straight to the owner's GitHub, and one task at a time with no parallel
  agents (token cost). Check with the owner how they want these to apply to you.

## Known open points (good places for a fresh look)
- **Balance of Play a Life lives:** careful, gambling and hands-off lives now end apart (average happiness 77, 66 and 69;
  `docs/playtest/scripts/risk-spread.js`). Is that the right size? Health and stress still barely differ between
  styles.
- **Sport:** the arts and (since Dec 12 2026) sport have a "road to pro" card (`player-talent-path.js`,
  `player-sport-path.js`). A played person can only turn pro in sport through try-outs (academy, town club).
- **Small sports:** a town of 150 often has no basketball, tennis or swimming coach
  (`docs/playtest/scripts/coach-count.js`). The player can now train in the city; the town itself is unchanged.
- **Languages:** Play a Life and the setup screen are in all five languages; the rest of the game's panels and the report
  are mostly English. The Chinese is a machine draft waiting for a native speaker's review (`docs/PL-17_REVIEW.md`).
- **Not timed on a real screen:** Story speed (5 days a second, an 80-year life in about 2 hours) was measured in a
  headless browser only.
- **Engine gaps:** about 90 of the 320 moments only describe a reaction, because the engine has no pensions or
  annuities, loans between people or hiring by individuals.
- **Code size:** `js/ui/player-ui.js` and `js/tests/tests.js` are very large single files, and features are often
  added by wrapping earlier functions (`Pl.applyEffects`, `Pl.sportCard` ...). A cleaner structure is welcome, but
  test the fingerprints at every step.
- **Website:** `python tools/build-site.py` builds `dist/`; publishing is the owner's decision (`docs/WEBSITE.md`).
- **Interface checks:** `python tools/shot.py OUT 1366 768 docs/playtest/scripts/ui-fit.js` opens every section, sub-tab, menu and
  setup page in all five languages and reports any label that is cut off (run it at 390 844 for phones too);
  `docs/playtest/scripts/ui-shots.js` saves screenshots of the main screens. The design canvas is linked in HANDOFF.
- Latest AI playtest reports: `docs/playtest/report-2026-12-04-r2.md` (how to run one: `docs/playtest/SOP.md`).
