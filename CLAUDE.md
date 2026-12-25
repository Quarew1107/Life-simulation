# Working rules for Claude on this project

Claude Code reads this file automatically, so these rules apply on any computer. The project's own guide is
`docs/HANDOFF.md`: section 1 explains how the project works, and section 0 is the current to-do list. Read
those first.

## The owner's rules
- **Plan first.** Plan any big feature and get the owner's approval before building it. Ask questions and
  give suggestions before building; the owner likes to see a demo first. Keep the setup screen simple and put
  rarely used settings under Advanced.
- **One task at a time.** Work through tasks in order. Never start parallel sessions or agents (they cost
  too many tokens). When the owner says "split into sessions", they mean separate tasks, done one after another.
- **Finish each task properly:**
  1. Run the targeted tests, then the full suite.
  2. Add a short entry to `docs/HANDOFF.md`.
  3. Commit (github.com/Quarew1107/Life-simulation, private).
  - Push without asking after a significant improvement (Claude judges what is significant; not after every minor
    change), and always when there is no next step left (owner, Dec 1 2026). Never push with failing tests or
    half-done work. If GitHub answers with a 500 error, just retry.
- **Never touch these:**
  - `Prompt for later.txt` (project root): never open, read, search, commit or push it. It holds the owner's
    private notes.
  - `Idea/`: kept off GitHub. The one exception is `Idea/Life simulation expansion/` (the Play a Life design
    package), which the owner allowed on GitHub in Nov 2026 so it can be used on another laptop. Never
    `git add -f` anything else in `Idea/`.
- **Fingerprints:** never change stored fingerprints (Classic, Malaysia, the report check-values) unless the
  owner approves it.

## Play a Life (now on branch `playtest`; `feature/playable-life` was merged into `main` on Dec 3 2026)
- Work one task card (PL-xx) at a time, from `Idea/Life simulation expansion/CLAUDE_OPUS_5_5_MEDIUM_TASK_CARDS.md`.
- Push the feature branch after significant work (see above), never force-push, and never merge into `main` without the owner.
  Stop for review after each card unless the owner says "continue until PL-xx".
- **Owner decisions (PL-00):**
  - a ~5 days/s "Story" speed;
  - the lottery is on but can be hidden;
  - affairs and casual partners sit behind a mature-content switch that is off by default;
  - suicide appears only as non-graphic crisis and support stories, never as an action;
  - leaving town ends control and offers succession.
- Status and next step: see the "Playable Life Mode" item in `docs/HANDOFF.md`.

## Pick up here (Dec 9 2026)
- **Dec 12 2026: `playtest` merged into `main`** (owner's request; merge commit 3b2b399, 987/987 tests). Both branches are level;
  keep working on `playtest` and merge into `main` only when the owner asks.
- **Handover:** the owner is giving the project to another developer (who also uses Claude) for a fresh perspective.
  Their guide is `docs/FOR_DEVELOPERS.md` (layout, rules, tests, known open points). Status, newest first: HANDOFF
  section 0.
- **If you are working for that other developer** (not the owner): follow the owner's rules above. In addition:
  - work on your own branch;
  - agree with the owner how pushing and parallel agents should apply to you;
  - `Prompt for later.txt` and most of `Idea/` are not in your copy: don't look for them.
- **Dec 11 2026:** translations fixed in all languages (engine sentences, `i18n-records.js`) and the new interface built
  ("Pixel town at dusk": `css/skin.css`, `js/ui/shell.js`, five side-panel sections, 3-step setup; HANDOFF has the
  details and the design canvas link). Check the interface with `tools/shot.py` and `docs/playtest/scripts/ui-fit.js`.
- **Dec 11 2026 (later):** colour themes pushed (974/974). **"Real town" street layout built** (`docs/TOWN_LAYOUT_PLAN.md`):
  Setup -> Advanced -> Street layout -> Real town (not the default). Code in `js/data/town-real.js`; `town.js` only
  hands Real towns to it, so Classic and Varied (and their fingerprints) are untouched. Tests: `realTownTests`.
  Next: the owner tries it and says what to change (e.g. more irregular streets, other countries' details).
- **Dec 12 2026:** new games default to 500 founders (owner; the street layout default stays Varied). The test page keeps
  100 founders so the stored fingerprints stay valid (`SHIPPED` in `tests.js`). Later the same day: a sport "road to pro" card,
  playtest round 3 (`docs/playtest/report-2026-12-12-r3.md`) with two bugs fixed; full suite 994/994; committed locally,
  not pushed (ask the owner). The venue-price leak between countries is fixed too (owner approved; no fingerprint moved).
- **Dec 16 2026: the owner's overnight playtest report, all three batches done and pushed** (plan `docs/OVERNIGHT_FIX_PLAN.md`;
  HANDOFF has one entry per batch; full suite 1001/1001, no stored value moved): (1) save safety, cast import cleaning,
  keyboard and dialogs (`inert`, Esc, Space), tour, reduced motion, country and language leaks (incl. Korean particles,
  `I.koFill`); (2) Fit fills the map, people as dots, festival glow at fast speeds, goal-bar caption, phone/tablet sheet
  layout, cast creator; (3) 10 new life moments (`js/sim/player-moments-more.js`: ages 3-5 and seniors) and other wordings
  for 4 repeated moments (`Pl.VARIANTS`). Not done: the report's other 27 events (5B-5D, 5F); `tools/headless.js` fix is
  untested (no Node here). The owner asks before every push.
- **Dec 16 2026 (evening): the owner's evening retest report, Batches 1-3 done** (plan `docs/EVENING_FIX_PLAN.md`; the owner approved
  all my recommendations for its 7 decisions; full suite 1013/1013, no stored value moved): (1) first-load setup inert, country words abroad,
  engine-side cast cleaning, settings ranges, phone setup bar, test groups isolated; (2) Play a Life repeats back off, clinic/grandchild gated,
  elderly-neighbour storyteller; (3) dead `ev.*` copies removed: **edit moment texts only in `js/i18n/<lang>-moments.js`**. Next in the plan:
  the approved decisions (cast RM1bn = sandbox, born-here vs moved-here line, death causes in news, child players' families stay / adults
  asked before moving), then the "do soon" ideas one at a time with a demo. Prison calibration only with the owner's yes (moves fingerprints).
