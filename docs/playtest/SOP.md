# Playtest SOP: one simulated-player bug hunter (Dec 2026)

**Goal:** find bugs, and judge how a life *feels* to play. One agent simulates many players through scripts (cheap and
broad), then checks a few things in the browser (expensive, so kept short). It writes one concise report.

**Who runs it:** one agent (Sonnet; Haiku is fine for Part A alone), on branch `playtest`. Claude (Opus) checks every
finding before it counts as a bug.

## 0. Rules for the agent
- Never open `Prompt for later.txt` or `Idea/`. Edit no existing file. Don't commit or push.
- Write only in `docs/playtest/`: scripts in `scripts/`, the report as `report-<date>.md`.
- Run one headless browser at a time, in the foreground (never with `&`). Each run must take less than 5 minutes.
- Budget: at most 12 script runs and 30 browser actions. Stop early if nothing new turns up.

## 1. How a script plays a life
Run code with `python tools/edge.py tests.html "await (await fetch('docs/playtest/scripts/<f>.js')).text().then(eval)" 600`.
Write each script as an async IIFE that returns a short text (example: `tools/talent-balance.js`).
- **Build:** `LES.Countries.ensure(cfg)`, then `w = new LES.World(cfg)` with `play: 'random'`, then `LES.Player.begin(w)`.
  `cfg` = `LES.DEFAULTS`, plus the country's `LES.Countries.get(c).defaults`, plus the test's settings.
- **Each day:** `w.step()`. For every item in `w.player.inbox`, the persona picks a choice id from the event's
  choices (`LES.Player.eventById(item.ev).choices`) and calls `LES.Player.choose(w, item.uid, id)`. If that returns
  `{error}`, try the next choice. Otherwise call `LES.Player.autoDecide(w, item.uid)`.
- **Own plans:** now and then the persona queues an action with `LES.Player.plan(w, kind, args)`. Look up the kinds in
  `LES.Player.HANDLERS`. Count how many plans are refused, and why.
- **The played person:** `LES.Player.person(w)`. Examples of how the tests drive it: `playMatrixTests` and the other
  `play*Tests` in `js/tests/tests.js`.

## 2. Personas (each one is a choice policy)
| Persona | How it chooses |
|---|---|
| Careful saver | Safest or cheapest option; studies and saves; avoids risk |
| Gambler / entrepreneur | Riskiest option; starts businesses; takes loans; plays the lottery |
| Family first | Marriage, children, helping relatives |
| Chaos | Random choice; random plans, including ones that make no sense (they should be refused, not crash) |
| Hands-off | Never chooses: everything is auto-decided (the default path) |

## 3. Test matrix (spread it out; don't test every combination)
- **Countries:** my, uk, us, cn (each persona at least once, in a different country).
- **Start:** a baby (whole life), a teen, an adult, an elder.
- **Settings:** Malaysia defaults; harsh (volatile economy, safety net off, expensive education, unequal wealth);
  Classic preset; talent off and society off; the mature-content switch on.
- **Limits:**
  - a whole life to death (up to 100 years);
  - a tiny town (20 people) and a big one (600);
  - save, then load, in the middle of a life (the hashes must match);
  - 1000 junk plans in one day (Chaos);
  - almost no money and a huge fortune.

## 4. What to record
- **Yearly, for the played person:** age, health, happiness, stress, energy, cash, net worth, job, education,
  partner, number of children, and the decisions this year (asked, auto-decided, refused plans).
- **Automatic bug flags:**
  - an exception (with its stack);
  - an invariant error (`w.checkInvariants()`);
  - a NaN, Infinity or undefined value;
  - a stat outside its range;
  - a stat that jumps more than 40 points in one day;
  - a stat stuck at the same value for 5 or more years;
  - an inbox item that never clears;
  - the played person disappearing;
  - the same moment more than 3 times in one life;
  - the save/load hashes not matching.
- **Experience numbers:**
  - decisions per year (fewer than 2 feels empty; more than 40 feels like a chore);
  - the longest gap with nothing for the player to do;
  - the share of choices with no visible effect;
  - how often plans are refused;
  - how different the personas' end results are (if all lives end alike, choices don't matter);
  - age at death and the cause.

## 5. Browser check (short; Sonnet)
The life-sim preview runs at http://localhost:8765. Read pages with `read_page` or `find`. Take a screenshot only to judge
the look, at `scale: 0.5`.
1. Start a Play a Life world.
2. Answer one important decision yourself; use Planner once and Story once.
3. Watch the stats change over one in-game year at 10 days a second.
4. Switch to Chinese once.
5. Check `read_console_messages` for errors.

Note anything confusing, slow, cut off or untranslated.

## 6. Report (concise: about one page)
1. **Bugs.** For each: severity (crash / wrong / odd), how to reproduce it (script, seed, day), what was expected
   and what happened, and the evidence. Mark it "confirmed" only if a second run showed it again.
2. **Experience by persona.** One line each: what the life was like, its end state, and the best and worst moment.
3. **Balance.** Stats or choices that are too strong, too weak or never used, with the numbers.
4. **Top 5 suggestions**, in order of value to players.
5. **Cost.** Script runs, browser actions, and anything not tested.

## 7. After the report (Claude)
1. Check each bug: reproduce it, or mark it "not a bug" with the reason.
2. Give the owner a short sorted list.
3. The owner picks the fixes. Fixes go one at a time, each with tests, on `playtest` (or a new branch).
