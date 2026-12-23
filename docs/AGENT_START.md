# Start here: for another AI agent working on this game (Dec 18 2026)

> **Out of date since Dec 23 2026 (kept for its working rules).** The town is now shown in one 2.5D view, and all of its art is drawn by code
> ("Storybook Ink", `docs/STYLE_SHEET.md`; code in `js/render/iso*.js`, `ink-portrait.js`). The imported pictures (`assets/art`),
> `art.js`, `artpack.js` and `tiles.js` are gone, so section 2 (the art job) and the art files in section 1 no longer apply. New art is
> drawn in code, never imported. `tools/art*` belong to the old pictures and are not used by the game.

You are joining **Life Evolution Simulator**, a browser game in plain JavaScript and HTML canvas (no build step, no
Node on the owner's laptop). The owner is Darren, a Malaysian learner of AI-assisted development: explain things
plainly. Claude (another AI) also works on this project from time to time and must be able to pick up where you
left off, so the hand-over rules below matter as much as the code.

## 1. Read these first, in this order (do not change anything yet)
1. `CLAUDE.md`: the owner's working rules. **They apply to you too**, word for word (plan first, one task at a
   time, tests before commits, never touch `Prompt for later.txt`, never push `Idea/` except
   `Idea/Life simulation expansion/`, never change stored fingerprints without the owner's yes).
2. `docs/HANDOFF.md`, section 1 (how the project works), then section 0 (what was done lately, newest first).
3. `docs/FOR_DEVELOPERS.md`: folder layout, tests, known open points.
4. **For the art work:**
   - `js/render/artpack.js` (how image packs are loaded and how people are repainted from mask colours);
   - `js/render/art.js`, `js/render/sprites.js`, `js/render/room.js`, `js/render/public-room.js`, `js/render/portrait.js` (where each picture is drawn, and the code-drawn fallbacks);
   - `tools/art-import.py` (turns big AI pictures into small game sprites);
   - `tools/art/manifest-*.json` (every sprite: its id, size and order) and `tools/art/palette.json`;
   - `assets/art/art-*.js` (the packs the game loads now);
   - the local folder `Idea/Art upgrade/` (`README.md`, `docs/TECH_REVIEW.md` with the art rules and sizes, `phases/` with the earlier ChatGPT pictures). It stays on this laptop and never goes to GitHub.
5. The current game itself: start `python -m http.server 8765` in the project folder and open
   `http://localhost:8765` (or open `index.html`). Look at the town close up and far out, at night, inside a home,
   and in Play a Life.

When you have read everything, write a short summary for the owner (5-10 lines): what the game is, how the art is
made now, and your plan for the art. **Wait for the owner's approval before building anything.**

## 2. Your main job: redo the game art
- **How the art works now:** about 16 batches of ChatGPT pictures (Nov 2026) were imported with
  `tools/art-import.py`, which makes them small and snaps their colours to the palette. People are drawn in mask
  colours (skin red, hair green, top blue, bottom yellow, shoes cyan, headwear orange) and repainted per person
  in the game. Roads, ground and lighting are still drawn by code.
- **Keep the plumbing:** the sprite ids and sizes in the manifests, the mask colours, the 3/4 top-down view, the
  16 px map tile and the packs embedded as `.js` data. Then the game code does not need to change for new
  pictures. If you want different sizes or a different style, plan it with the owner first: renderer and memory
  changes follow.
- **What the owner learned with Nano Banana 3 (Dec 16):** attaching a screenshot and asking for "the same scene in
  style X" gave nearly the same picture every time. Describe scenes in words instead, and use a style reference
  sheet only once a style is chosen.
- **Work in batches,** like before: one style test, then one style reference sheet, then one pilot (a kampung home
  outside and inside, 6 people), then the rest by manifest. Show the owner each step before the next.
- **Nano Banana 3:** check whether you can call it yourself (Google's image model, Dec 2026; reported API model
  id `gemini-nano-banana-3`; transparent PNG output is supported). If you can:
  - the API key comes from the owner, kept in an environment variable, never in a file and never committed;
  - save raw pictures under `Idea/Art upgrade/phases/<batch>/` (local only), import them with
    `tools/art-import.py`, and copy only the resulting `assets/art/art-<batch>.js` into the game;
  - tell the owner how many pictures you generated (it costs money).

  If you cannot call it, write the prompts for the owner to paste instead.

## 3. Tests (run before every commit)
- `python tools/edge.py tests.html "await LES_TESTS.runAll(), document.getElementById('out').textContent" 2700`
  runs the full suite in headless Microsoft Edge. It takes 20-40 minutes and must end "0 failed". Run only one
  headless browser at a time.
- Art groups to run first: `townArtTests`, `peopleArtTests`, `buildingArtTests`, `roomTests`, `publicRoomTests`,
  `festivalArtTests`, `sportArtTests`, `talentArtTests`
  (`await LES_TESTS.townArtTests()`, ...).
- **Fingerprints:** pictures must never change the simulation. If a test about a stored fingerprint or report
  check-value fails, stop and tell the owner.
- **Screenshots:** `python tools/shot.py OUT_DIR WIDTH HEIGHT steps.js`.

## 4. Hand-over rules (so Claude can continue after you)
- **Branch:** work on `gemini-art`, made from `playtest`. Never force-push, never merge into `main` or `playtest`
  yourself; the owner decides.
- **Commits:** small, one theme each, a clear message. End each message with `Co-Authored-By: Gemini`.
- **After each piece of work,** add an entry at the top of `docs/HANDOFF.md` section 0, starting
  "**(Gemini) ...**": what changed, which files, the tests and their result, what is left. Same plain style as the
  entries below it.
- **Keep a short running log** in `docs/AGENT_LOG.md` (date, what you did, where you stopped, the next step). Claude
  reads it first when it takes over.
- **Line endings:** files mix CRLF and LF; keep each file's own. **Never put a `//` comment in the middle of a line
  before more code.**
- **Texts:** any new on-screen text needs the same key in all 5 languages: `js/i18n/en.js`, `zh-Hans.js`, `ja.js`,
  `ko.js`, `es.js`. Life-moment texts go in the `-moments.js` files.
- **Ask the owner before you push.**