- **Dec 17 2026: the evening plan's "do soon" ideas are all built** (each in HANDOFF section 0 with its plan in `docs/`): milestone race
  (`js/sim/records.js`, race box, Town records), year in review (`js/sim/yearbook.js`, New Year card, News -> Years), town health strip
  (`js/ui/health-ui.js`), continue as your child (`Pl.bestHeir`), 6 memory callbacks, the Lab menu (Compare moved there). All read-only
  where they touch the town (no fingerprint moved). Next ("later, bigger" in `docs/EVENING_FIX_PLAN.md`): life goal at 16-18, ~12 plan
  buttons, Pursuits merge, story camera, challenge cards, God Mode verbs; prison calibration only with the owner's yes.
- **Waiting on the owner (Dec 24):** the skip-nights default; recalibrating prison (2.5-3.7x the real rate; moves fingerprints);
  towns shrinking in long runs. (Zakat abroad, the RM100M goal and RM1bn founders are decided, see `docs/PLAYTEST_DEC23_PLAN.md`.)
- **Dec 24 2026: the Dec 23 playtest report is done and merged into `main`** (three batches; plan, results and the 13 decisions in `docs/PLAYTEST_DEC23_PLAN.md`; the owner let
  Claude decide them). For code: start towns with `app.startWorld` (maps load on demand), new view settings go into `stillKey()` in `main.js`,
  and report wording changes go behind the `show` flag so the check values stay.
- **Dec 24 2026 (later): the Dec 24 playtest report is worked through on `feature/25d-maps`, pushed, not merged into `main`** (the owner decides the merge). Results, decisions and the
  changes that need the owner's yes because they move a stored value: `docs/PLAYTEST_DEC24_PLAN.md`.
- **Dec 25 2026: the evening report of Dec 24 and an own one-hour playtest are worked through** on `feature/25d-maps`: `docs/PLAYTEST_DEC24B_PLAN.md`, `docs/PLAYTEST_DEC25_OWN.md`.
- **Dec 11 2026:** all 13 short sound effects made by code and in the game (`tools/make-sfx.py`, compare on
  `tools/sound-board.html`); the sound effects are ours to use; the licence of the music (Gemini) for a paid game is NOT cleared yet, see `Sound effects/CREDITS.md`.
- **Waiting on the owner:** listening to the new sounds and music in game, publishing (`docs/WEBSITE.md`), and a
  native speaker's review of the Chinese (`docs/PL-17_REVIEW.md`).

## Earlier status (Nov 22 2026)
- **PL-13 done (waiting for the owner's review):** 320 life moments in `js/sim/player-catalog.js` (baby, child,
  teen and senior 50 each, adult 120), English and Chinese texts.
- **PL-14 in progress (plan approved Nov 22 2026):** steps 14.1 (stop budget, whole-life journal) and 14.2 (phone
  layout), 14.3 (family cards, school comparison, story by stage), 14.4 (keys, focus, pop-up cap, Chinese at
  320 px) and 14.5 (live timing: Story = 5 days/s; an 80-year life is about 1 h 55 min to 2 h 10 min) done.
  **PL-14 is complete.**
- **PL-15 done (Nov 22 2026):** final integration matrix (`playMatrixTests`), full suite 556/556; results and the
  known issues are in HANDOFF. **Next needs the owner:** PL-16 done without Vite (Dec 3 2026: `tools/build-site.py` builds `dist/`; publishing is the owner's call, see `docs/WEBSITE.md`; `main` now includes everything up to talent careers); PL-17 (full
  Chinese) **steps 1-5 done** (all screens, the report, and the engine's sentences via display-time sentence patterns in
  `js/i18n/zh-Hans-sentences.js`; English and fingerprints unchanged). Step 6 (dates, data descriptions) done too;
  The owner's review fixes (Nov 23: gaps found by a screen scanner, Chinese-only layout, deleting saved people on
  setup) are done too. **Left: a native speaker's review** (`docs/PL-17_REVIEW.md`); merging into `main` is the owner's call. Details in the HANDOFF "Playable Life Mode" item.
  The notes below describe the state before PL-13.
- **Done:** PL-00 to PL-12, the owner's extra requests, and the My life redesign (steps 1-5).
  - The redesign: view A Hub (the default), B Planner and C Story. Plans are checked before they are
    queued; important decisions stop the clock; the character decides everyday ones at fast speeds; big
    moments slow the game to 1x.
  - Last commit `a2358bf`; full suite 534/534.
- **Next:** ask the owner first. Either they give feedback after trying the three views, or **PL-13**
  (catalogue rollout in small tranches of 5-10 events, from `Idea/Life simulation expansion/ALL_EVENTS_REVIEW.md`).
  - Mark each new event important or everyday in `Player.IMPORTANT` (`js/sim/player-flow.js`).
  - Add its texts to `js/i18n/en.js` and `js/i18n/zh-Hans.js`, with the same keys in both.
- **Not checked live yet:** the 1x slow-down and the 10-second resume on a visible screen. They were
  checked by stepping the game by hand, because the preview pane does not run the game loop while hidden.
- **Where the Play a Life code lives:**
  - `js/sim/player*.js` (engine side; `player-flow.js` holds the check, auto-decide, moments and clock
    rules);
  - `js/ui/player-ui.js` (hub and shared parts, `UI._life`), `js/ui/life-story.js` (view C),
    `js/ui/life-planner.js` (view B);
  - tests in `js/tests/tests.js` (`play*Tests`).
- **Working pattern:**
  - Make engine edits with small scripts that replace exact text and keep each file's line endings
    (files mix CRLF and LF).
  - Run the new test group, then all `play*Tests` groups, then the full suite in the background (never two
    headless browsers at once; never start it with `&`).
  - Update HANDOFF, then commit and push to the working branch (now `playtest`).

## Practical notes
- **Tests: `python tools/test.py`** runs everything (browser suite, checks on the real page, Node, website copy) and must end ALL GREEN;
  about 17 minutes, in the background. Parts: `python tools/test.py browser|node|game|dist [names]`. Counts: `docs/TEST_COUNTS.md` only.
  - It needs Python, the `websockets` package and Edge; Node comes from VS Code. Run only one headless browser at a time.
- **Translations:** `python tools/i18n-check.py audit|scan --lang <code>` finds untranslated data names and
  English left on screen (any language); how to add a language: `docs/TRANSLATING.md`.
- **Previewing:** the `life-sim` server in `.claude/launch.json` (python http.server on port 8765; local only, not on GitHub). Scripts are
  cached, so reload them with `fetch(src, {cache: 'reload'})` before `location.reload()`.
- **Editing a line of engine code:** never put a `//` comment in the middle of a line before more code. It
  comments out the rest of the line (this once switched off every breakup in town; the fingerprint tests caught it).
- **The owner:** Malaysian (RM, Malaysian context), learning AI-assisted development. Explain things plainly.
