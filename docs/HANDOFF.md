# Handoff: state of the project and what to do next

Written so a new developer (or a new Claude session) can continue without the earlier
conversation. Branches on `Quarew1107/Life-simulation`: `playtest` (newest work) and `main` (up to Dec 3 2026).
Last update: Dec 9 2026. **New developer? Start with `docs/FOR_DEVELOPERS.md`.**

## 1. How the project works (read first)
- Plain JavaScript, no build step, runs from `index.html` opened as a file (file://). Every
  module is an IIFE that adds to the global `LES`. Script order is in `index.html`; the
  Node harness `tools/headless.js` loads the same `core/`, `data/`, `sim/` scripts.
- **Determinism:** seeded RNG streams (`w.rng.<name>`). Same seed + same settings = same
  history. Never use `Math.random()` in the engine.
- **Money:** integer sen through `w.ledger` only (`move/pay/spend`); named sectors are the
  outside world. `w.checkInvariants()` must stay empty.
- **Systems:** optional features are `LES.Systems` plug-ins (`js/sim/systems.js` lists the
  hooks). With all of them off, the Classic preset reproduces the original engine exactly;
  `foundationTests` checks stored fingerprints (`stableHash`). Keep that test green.
- **Tests:** `node tools/headless.js tests` (engine checks, ~4 min; the map-tile, looks and report checks need a canvas or the UI and run only in `tests.html`, 142 in all) or `tests.html` in a browser. Without Node,
  open `tests.html` (from disk is fine) and click Run all tests: ~2 min in Edge.
  Calibration: `node tools/headless.js calib`. Benchmarks: `node tools/headless.js bench founders=400 years=10`.
- Docs: `README.md` (features), `docs/ROADMAP.md` (phases, decisions, Malaysian figures).
- `Idea/` (the owner's design notes, task cards and content designs) lives only on the owner's computer:
  it is in `.gitignore` and must never be committed or pushed. References to `Idea/...` below point there.
  Exception (owner, Nov 2026): `Idea/Life simulation expansion/` (the Play a Life design package) is in the repo.
- Another laptop: `docs/NEW_LAPTOP.md`. Claude's working rules: `CLAUDE.md`.

## 0. Where to pick up (status at the end of the last session)

- **Dec 25 2026 (own playtest, on `feature/25d-maps`, local):** one hour; results in `docs/PLAYTEST_DEC25_OWN.md`. Worst: the clock stopped at the birth in Start at Birth (also in the pushed `53c7f7b`), and decisions held the clock out of sight (phones, Planner). For developers: a decision always wins over other cards (`body:has(#life-say:not(.hidden))` in `css/town.css`); a page check fails on any page error; `UI.sheet.phone()` tells the phone layout. No stored fingerprint moved.
- **Dec 25 2026 (evening playtest report of Dec 24, on `feature/25d-maps`, local):** 16 faults fixed, each seen first on the old version; results in `docs/PLAYTEST_DEC24B_PLAN.md`. For developers: a window that opens by itself gives its title `data-first` so that Space chooses nothing; `UI.sheet.fold()` / `unfold()` for the phone panel; `I.land(pack)` for the country's name in a sentence; `Keep.save` may overlap, the latest day wins. No stored fingerprint moved.
- **Dec 24 2026 (playtest report of Dec 24, on `feature/25d-maps`, pushed at the owner's request, not merged into `main`): safe to come back to, fair challenges, first minutes.** Results, the 8 decisions and what waits for the owner: `docs/PLAYTEST_DEC24_PLAN.md`. For developers: autosave and Continue are in `js/ui/keep.js` (records `auto` and `before`); when the file format changes, raise `Save.VERSION` and add a step to `Save.MIGRATE` (a renamed job or business: one line in `Save.MOVED`); `app.pickSpeed` is the player's own speed choice, `app.setSpeed` anything else; `app.reading()` = a window is open, the clock waits; challenge results come from `CH.result(w)` (monthly history), marks from `CH.mark(w)`; page checks go into `tools/game-checks.js`. No stored fingerprint moved. Tests: `delistTests`, `shippedTests`, `saveVersionTests`, `firstMinutesTests`, `storySurfaceTests`.
- **Dec 24 2026: `feature/25d-maps` merged into `main` again (owner's request), with all three batches below.** Both branches are level; ask the owner before the next push or merge.
- **Dec 24 2026 (playtest report of Dec 23, Batch 3 of 3): the 13 design decisions, made by Claude at the owner's request (no stored value moved).** The table with every decision and its reason is in `docs/PLAYTEST_DEC23_PLAN.md`; the owner may change any of them. In short: heads-up lines in the setup, debt consequences and crime case numbers shown, at most 6 stops for the same important question (`Pl.REPEAT_IMPORTANT`), a teenager's family does not leave unasked, neutral Spanish and Chinese wording, unused texts and styles removed. **Still needs the owner's yes: recalibrating prison (moves fingerprints).** Not checked: a real phone, a screen reader, native speakers for the new texts.
- **Dec 24 2026 (playtest report of Dec 23, Batch 2 of 3): signs of life, phones, speed (no stored value moved).** Item by item: `docs/PLAYTEST_DEC23_PLAN.md`; tests: `dec23Tests`. For developers:
  - *Maps on demand:* `index.html` loads only the five `mixed-*` maps. Start a town with `app.startWorld(cfg, then)`, which waits for `LES.TownMaps.ready`; `app.newWorld` is for a town whose map is already here. A missing map is an error, never another town. `tests.html` still loads all 30.
  - *Drawing:* while paused the frame is skipped unless `stillKey()` in `main.js` changes or an input wakes it (`app.wake()`). Add new view settings to that key. Moving things (smoke, rain) use `clock`, which stands still with the town.
  - *People out for a walk:* `outNow` and `stroll` in `renderer.js`. Drawing only, by a fixed rule per person and day.
  - *Report:* `pageCss()` in `report.js` is the style a player sees; the old style stays for the check values.
- **Dec 24 2026 (playtest report of Dec 23, Batch 1 of 3): the correctness faults (suite 1689 checks, no stored value moved).** Plan and the result per fault: `docs/PLAYTEST_DEC23_PLAN.md`; tests: `dec23Tests`. Good to know: the report has a `show` flag (`R.html(w, prev, inApp, show)`). The stored check values are made without it, so wording fixes go behind the flag. A newspaper issue has two lists: `stories` (plain, read by the check values) and `varied` (shown to the player).
- **Dec 23 2026 (new interface, step 9 of 9): final playtest; the new interface is finished (full suite 1680/1680, no stored value moved; pushed and merged into `main` on Dec 23 2026 at the owner's request; the owner has not played it yet).** Report: `docs/playtest/report-2026-12-23-new-ui.md` (16 years at top speed, whole lives, three old saves, 5 languages, phone and small laptop, keyboard, every dialog). Eleven faults found and fixed, mostly on phones: the open panel no longer hides the home or person you look at (`sheetPad` in `js/ui/town.js` tells the renderer which part of the map is free), "Add a person" is back in the phone menu, bigger buttons, the paler colours in Heritage house are readable (`--mixp`). New check in `isoRoomTests`. Not checked: a real phone, a screen reader. **Next: the owner plays it and says what to change; ask before every later push.**
- **Dec 23 2026 (new interface, step 8 of 9): the flat map and the old pictures are gone (full suite 1679/1679, no stored value moved; committed locally, not pushed).** There is one view of the town now, the 2.5D one, and nothing in the game is an imported picture.
  - *Removed:* `assets/art/` (16 files, 3.8 MB), `js/render/art.js`, `tiles.js`, `artpack.js`, the old drawing inside `renderer.js`, `room.js`, `public-room.js`, `sprites.js`, `portrait.js` and `ambience.js`, the "2.5D view" button, the four colour themes nobody can choose any more (Daylight, Kampung, Pasar Malam, Dusk as a theme), the style rules of the old setup page, and 15 texts in each language. A theme saved in the browser earlier leads to Heritage house; High contrast stays High contrast.
  - *Kept and moved:* the camera, clicks, who is where at what hour (`renderer.js`, now half as long; `iso.js` builds on it), the room plans and places (`room.js`, `public-room.js`), the looks of each person (`sprites.js`: only `lookOf` and the outfits). The room plans were laid out with the sizes of the old furniture pictures: those sizes are now a small table, `js/data/room-pieces.js` (`LES.RoomPieces`).
  - *Kept, without a button:* the older street generators (`town.js`, `town-real.js`): the stored fingerprints are recorded on their towns, and old saves carry their own streets. `tools/art*` (the import tools for the old pictures) are no longer used by the game but were left alone. The demo pages in `tools/iso-kit/drafts/ui/` still open.
  - *Tests:* new `oneViewTests` (no old picture code left, every piece of furniture has a size and a drawing, an older save opens and draws, old theme choices lead to one of the three looks). Removed, because they only checked the old drawing:
    - A map tile painted on its own matches the same area of a bigger painting (no seams), night lights too
    - When a building changes, only the tiles it touches are painted again
    - The tile cache stays under its memory cap and keeps the tiles on screen
    - Every kind of building with a picture is drawn from it in all four countries; homes by country and version; only plots without a fitting picture keep the code look
    - The whole town paints in all four countries, with and without snow; switching the pictures off brings back the code-drawn look
    - Phase 8: lakes, hills, forests, parks, golf, fields, lots and building sites are drawn from their pictures, with no lit windows
    - A picture-drawn office tower lights its own windows at night, and a picture-drawn school still carries its name sign
    - Roads, pavements, fences and yards are drawn from the Phase 7 street pictures (all four countries have their road kit)
    - With the pictures, a map tile painted on its own matches the same area of a bigger painting (no seams)
    - Painting the map with the pictures takes no more than 10% longer than without them
    - Painting the town from the pictures leaves the simulation exactly as without it
    - New looks (glasses, beards, songkok, kopiah, cap, turban) change the sprite in every view they should
    - Each new look (6 hairstyles, round spectacles, goatee, beanie) draws differently
    - The eight new outfits draw differently
    - Three body builds draw differently (slim < average < broad)
    - Sitting is one row shorter than standing; children never sit
    - Empty shops: a rent banner on about one in three; shutters, posters and clean fronts for the rest
    - Shophouses, shops and office towers come in three versions, fixed by the building
    - The yard goes foundations -> frame -> nearly finished, moving on every 60 days; before the first day it shows the frame
    - A new yard stage repaints only the yard's own tiles
    - Winter ground: grass and lawns frosty in winter, white under snow; roads and a green shopfront unchanged; nothing outside winter
    - A painted map area has no holes in its ground (grass, paving, roads)
    - The art packs load (embedded image data, works from file://)
    - A repainted person has no mask colours left, and her tudung is her scarf colour
    - Without the art packs the town is drawn as before (no inside view, no error)
    - Portrait, album and keepsake art is loaded
    - 120 portraits (babies to elders, scarves, hats, glasses, beards) are fully painted
    - Every portrait kind has two eyes side by side and a mouth below them, found on its own face (expressions are drawn there)
    - A tudung in a portrait takes her scarf colour
    - The sculpture garden has its two sculptures and the busker's spot
    - Each sports building fits its plot (the picture is used, not a stand-in)
    - The old look stays the default
    - ...and it can be switched off again
    - None of these screens uses an old picture any more (replaced)
  - *Checked:* the real game in all three looks, at 1280x800 and phone size: town, home and school from inside, character page, Appearance page, several towns, UK, US and China. Three saves made with real older versions (Dec 16, Varied and Real streets; Nov 25, rules revision 12) open, draw with their own streets and live on for 30 days without faults. Languages: no gaps. The inside view takes about 9 ms per picture in the test browser, 19 ms when everything in it changes. Not checked: a real phone, a screen reader.
- **Dec 23 2026 (new interface, step 7 of 9): the last screens leave the old pictures (full suite 1707/1707, no stored value moved; committed locally, not pushed; the owner has not looked yet).**
  - *How it was found:* a script walked through every screen in the real game and counted each use of an old picture. Before: the album, the moment card, the record fireworks, the map of several towns, the Story page's hidden plan, a hidden preview on the character page. After: none. The people lists and portraits were already new.
  - *Album and moment card* (`js/render/album-art.js`, `LES.AlbumArt`): 14 painted places, 4 frames, 4 effects; the people are the figures of the town, at their age that day and dressed for it. Weddings follow the couple and the country (pelamin, double happiness, flower arch). A loss shows the person's portrait with candles. `AL.cast` decides who is in the photo; nothing new is saved.
  - *Map of several towns* (`js/render/region-view.js`, rewritten): the real 2.5D towns (`LES.Iso.picture`, one still picture per town, made one per frame) in a tilted countryside with fields, trees, railway and highway. Commuters, moving arrows, gang turf, floods, rain, labels, hover and click work as before. The arrangement that is drawn biggest is chosen (`RM.options(region, true)`). Labels are now in all 5 languages (they were English only). *Gone:* the colour key for districts, because the buildings themselves are shown.
  - *Record fireworks:* the festival bursts (`LES.IsoAir.burst`).
  - *Portraits* are drawn in ink everywhere now, also with the flat map.
  - *Small fixes:* dark patches at the edge of the map while the ground is still being painted; with several towns in a low window the hint and part of the race box step aside for the round buttons; town names on a phone in Evening.
  - *Left for step 8:* the flat map and its rooms still use the old pictures; the inside view reads the sizes of old furniture pictures (`room.js`), so those sizes must be kept in a small table before `assets/art` goes. The mini-map stays a colour plan of the districts.
  - *Tests:* `newPictureTests` (it also counts uses of old pictures). Not checked: a real phone, a screen reader.
  - **Next:** step 8, remove the old 2D map and pictures in a commit of its own, when the owner says so.
- **Dec 23 2026 (new interface, steps 4 to 6 of 9): My life, the character page and 25 more maps (full suite 1697/1697, no stored value moved; committed locally, not pushed; the owner has not looked yet).**
  - *Step 4, My life* (`css/life.css`, `js/ui/life-play.js`): on a computer, choosing My life leaves the map free. Top left a character card (press the name to see your character); the areas of life are buttons round the portrait (Heritage house) or in the dock (Evening), and "Town" goes back. A decision is a bubble at your character: above, below or beside them; at their building while they are indoors; without a tail when they are off screen. In Evening it is a panel with a portrait at the bottom. An area opens the info panel; Hub, Planner and Story are still there. Phones keep everything in the sheet. Every button is one of My life's own (`UI._life`), so no rule changed.
  - *Step 5, character page* (`css/character.css`, `js/ui/character-room.js`, `js/render/character-room.js`): the room fills the window, the person stands in a mirror between two shelves; barber's shop in Heritage house, dressing room in Evening. Three tabs (six on small screens). It wraps `UI.openCastCreator`: the form, its fields and its saving in `cast-ui.js` are unchanged.
  - *Step 6, maps*: 25 maps in `js/data/maps/` (capital, industrial, university, resort, farming; five sizes), so all 30 exist. Plans in `tools/map-plans-types.py` (letters, can be edited by hand), first drafts by `tools/plan-quarters.py`, drawn by `tools/draw-maps.py`. The four approved Mixed maps are unchanged.
  - *Decided:* the computer-made villages (smallest size) of capital, industrial, university and resort have no room for some cheap homes and the rice field; capital and resort had none for the poorest. The drawn villages have the same homes as a Mixed village (336 places instead of 264 to 288). `designedMapTests` allows exactly that and nothing else; every other map keeps the old limits (within 10%).
  - *Old saves:* a save holds its whole town, so a capital or farming town saved before keeps its streets.
  - *Checked in the real game:* no button of the old My life is missing (adult 114, child 67; compared by script in both designs, same person and seed). Lives played with the real buttons (`docs/playtest/scripts/my-life.js`): in both designs one from birth into adulthood and one old age to death with an heir taking over; 1,014 decisions, no fault. Three saved people opened and saved in all tabs: the same result as the old page. Windows 1100 to 1920 wide, 390x844, large text, High contrast; screens in all five languages; number keys.
  - *Tests:* `lifeScreenTests`; `designedMapTests` now covers 30 maps and takes a part of the names (`designedMapTests(/kampung/)`). Not checked: a real phone, a screen reader.
  - *Known, older than this work:* editing a saved person drops the note of the country they were made in, so they count as born in the country you play next.
  - **Next:** step 7, move the last users of the old pictures (album, records, people lists, cast creator, map of several towns), when the owner says so.
- **Dec 23 2026 (new interface, step 3 of 9): the town screen in the new designs (full suite 1245/1245, no stored value moved; committed locally, not pushed; the owner has not looked yet).**
  - *Layout:* the map fills the window and the parts float over it. Heritage house and High contrast: date and race box top left, the round portrait bottom left with a fan of section buttons (a click on the portrait folds it, remembered in `les-fan`), time bar and menu bottom right, info panel right. Evening: the same parts, with the section buttons as a dock bottom middle and the date bottom left (top left below 1181 px and with large text). Phones: the panel is a sheet above the buttons; the race box steps aside while it is open.
  - *Code:* `css/town.css` (all of it, loaded last) and `js/ui/town.js` (portrait, panel that closes, measuring, line icons). `index.html` keeps the same elements and ids, so `panels.js`, `main.js` and `sheet.js` work as before. `UI.panel(true / false)` opens and closes the info panel (new × button); choosing a section, a person or a building opens it.
  - *Map:* `renderer.pad` says what is covered; `midX / midY` are the middle of the free part, used by follow, centre, turn, zoom, the inside view and the map of several towns. A person picked under the opening panel is moved into view. While the panel is closed its page is not redrawn.
  - *Colours:* `css/town.css` gives the town's parts the design's colours by setting the old names (`--panel`, `--gold`, ...) on them. My life, the character page and the album keep the five old themes until steps 4, 5 and 7. Charts read the colours of the panel they stand in.
  - *Checked in the real game:* every button of the old screen is there (`docs/TOWN_SCREEN_LIST.md`, 124 controls, compared by script in Heritage and Evening); new: the portrait and ×. Town covered at 1280×800: 40-45% with the panel open (51% before), 19% closed; phone 29-33% lowered (46% before), 57-59% half open (59% before). Sizes 900 to 1920 px wide and 390×844, large text, High contrast, some screens in each of the 5 languages, tour, dialogs, three towns, My life's three views.
  - *Tests:* `townScreenTests`. Not checked: a real phone, a screen reader.
  - **Next:** step 4, My life in both designs.
- **Dec 23 2026 (new interface, step 2 of 9): the setup page in Evening, and the switch between the designs (full suite 1240/1240, no stored value moved; committed locally, not pushed; the owner has not looked yet).**
  - *Switch:* Menu -> Appearance -> Design, and the half-dark circle in the setup's top bar. `UI.design()` = `heritage`, `evening` or `contrast`; `UI.setDesign(id)` changes it at once and remembers it (`les-look`: `design`; High contrast is still `theme: 'contrast'`). `html[data-design=evening]` is set by `js/ui/shell.js`, and before the first paint in `index.html`. The event `les-look` tells an open setup page to lay itself out again.
  - *Page:* still one form in `js/ui/setup.js`; Evening is `css/evening.css` (other colours, other layout), so nothing typed is lost. In a wide Evening window the field with the town's name moves to the top left (`#su-title`). Pictures: `SetupRoom.draw({ evening })` (sunset, hills, stone plinth) and `SetupArt.town({ evening })` (blue shade, lit windows). The small pictures stay in daylight, so they can be recognised.
  - *Decided:* the five older colour themes are now called "Colours of the other screens" and stay until step 8. In Evening those screens use Dusk unless the player picked a theme.
  - *Checked in the real game:* both designs and High contrast; typed values, open question and keyboard focus kept while switching; Evening in five languages (not every page in every language), 1280x800, 1280x660, 1100x760, 1920x1080, 390x844, large text; a game started from it. *Not checked:* a real phone, a screen reader.
  - **Next:** step 3, the town screen in both designs (first the written list of every button of today).
- **Dec 23 2026 (new interface, step 1 of 9): the setup page is in the Heritage house design (full suite 1238/1238, no stored value moved; committed locally, not pushed; the owner has not looked yet).** Plan: `docs/NEW_UI_BUILD_PLAN.md` (approved, with three looks: Heritage house, Evening, High contrast).
  - *Page:* `js/ui/setup.js` (same form and `readForm` as before, new layout), `css/heritage.css`, `js/ui/plaque.js` (frames and line icons, for all later screens), `js/render/setup-room.js` (tiles, daylight, table; the model comes from `setup-art.js`). Page 3 has a list of questions on the left and the answers below; My people and Advanced open as a tall panel. The setup keeps this look in every colour theme except High contrast, until step 2 adds Evening. Under 961 px wide or 600 px high it becomes one column.
  - *Seed:* `LES.Setup.newSeed()` fills in a new one each time the setup opens; you can type one under Advanced. `LES.DEFAULTS.seed` is unchanged (tests).
  - *Streets:* new games always use the hand-designed maps (`layout: 'designed'`); the setting is marked `gone` and is still valid for old saves. Town styles without a map quietly get the old Varied streets until step 6. The presets no longer choose the streets, so `presetOf` ignores them. A new game opens in 2.5D unless the player switched it off.
  - *Warnings:* `validateConfig` also returns `problems` and `heads` (`{ key, id, p }`, texts `sv.<id>`): each shows beside its field, and a line beside Start jumps to a mistake. Three heads-ups are left (runs slowly, starts very rich, map too small); the others became help lines (`sh.<key>`) or are gone. The old warning sentences in `js/i18n/*-sentences.js` are unused now.
  - *Fixed:* trees abroad were drawn five in a row; "County town" was half English.
  - *Tests:* new `heritageSetupTests`; five checks about old warnings and the old street default were changed to the new rules.
  - *Checked in the real game:* all pages in five languages (not every page in every language), 1280x800, 1280x640, 1920x1080, 390x844, large text, High contrast; started games in Malaysia, China and the US, and Classic rules; saved and loaded; real key presses for Tab, arrows, Enter and Space. *Not checked:* a real phone, a screen reader, a long list of saved people.
  - **Next:** step 2, the setup page in Evening and the switch in Menu -> Appearance.
- **Dec 23 2026 (new interface, the choice): C1 (Heritage house) becomes the default, C3 (Evening) a choice; the build plan `docs/NEW_UI_BUILD_PLAN.md` waits for the owner's approval. The game is unchanged.** Also decided by the owner: a random seed for each new game, the hand-designed map as the only street layout, and the old 2D map and other designs removed once the new look is completely in. **Next:** the owner's yes and the answer about the colour themes; then step 1, the setup page in C1.
- **Dec 23 2026 (new interface, part 1, round 2): three calmer designs made from idea C (C1 Heritage house, C2 Town plan, C3 Evening) are ready; waiting for the owner's choice. The game is unchanged.** The owner likes C's look and B's character page (with a better background) and wants it more grown-up, above all the setup page; A, B and C stay as they were, because the owner may come back to them. Comparison, scores and what was checked: section 1b of `docs/NEW_UI_IDEAS.md`. Demo pages: `tools/iso-kit/drafts/ui/index.html` (`c1.html`, `c2.html`, `c3.html`, shared `mature.js` and `mature.css`). *Two faults found in the game's setup page, to fix while building it:* trees abroad are drawn five in a row, and China's middle town size is half English in Chinese and Japanese. **Next:** the owner picks one; then a short build plan in small steps, setup page first, and wait for approval.
- **Dec 23 2026 (new interface, part 1): three ideas and the table of setup warnings are ready; waiting for the owner's choice. The game is unchanged.** `docs/NEW_UI_IDEAS.md` has the comparison, the scores and every warning with its new wording. Demo pages: `tools/iso-kit/drafts/ui/index.html`. **Next:** the owner picks one; then a short build plan in small steps, setup page first, and wait for approval.
- **Dec 23 2026 (the owner's list after looking at the 2.5D town): maps for every size, signs on hover, a cinema film, thunderstorms, new faces and hairstyles, a new setup screen (full suite 1231 checks: 1230 passed, 1 out-of-date check corrected and its group run again, 0 failed, no stored value moved; not pushed; the owner has not looked yet).**
  - *Maps:* a Mixed town now has a hand-designed map in all five sizes. The four new ones (`js/data/maps/mixed-kampung|bandar|bandaraya|metropolis.js`) are **written by a script: change the plan in `tools/map-plans.py`** (rows of letters, one letter = one neighbourhood) and run `python tools/draw-maps.py`, which measures, keeps crossings ten tiles apart, plants trees and says what is missing or does not fit. The book of neighbourhood designs is at its top. `designedMapTests` checks every map. Still chosen under Advanced -> Street layout; Varied stays the default until the owner says otherwise. The 25 maps of the other styles are not drawn yet.
  - *Signs:* in the 2.5D view a name plate shows only for the building under the mouse (or the one tapped); no black box for buildings there (it stays for people, and in the flat view). Place names of the four countries in five languages: `js/i18n/place-names.js` (`UI.placeName`). Boards painted on buildings stay in the local language.
  - *Film:* `js/render/iso-film.js`, 8 wordless scenes that loop on the cinema screen (`pub.cinema_screen` in `iso-room.js`).
  - *Thunderstorms:* `LES.Ambience.weather` turns some rainy days into storms (sky, slanted rain, a bolt that hits a high roof; at most one soft flash in 3.4 s, none with reduced motion). *Decided:* a look only; the simulation still sees rain, and there is no thunder sound.
  - *People:* new face outlines (`FACES` in `iso-kit.js`), 11 hairstyles, 5 hats, 3 glasses, a long beard, earrings, things round the neck, marks (`js/render/iso-looks.js`). A saved person stores the new fields only when used, so older people did not change. The flat view draws the nearest old look (`IsoLooks.plain`). Residents get a few of the new hairstyles as a drawing only.
  - *Setup:* pictures to click (`js/render/setup-art.js`: towns of every size and country, faces by age, signs for money and crime) with the coming town beside them; country moved to step 2; step 3 has four tabs (Town, Money and crime, My people, Advanced). The lists behind the pictures are still in the form, so `readForm` did not change. Fixed on the way: "Watch a town" was forgotten after a Play a Life game when the country changed.
  - New tests: `freshLookTests`.
  - **Next:** the owner's look; whether the hand-designed maps become the default; then maps for the other town styles.
- **Dec 23 2026 (night, last): art batch L, farms and industry; with it every batch of the asset list is drawn (full suite 1148/1148, no stored value moved; not pushed; the owner has not looked yet).** New: `js/render/iso-work.js` (`LES.IsoWork`). (1) Rice fields follow the months: planted, young, green, ripe (`WK.stage`: twice a year in Malaysia, once in the other countries; wheat in Britain, corn in America). The ground is redrawn only when the stage changes, not at fast speeds. (2) *Decided:* in a **farming** town empty plots show farm yards (barn, tractor, village shop, vegetables) and meadows with buffalo (dairy cows in Britain and America); in an **industrial** town they show container yards with a canteen, and green belts. Mixed and other towns stay as they were. It is a picture only: nothing there is a place residents can use, and a plot is built on exactly as before. The first empty plot keeps its old look, because the festival market stands there. (3) The dock with its ship, the quay crane and the rail yard are drawn but wait for the designed industrial map. Test: `workTests`.
  - **Next:** the owner's look at batches D to L and the interface; then the other 29 hand-designed maps (plan step 4 and 5). Still open from the review: hand-drawn backs for special buildings.
- **Dec 23 2026 (night): batch H, portraits, the Storybook look, turning the town, and the British, American and Chinese towns (batches I, J, K) are in the 2.5D view (full suite 1140/1140 after one test was corrected: it depended on the season an earlier test left behind, no stored value moved; not pushed; the owner has not looked at them yet).** Only drawing changed; the old look stays the default. The owner was asleep and asked Claude to decide open points; they are marked *decided*.
  - *Bigger buildings, signs, names, dead ends, batch H:* see the entry below and `docs/ART_BATCH_H_UI_PORTRAITS.md`. *Decided:* the Storybook theme comes with the 2.5D view unless another theme was chosen; the new hairstyles stay out of the cast creator, because a saved game cannot store them safely.
  - *Turning (`js/render/iso-turn.js`, `LES.IsoTurn`):* `r.turnView(n)`, two buttons, a compass, keys Q and E. The scene is built from turned copies of the buildings; the simulation never knows. A building whose door is on the far side shows its back (`IsoKit.back`: no sign, no main door). *Decided:* automatic backs for all, backs drawn by hand later. Plan: `docs/ROTATE_VIEW_PLAN.md`.
  - *Real town:* new games have no crossings close together (`cfg` marks them); saved games keep their streets. Open land shows woods, oil palm and padi.
  - *Countries:* `js/render/iso-land.js` (`LES.IsoLand`) answers which country's drawing to use; Malaysia = null, so nothing changes there. Drawings: `iso-abroad.js`, `iso-uk.js`, `iso-us.js`, `iso-cn.js`; indoor pieces `iso-rooms-abroad.js`. Festivals abroad, flags, buses, taxis and trees through the seasons too. A side wing nearer to the viewer must be drawn after the main house.
  - New tests: `turnTests`, `inkTests`, `abroadTests`. Look at any drawing in `tools/iso-kit/drafts/index.html`.
- **Dec 23 2026 (later): the owner's fixes to the 2.5D town (full suite 1111/1111, no stored value moved; not pushed).** Only drawing and the hand-designed map changed. (1) *Stadium:* the plot reached under a pavement; moved, and `designedMapTests` now fails if any plot does. (2) *Junctions:* on the hand-designed map crossings on one street are at least 10 tiles apart (checked), so several streets and buildings moved: saved games on that map open with the new streets. (3) *Names:* places showed raw words such as `privhosp` because `LES.TOWN_NAMES` was used twice (building names in `town.js`, town names in `region.js`, loaded later); the building list is now `LES.BUILDING_NAMES`, every kind has a name in 5 languages, English names start with capitals (`UI.placeName`, `caps`). (4) *Bigger buildings:* `js/render/iso-size.js` draws homes and shops 10% and special places 25% bigger, moved away from streets, water and neighbours; the plots, doors and walking routes are untouched. Exactly 25% only where the plot has room. (5) *Signs:* `js/render/iso-signs.js` puts a name sign with a small picture above every special place (click it to open the place; View -> Building signs switches them off); shop boards are bigger and lit at night. (6) *Dead ends:* `js/render/iso-ends.js` ends every dead-end road in a turning circle or, where there is no room, a kerb with a barrier and a no-through-road sign; the main road runs on past the edge of the map. Drafts for the owner to look at: batch H, portraits and the interface (`docs/ART_BATCH_H_UI_PORTRAITS.md`). Plan with questions: turning the view, and roads in computer-made towns (`docs/ROTATE_VIEW_PLAN.md`). **Next:** the owner's answers to those two.
- **Dec 23 2026: 2.5D art batches D to G are in the game (public places, weather and festivals, the inside of homes and public places, what people do; full suite 1104/1104, no stored value moved).** The owner asked for all four at once with one test run; **the owner has not looked at them yet, and nothing is pushed.** Only the 2.5D view changed; the old look stays the default. The drawings moved from `tools/iso-kit/drafts/` to `js/render/` (the gallery page loads them from there). New: `iso-air.js` (puts weather, evening light, festival decorations, flood and labels on the map) and `iso-room.js` (`LES.IsoRoom`: takes the plan and the people from `room.js` and `public-room.js` and draws them as a tilted room, so those files still decide who is where). Hooks: the top of `R._render`, one line in `R.drawWatch`, and `outfit` in `R.placePublic`. `DR.cast` lets a pose be done by a real resident (own face, hair, clothes). To add a piece of furniture: a drawing in `iso-rooms-*.js`, and if people sit or lie on it, a line in `AT` in `iso-room.js`. New tests: `isoRoomTests` (11). Frame time without a graphics chip at 1400 x 850: map 17-32 ms, rooms 6-18 ms; pictures in memory up to 44 MB. Known limits (ten places still plain blocks, batch H; shared furniture abroad): `docs/ART_DRAFTS_D_TO_G.md`. **Next:** the owner looks at D to G; then batch H or the next maps, as the owner says.
- **Dec 22 2026: batch C approved; the faults found in batches A to C are fixed (full suite 1093/1093, no stored value moved).** Only drawing changed. See-through parts (nets, rails, windscreens) go through `K.glass`, so the ink line no longer fills them; `Sprites.line` in `iso.js` keeps them clear. Two of the six listed faults were not what the list said: the train engine already had a nose and lamps (only its windscreen was missing, now drawn), and the shop fronts do not go past the corner. New checks in `isoTests` (27).
- **Dec 22 2026: drafts of 2.5D art batches D to G (543 drawings); the game loads none of them.** The owner asked for the drawings only. Open `tools/iso-kit/drafts/index.html` (buttons: batch, Night, Other direction, Size). Code in `tools/iso-kit/drafts/`, not in `index.html`, `tests.html` or `dist/`. Design choices, counts, checks and a list of 6 small faults found in batches A to C (not changed): `docs/ART_DRAFTS_D_TO_G.md`. No game file changed since batch C (suite 1090/1090), so the suite was not run again. Next: the owner approves batch C, says which faults to fix, and approves the drafts batch by batch before they go into the game.
- **Dec 22 2026: 2.5D pilot, art batch C (shops, food, leisure, offices and money; 19 entries) built; the owner approved batch B the same day.** Only drawing changed; the old look stays the default. New: `js/render/iso-town.js` (`LES.IsoTown`, same shape as `IsoHomes`): `B` = the buildings (shophouse in 3 designs and office in 2, the rest 1 each, all in 4 colour sets), `ground()` = the marks of open places, `fittings()` = what stands on them (goals, swings, slide, seesaw, climbing frame, sandpit, fountain, flags, clubhouse, tables and stools). `ART(kind)` in `iso.js` says who draws a building; `Scene.places` puts the fittings down and leaves out trees in the way. A shop front shows what its tenant sells (`trade()`), with the shutter down when it is to let. The stadium/gym is an open running track with a small stand instead of a block, as in the old look; the small court is for basketball in the US and China. Signs use each country's own words. Still plain blocks until batch H: company headquarters, private hospital and school, research centre, arts centre, gaming cafe, arena and swimming centre; public places, worship and work come in batch D. Frame time: 2-11 ms with a graphics chip, 11-27 ms without; about 62 MB. New checks in `isoTests` (25). Full suite 1090/1090 (run in 8 parts), no stored value moved. **Next:** the owner looks at batch C, then batch D (public places, worship, work, land; 30). Still open: trying it on a real phone (serve `dist/` only). Ask before every push.
- **Dec 22 2026: 2.5D pilot, art batch B (people, vehicles, trees, street things; 66 entries) built; the owner approved batch A the same day.** Only drawing changed; the old look stays the default. New: `js/render/iso-people.js` (turns a resident's own look, age, job, mood and activity into a kit figure: 24 outfits, 17 poses, seats; the picture key changes only when something about the person does) and `js/render/iso-street.js` (`ART`: vehicles in 4 directions with lights, trees, plants, street things; `drives()` picks a vehicle by job: taxi for e-hailing, pickup for builders, plumbers and other trades, lorry for warehouse and factory workers; mode 1 is a small car in the US). `Iso.plantOf` picks the plant for each tree of a map (bananas and bamboo in Malaysia, pines in the UK, US and China); `Scene.furnish` puts benches, bins, stalls and so on on free pavement, always the same for the same map. Shadows of moving things are painted under the ink line (`under` in `Sprites.get`). People whose place lies inside a standing building (gym, building site) are drawn at its door side (`outside()`). Past the 9 ms a frame allows, a person's last picture stands in, or a plain figure for someone new, for up to about a second. Good to know: nobody rides a bicycle in the game's rules, so bicycles are only seen in the bike racks. Shops, offices and public buildings are still plain blocks (batches C and D). Frame time: 2-13 ms with a graphics chip, 14-49 ms without; about 62 MB. New checks in `isoTests` (21). Full suite 1086/1086 (run in 8 parts), no stored value moved. (Approved by the owner.)
- **Dec 22 2026: 2.5D pilot, art batch A (ground, roads and homes) built; the owner approved the map layout the same day.** Only drawing changed; the old look stays the default. The drawing kit moved into the game: `js/render/iso-kit.js` (the sample page in `tools/iso-kit/` loads it from there). New: `js/render/iso-homes.js` (2 designs each for kampung house, terrace, flat, condo, bungalow; `look(b)` fixes a building's design and colours by its number and place; fences; yard things) and `js/render/iso-ground.js` (grass, paving, road marks, water, yards; `G.grid` = what lies on each tile). Fences leave gaps for front-door paths and trees. Kit pictures get the shared ink line in `Sprites.line`; making new ones is limited to about 9 ms a frame, a neighbouring zoom step stands in meanwhile. The main road, railway and river now run on beyond the view. Terrace walls show only where a row has a front yard (Varied, Real and Classic; the designed map's rows have none). Shops, offices, public buildings, people, trees and lamps are still plain (batches B to E). Frame time: 2-9 ms with a graphics chip, 11-28 ms without; about 62 MB; the first frame after a zoom step can take 20-70 ms, now and then about 100. New checks in `isoTests` (14). Full suite 1079/1079 (run in 8 parts), no stored value moved. (Approved by the owner.)
- **Dec 22 2026: 2.5D pilot, stage 1 (plain blocks) built.** Full suite 1077/1077, no stored value moved. New camera `js/render/iso.js` (View menu -> 2.5D view; the old look stays the default) and the first hand-designed map, Mixed town / Pekan (`js/data/town-maps.js`, `js/data/maps/mixed-pekan.js`; Setup -> Advanced -> Street layout -> Designed map). New tests `designedMapTests` (16) and `isoTests` (12) pass, as do the Real town, town, town art, tile, sentence and r3 groups. Frame time with a graphics chip: 2-9 ms (old look 1-3 ms); without one: 16-40 ms (old 6-19 ms); about 62 MB. Later the same day: festival lights glow at night, the train stops where the camera sees it, the track is drawn to the map's edge. To try it on a phone, serve `dist/` (never the project folder: it holds private files). **Next:** the owner looks at the map and tries it on a phone before any art (batches A-E, then F). Ask before every push.
**2.5D step 2 complete: style, style sheet and asset list approved by the owner (Dec 22 2026).** All art is drawn by Claude with code (no Nano Banana, no Gemini, no pictures from the owner), style Storybook Ink. Rules: `docs/STYLE_SHEET.md`. Work list in 12 batches: `docs/ART_ASSET_LIST.md`. Kit: `tools/iso-kit/` (open `sample.html`; the game loads none of it); new since the sample: 5 head shapes, moods, beards, 15 hair and headwear kinds with real backs, builds, 6 outfits, 5 poses. Fixed: a mid-line comment had switched off the extra outline in the approved pictures; it is now a setting, and the owner chose the thin line (`OUT = 0.02`). Recommended: draw at load and on demand, cache per zoom level. No game code changed, so the full suite was not run again. Insides: homes (F) at the end of the pilot, public places (G) after step 4. Next: step 3 (pilot), only when the owner says so: new camera and the mixed pekan map in plain blocks, show it with its speed, then batch A.

**2.5D look and hand-made maps, step 1: the plan (Dec 22 2026; branch `feature/25d-maps` from `playtest`; plan `docs/25D_INTERACTIVE_UPGRADE_PLAN.md`; approved the same day).** No game code changed. The draft plan was checked against the code and rewritten: recommended camera isometric (turned 45 degrees; today's art is already a front view and looks flat), plain canvas instead of WebGL, one text file per map (30), about 115 good pictures. Section 4 lists what removing random maps does to Classic, the Lab, Challenges and the 3-town region (all approved). Work stops for approval after each of the 6 steps; never merge this branch, ask before every push. Next: step 2, the style test.

**Rest of the retest suggestions, Blocks C and D (Dec 18 2026; plan `docs/REST_PLAN.md`; the whole plan is now done).** (C1) More God Mode actions in the person's More menu, under a "Sandbox: these change the town" heading: windfall (100k Year-1 money from ABROAD), ruin (half the cash goes ABROAD), cure (health 100, stress at most 20), illness (-40 health, not below 5) and a spark of talent (`Talent.start`, field by id). `God.request(w, id, kind)` queues them like Fate (one pending command per person); `God.apply` carries them out at the next day, writes a news line "... (a sandbox intervention)" and marks the town intervened; `app.action(name, data)` now receives the button's data (`data-kind`); confirmation `app.askGod`. (C2) People -> My cast opens with "Your cast's story so far": your people, their living children and grandchildren, their worth together and their 5 latest big moments. (C3) View -> "Save a postcard" (`js/ui/postcard.js`): the map now plus a band with the town, year, people, the richest and the records taken, saved as a PNG. (C4) View -> "Director's yearly choice" (off by default; `les-direct`): on New Year the game pauses and offers 3 of 4 choices paid by the treasury (fund the festival: everyone +3 happy, -2 stress; a free clinic day: +5 health; a scholarship: trust money for the poorest teenager 15+; a tax break: cash back to every adult), costs scaled by Year-1 money and population, or no change. `God.requestDirect`; applying one sets `intervention.directed` and `modified` (a sandbox; normal towns never change). (D1) The speed arrows step through 4 named paces + MAX (Slow 1 h/s, Normal 1 d/s, Story, Fast 100 d/s, MAX); the other speeds stay at the bottom of the list and on keys 1-8. (D2) The sandbox heading (C1). (D3) Nothing to change: Town already has Overview, Society, Crime and Government as pages of one section. (D4) On phones the news filters show All, Cast, Wealth, Family and "More..." (the chosen filter always shows). (D5) Nothing to change: "Towns in the region" is already under Advanced. (D6) Nothing to change: the absurd-value numbers are not on the setup screen and now have ranges (`validateConfig`). Texts in 5 languages. Tests: `restCTests` (4). Full suite 1049/1049; no stored value moved.

**Rest of the retest suggestions, Block B: watching the town (Dec 18 2026; plan `docs/REST_PLAN.md`).** (B1) Story moments: the director camera already existed (View -> "Camera follows the action": slow-motion shot, caption, speed back), off by default. Now big moments get a shot even with it off: a town record (`RecordsUI.check` pushes to `UI.director.story`) and your cast's wedding or death (`toasts.js`, lines "Married ..." / "Died aged ..." of people with `custom`). View -> "Story moments" switches it off (`les-storycam`). (B2) Map colours: a key under the View button while a colour mode is on (`Extras.legend(w, mode)`, `#ov-key`), and hovering a building shows its name and how many live there (`UI.placeName`, places.js). (B3) Menu -> Challenges (`js/ui/challenges-ui.js`): 6 ready-made towns with a win check (a millionaire by year 15; 10 million by year 30; 40 founders and a millionaire by year 25; 50 years with no government and happiness 60+; Born Equal with Gini under 0.55 at year 20 (the equal start is gone after the first month: Gini 0 -> 0.57, so 0.40 was impossible); lawless crime with under 5% of adults in prison at year 20). Kept in `cfg.challenge` (the engine ignores it: test, same hash); the race box shows its progress; won/lost messages; a code `LES-<challenge>-<seed>` to share or paste. (B4) Nothing to add: the end-of-run screen already offers "Compare with ..." and the Lab now offers it any time. (B5) The race box shows the active scenario's own status line (or the challenge's). (B6) First steps: a checklist card at the top of Selected (follow a resident, the People section, open the report, see a festival), ticked as you do them, closable (`les-guide`). Texts in 5 languages. Tests: `restBTests` (4; the colour-key check runs only where extras.js is loaded).

**Rest of the retest suggestions, Block A: Play a Life (Dec 18 2026; plan `docs/REST_PLAN.md`).** Findings first: a life goal already existed (the resident goals: rich, happy, strongest, career, scholar, helper, dynasty, comeback; a card from 16 with a progress bar), the hub already grouped the plans into 8 area tiles, and sport and talent already shared one "Sports & arts" page. So: (A1) the goal card opens by itself and asks "What do you want from life?" at 16+ while no goal is chosen (gold edge); when the life ends, `Pl.legacy(w, p)` (player-senior.js) is kept in `s.ended.legacy` and the remembrance card shows **Legacy** 1-5 stars (40% the goal's progress, 20% descendants up to 6, 20% peak wealth up to 1 million, 20% lifetime happiness), the goal and its %, goals reached and lifetime happiness. (A2) The Planner (view B) opens on the first area instead of "All" (every possible request at once); "All" stays a button. (A3) Nothing to add (already one page). (A4) `js/sim/player-rival.js`: from 6, one person within 18 months of your age who is not family becomes your rival (`s.rival`); monthly (`Pl.MONTHLY`) six milestones are compared (job, degree, partner, home, child, million) and the journal says who got there first ("{name}, your rival, just bought a home." / "You owned a home before {name}."); a line on the life card shows the score. Reading only (test: same town with and without). Texts in 5 languages. Tests: `restATests` (5). Full suite 1041/1041; no stored value moved.

**The evening retest's last small bugs (Dec 18 2026).** (1) The map works with the keyboard: `#map` has `tabindex="0"`; with focus, the arrow keys move it (Shift: 4x), + and - zoom around the middle, 0 fits the town (`main.js`; nothing in a group of towns); tooltip `ui.map.keys` in 5 languages. (2) Tap targets: name links get 4 px of invisible padding above and below (`a.plink`, layout unchanged), "?" buttons are at least 24 px; only the side panel's drag strip (8 px wide, full height) stays narrower. (3) Phones and portrait tablets: the race box stays on the map in short form (title, leader and bar; left of View), the map hint is hidden, and the newest news pop-up sits under it on up to 3 lines (no bottom padding, so a 4th line no longer peeks out). Note: in a hidden preview pane the pop-up's slide-in animation does not run, so it looks faint in screenshots. (4) Zoomed out, the land around the town is countryside (a fixed 160 px pattern of fields, hedges, furrows and trees, `countryside()` in renderer.js) instead of one flat green. (5) The mini-map has a key: hovering it shows the region map's colours and words above it (`#minimap-key`, `RegionMap.legend()`). Screen only. Full suite 1035 passed, 1 failed: the map-paint timing check in townArtTests (37.8 vs 29.5 ms in the long run; it passed twice when run alone, and it failed once before this change too, so it is load-sensitive). The rest of the report's suggestions: plan `docs/REST_PLAN.md`.

**The last three "do soon" ideas (Dec 17 2026; plan `docs/LAST_THREE_PLAN.md`; the owner said "continue the rest").** (1) **Continue as your child:** `Pl.bestHeir(w)` (player-senior.js): the oldest child in town aged 16+, else the oldest grandchild in town, else the oldest child in town (not in prison). The life-ending screen (`successionHtml`) opens with a card "Carry on the family story as {name}, your {rel} ({age})" and a primary button; the full lists stay below (not shown when the person you played came back, or when watching). (2) **Memory callbacks:** 6 new callbacks for the Dec 16 moments' memories, appended to `Pl.CALLBACKS` in player-moments-more.js: TE-301 Grandma's story passed on (from TE-042, 14-17), AD-301 the first pay and the old savings tin (AD-002, 18-30), AD-302 at the school gate again (AD-041, 25-45), SE-401 an old friend remembered (SE-304), SE-402 the care plan used (SE-303, 75+), SE-403 the doctor you ignored (SE-301). `player-moments.js` builds callbacks in two passes (`addCallbacks()` before and after the new moments), so a callback may borrow a new moment; the old callbacks keep their place, so lives without these memories run as before. Texts in 5 languages (in the -moments files). (3) **The Lab:** the "Compare with ..." button left Town -> Overview; the Menu has "Lab: compare with other rules" (`btn-lab`, opens `Compare.open`; a group of towns gets a message instead). Tests: `lastThreeTests` (4); `momentTests` now expects 46 callbacks. Full suite 1034 passed + the 2 rerun groups (the callback count, and a map-paint timing check that failed once under load and passed on rerun); no stored value moved.

**Town health strip (Dec 17 2026; plan `docs/TOWN_HEALTH_PLAN.md`, owner: "build as planned").** `js/ui/health-ui.js` (`LES.Health`): five chips at the top of Town -> Overview (`UI.healthHtml`, after the Town records), each a word, a colour and a number: Safety (crime index against the country's reference times the town's crime setting: below 0.8x calm, below 1.5x lively, else dangerous), Prison (% of adults in prison: 0.5% / 2%), Jobs (unemployed out of employed + unemployed, from the last history row: 5% / 12%), Town finances (debt against a year's revenue, the treasury's own measure: none healthy, below 0.5 borrowing, below 1 strained, else austerity; number: debt per person), Mood (adults' median happiness: 65+ happy, 50+ mixed; number: the 10th to 90th percentile). Chips whose system is off are left out (Classic: mood and jobs only). A click opens the tab with the details. The Crime tab's first number is now the band word, with the index in small type. A chip that reaches a worse level than the town has had lately (a level counts as new again after two better years) gives a screen message (`hl.worse.*`; 7 in a 6-year test town instead of 13 with a plain "worse than last check"). The year-in-review card adds the five words for that year (`e.health`, written at the year's end when the screen module is loaded). Screen only: a test shows the same town with and without it. Texts in 5 languages. Tests: `healthTests` (5). Full suite 1032/1032; no stored value moved.

**Year in review (Dec 17 2026; plan `docs/YEAR_REVIEW_PLAN.md`, owner: "build as planned").** (1) `js/sim/yearbook.js` (`LES.Yearbook`): at the end of each December (`monthClose`, after the records) one summary goes into `w.yearbook`: population, median wealth (Year-1 money, from `history`) and happiness, each with last year's value; the headline (the year's biggest news line: the goal or a milestone first, then an election, a death in office, an imp-3 line, a notable death, big economy news; a town record won that year beats all but the goal); who rose and fell most (net worth change of adults here all year, from `nwHist`); born here, died, new businesses (`foundedDay`) and records set; in Play a Life `mine` (the character's age and up to 3 big moments). Reading only: no dice, no news lines, not in the hash (test). (2) `js/ui/yearbook-ui.js`: on New Year a card at the top middle of the map (`#year-card`): the headline (a person's line gets their name in front), three numbers with their change, rose/fell, your year, a one-line brief; every 5th year "The story so far" (three small SVG trend lines from `history` and the last 3 headlines). It never pauses; closes after 15 s (held while the pointer is on it) or with ×; no card at MAX/turbo, for years the screen never saw (a loaded save) or when View -> "Year in review" is off (`les-yearcard`). News -> "Years" opens the archive (previous/next). Texts in 5 languages (one `LES.I18n.add` block at the end of each main file). The report is unchanged. Tests: `yearbookTests` (5). Full suite 1027/1027; no stored value moved.

**Milestone race (Dec 16 2026; plan `docs/MILESTONE_RACE_PLAN.md`, owner: "build as planned").** RM100M stays the legend; the everyday game is a race for town records. (1) `js/sim/records.js` (`LES.Records`): 7 records: first millionaire and first RM10M (the existing `w.firsts`), first millionaire family (a home's residents together pass 1 million), first pro athlete (`SportCareer.isPro`), first pro artist (`Talent.isPro`), first graduate born here (no `p.came`, born after day 0, a bachelor's degree), first to turn 100. Checked once a month at the end of `monthClose` and written to `w.records`; the first check only notes who already qualifies (`records.base`), so day-one pros or rich families never win. Reading only: no dice, no news lines, not in the hash (test: the same town with and without). The RM100k first was left out of the race: some founder always has it on day one. `Records.race(w)`: the next untaken money milestone from 1 million (or the goal) and the 3 closest. (2) The goal box is the race box (`panels.js`): "Race to RM1.00M", the leader with a bar and %, 2nd and 3rd, and "Legend: RM100M · N of 7 town records taken" (click: Town tab). (3) `js/ui/records-ui.js`: the Town records card at the top of Town -> Overview (holder, year and age, or the money leader's %), a report line after the milestone line, and the celebration: a big gold toast, the `chime` sound and a 3.6-second firework over the winner's home (`RecordsUI.draw`, called from `Ambience.drawScreen`; festival burst frames plus a spark ring; still under reduced motion). Records won more than 60 days before the screen saw them (a loaded save) are not celebrated. The game keeps its speed. Texts in 5 languages (one `LES.I18n.add` block at the end of each main file). Tests: `recordsTests` (5). Full suite 1022/1022; no stored value moved (the report check-value towns use rules before revision 9, so they have no milestone lines).

**Evening retest: the owner's decisions (Dec 16 2026; all as I recommended).** (1) Zakat abroad stays (done in Batch 1: the report line leaves it out when none was paid). (2) **Sandbox start:** a cast member who starts with a tenth of the goal or more (`God.RICH_SHARE`) marks the town as a sandbox start: `God.richStart(cfg)`, `God.sandbox(w)` (Fate or a rich start; Compare's sandbox column uses it), a report disclosure (`rp.sandboxRich`) and a setup warning. Settings are only read; nothing in the simulation changes. (3) Prisons: a separate calibration task, only with the owner's yes (moves fingerprints). (4) RM100M stays the legend; the milestone race is the first "do soon" idea. (5) **Born here vs moved here:** newcomers (migration, sister-town moves, cast added mid-run) get `p.came` (the day; not in the world hash), and the report's economy paragraph adds "Of the N people living here now, F have been here from the start, B were born here and M moved here" (`rp.econ.roots`; saves from before count newcomers as founders or born here). (6) Deaths already reach the news with their cause ("Died aged 45 (...)"); Eternal Life's report section now opens with the deaths since the start and their top causes (`sc.eternal.deaths`). (7) **Moving away in Play a Life:** while you play a child under 13 the family's move is held (also with stops off), so a child's life no longer ends because the family left; teens and adults are asked as before (MV-001..003). `playMoveTests` updated. New texts in 5 languages. Tests: `eveningDecisionTests` (4). **Report check-values moved (owner approved, Dec 16):** the 3 stored report hashes in `countryTests` (`REPORT`) now include the born-here line; the simulation fingerprints did not move. Full suite: 1014 passed with the 3 old values failing, then `countryTests` passed with the new ones (1017/1017).

**Evening retest, Batch 3 (Dec 16 2026): translation clean-up.** 1,602 life-moment texts (`ev.*`) were in each language twice: in `<lang>.js` and in `<lang>-moments.js`. The moments file loads last in every language, so its copy was the one shown and the main file's copy was dead (editing it did nothing). The dead copies are gone from all 5 main files (the same 1,602 keys in each; 7 `ev.*` keys that exist only in the main files stay). **Edit life-moment texts in `js/i18n/<lang>-moments.js` only.** The Japanese screen scan is identical before and after; full suite 1013/1013.

**Evening retest, Batch 2 (Dec 16 2026): Play a Life pacing.** (1) Repeats (`player.js` offerEvents): every offer of a moment is counted (`w.player.evNum`); its pause grows with each repeat (x2, x3, then x4 its cooldown), and from the 5th time (`Pl.REPEAT_ASK` = 4) it is quiet: an everyday one is decided by the character at once (`Pl.autoDecide`, a journal line), an important one no longer stops the clock. (2) SE-301 the clinic: chance 0.2, cooldown 5 years (the report saw it 12 times a life). SE-304 a grandchild's day only when a grandchild is at a milestone (starting school at 6, end of primary at 12, end of secondary at 17; a two-month window each). (3) CH-303 Grandma's story: a grandparent in town, else an elderly neighbour (60+, the nearest home by building number), with its own title (`ev.CH-303.title.v1` in 5 languages; `params.vr` 1). Founders' children have no grandparents in town, so it never fired before. (4) A test chooses every choice the screen shows as available in 5 lives (baby to senior, 3 years each): none gave an error (the report's errors came from picking choices the screen shows as unavailable). Tests: `eveningPlayTests` (4). Full suite 1013/1013; town fingerprints untouched (played lives only).

**Evening retest, Batch 1 (Dec 16 2026): bugs needing no decision** (plan `docs/EVENING_FIX_PLAN.md`; the owner approved the plan and all my recommendations for the 7 decisions). (1) The setup shown at page load now makes the town behind it inert (`shell.js` runs the dialog check once at start), Esc does nothing on it (`Setup.boot`), and Tab/Shift+Tab go round the dialog's own controls (the page itself was a stop). (2) Malaysian words abroad: the Born Equal / Reset founders table says "Year-1 money"; the report's scenario text goes through `LES.localTerms` (moved from setup.js to scenarios.js; EPF/MCO become the pack's words); the Place tab names homes and shop rows by country (`places.js` kindName: Shared houses / Mobile homes / Village houses, Shop units / Storefronts / Shopfronts, the rest from the pack's housing tiers); the region legend is translated and its first row is the country's cheapest homes (`RegionMap.legend()`); the report's zakat part is left out when no zakat was paid (zakat abroad is kept: Muslims there pay it, owner's decision). (3) `Cast.list` cleans every cast list the engine reads (founders, arrivals, regions), so an edited save cannot crash a town; a cast over 100 people gets a setup warning. (4) Phones/portrait tablets: the setup's Back/Next/Start bar is sticky and compact. (5) Advanced numbers not on the setup screen get ranges in `validateConfig` (founder ages 16-90, adultAge 14-25, twinProb 0-0.2, gestation 150-320 days, rulesRev up to the current one...). (6) Leftovers: the setup cast list's age is a number; no `sport.undefined` in a refusal; the life-ending card shows peak wealth when nothing was left (`remember.peak`, 5 languages); `God.requestFate` answers `{ command, townIdx }` (not the whole world). (7) Tests: `runAll` runs each group on its own (`grp`: one crash no longer stops the run); `tools/headless.js` loads report.js, compare.js and spectator.js for Node (untested: no Node here); `mobilityTests` passes in Edge on its own (the report's failure was Node only). New glossary names in 5 languages. Tests: `eveningFixTests` (8). No stored value moved.

**Overnight playtest report, Batch 3 (Dec 16 2026): more Play a Life moments.** `js/sim/player-moments-more.js` (loaded before player-moments.js) adds 10 moments in the data format of player-moments-data.js (each choice's real effects). Ages 3-5 (the report's cliff: 9 and 11 moments at ages 3 and 4, now 14 and 16): CH-301 first day at kindergarten (once, important), CH-302 the night market lights (ASK_CARE), CH-303 Grandma's story, CH-304 rain boots and a puddle, CH-305 the first festival money. Seniors: SE-301 the clinic queue (from 62; important; health +6 with the plan), SE-302 an old friend has died (a friend or someone close who died in the last 90 days), SE-303 who will look after me (68+, with an adult child, else the partner, else a close friend; important), SE-304 a grandchild's big day, SE-305 the house is too big now (owner on their own; MOVE_HOME homeDown). Note: health stays 95-100 for most seniors in this engine, so the report's "health below 70" trigger never happened; the clinic visit comes with age instead. `player-moments.js` now reads `chance`, `cooldown`, `imp` and a capped `health` effect (journal line `fx.health`). Repeats: `Pl.VARIANTS` gives the festival (AD-077, 3), check-up (AD-051, 3), promotion (AD-003, 2) and market (AD-026, 3) moments other wordings, used in turn (`params.vr` from `w.player.evSeen`; `I.t` looks up `ev.<id>.title.vN` / `.body.vN`); their choices are unchanged. The market moment already fired only with investments and already had real sell choices. Texts in 5 languages (103 keys each, in the -moments files). Tests: `overnightFixTests` +4. **Skipped (listed for the owner):** the report's 5B-5D and 5F events (child/teen identity, adult romance/household, career/money/crime predators, rare big stories: 27 events) and lowering minAge on about 15 existing child moments; several need new engine hooks (cash loss, informal debt, delayed audit, follow-away mode). Full suite 1001/1001; no stored value moved. Commits local, not pushed.

**Overnight playtest report, Batch 2 (Dec 16 2026): making the existing art visible.** (1) Fit fills the map area (`Renderer.coverZoom`; zooming out still reaches the whole town, the lowest zoom is still `fitZoom`), so no empty grass bands. (2) Far-zoom people are dots of at least about 3 screen pixels (`Math.max(4, 3.2 / z)` world px). (3) At fast speeds a festival day keeps a steady evening tint (`nightLevel` 0.55, so lit windows, lanterns and fireworks show) instead of none; a festival night is not skipped by "skip nights" (the default for skip nights is still the owner's call). (4) The goal chip has a visible caption: the bar is the way to the next milestone (`pn.goal.next`, 5 languages); it was never a log scale. (5) Phones and portrait tablets (`(max-width: 760px), (max-width: 1100px) and (orientation: portrait)`, in style.css, skin.css and sheet.js) use the sheet layout, full width; the sheet starts lowered (grip and section buttons only, 92 px), half-open is 38%, picking a person raises it, the zoom buttons stay above it. (6) Cast creator: sticky title and button row (`.cast-card`), buttons wrap on phones, Religion spans the row. Checked: screenshots at 1440x900, 390x844 and 820x1180; ui-fit clean in five languages at 390 and 820. Full suite 997/997. Commits local, not pushed.

**Overnight playtest report, Batch 1 (Dec 16 2026; plan `docs/OVERNIGHT_FIX_PLAN.md`, approved by the owner).** The owner ran a 5-hour playtest elsewhere (report in their Downloads) and asked for three batches; this is Batch 1 (safety and quick wins), each bug reproduced first. (1) Save safety: `Save.checkShape` refuses damaged worlds (missing random streams, counts or day; impossible days; a country that does not match the file) before anything is replaced, and `loadWorld` runs a decoded copy for two days first; a failed load switches the country pack back; damaged files get one plain message (`err.load`, `err.loadDamaged`), and a text version number loads. (2) Cast import: `Cast.clean` makes every stored or imported cast entry safe (known fields, clamped numbers, plain names, safe ids and colours); age, ids and option values are escaped when drawn. (3) Keyboard: Space presses a keyboard-focused button (`:focus-visible`), otherwise pauses as before; while `#modal` is open `#app` is `inert`, Esc closes the dialog with its own close button (setup too), and focus returns to the opener (the Menu button when the opener was in the menu); Esc on a menu returns focus to its button, tabbing out closes it; grips show a focus ring; hint says 1-8. 0 of 45 Tabs in setup now land behind it (38 before). (4) The tour hides while a dialog or the report is open and no longer covers the goal chip; `prefers-reduced-motion` stops CSS animations and holds the map's rain, fireworks, decorations and portrait blinking still (`U.reducedMotion`; people still walk). (5) Country and language: Lawless uses the pack's lowest police level (Malaysia keeps 2, so its stored values are unchanged); Robot Age money, the lockdown status line, the scenario cards (EPF/MCO, swapped at display time in all five languages) and the town-growth news (`names.growth` in the uk/us/cn packs; Malaysia word for word) use each country's own words; "Story" is translated; Korean particles are chosen from the word before them (`I.koFill` in `js/core/i18n.js`, display only). (6) `tools/headless.js tests` loads the language files (it crashed in i18nTests); not run here, there is no Node on this laptop. Full suite 997/997; no stored fingerprint moved. New test group `overnightFixTests` (2). Commits are local; the owner said not to push without asking.

**Playtest round 3 and two fixes (Dec 12 2026).** The owner asked for at least 5 worlds at once with Sonnet (high effort): one tester ran 23 worlds in three interleaved batches (about 76 min, 266k tokens). Report: `docs/playtest/report-2026-12-12-r3.md`, scripts `docs/playtest/scripts/r3-*.js`. Claude re-checked all three bugs it found. (1) FIXED: a kampung-sized capital/resort/industrial/university town has no cheapest homes, `F.pickHome` (`finance.js`) returned `undefined`, and the first flood crashed (`government.js`; also the US tornado). It now takes the nearest level that has homes (cheaper first), and the flood/tornado code skips a missing home. A default 3-town region of 150 founders or fewer crashed the same way. (3) FIXED: a second move between towns dropped the link to a parent left behind (`region.js` relocate), so the consistency check failed every year after. Earlier cross-town links are now carried along (the fingerprint hash does not include them). Tests: `r3FixTests` (2). (2) FIXED with the owner's approval: `goals.js` `venueList()` cached venue cost and joy from the first country used in the page, so a UK/US/China game started after the opening Malaysian town used Malaysian leisure prices. The list is now rebuilt when `LES.Countries.active` changes. No stored fingerprint moved after all (the UK/US/China tests check rules and ranges, not recorded histories), so a new check records the China town's correct history (`559c9c12...`, run after a Malaysian town). `r3FixTests` now has 3 checks. Full suite 994/994 (also covers the 500-founder default and the sport card below; no stored fingerprint changed). Committed locally; pushing waits for the owner.

**Play a Life: the road to a sport career (Dec 12 2026; the owner asked for small gameplay improvements while away; from the open points in FOR_DEVELOPERS).** The arts had a "road to pro" card (player-talent-path.js); sport did not, so a try-out was a guess. `js/sim/player-sport-path.js` (after player-sport-city.js): `Player.sportPath(w, p)` gives the next step's target (under 20 and not in the academy: an academy place, about `SportCareer.expect(age) + 4`, try-outs from 13; otherwise a place at the town club, `SC.SIGN` 55), an honest time estimate at the present pace (the sport engine's monthly gain with the age moving on; a child's abilities grow towards the adult estimate by 18), the ceiling natural ability allows, and up to two tips (a coach would be faster, train hard, scouts at the school games). When the town club plays another sport, or there is no club yet (about 450 people), the card says so: as a played person a paid sport career only comes through those try-outs (the scouts' pro signings skip the played person). Shown on the sport card under the stats (`player-ui.js`, the same markup as the arts card). Texts in 5 languages. It only reads the person, so nothing in town changes. Tests: `playSportCityTests` +4 (12/12); full suite 994/994 (see the playtest round 3 entry).

**New default population (Dec 12 2026, owner):** a new game now starts with **500 founders** (`LES.DEFAULTS.founders`, was 100), which gets a bandar map. The owner first asked for the Real town as the default too, then changed their mind: the street layout default stays Varied (Real town remains under Setup -> Advanced -> Street layout). A year of 500 founders runs in about 3-4 s at full speed in either layout. The "Large populations" setup warning now starts above 800 founders, so the defaults show none. **Tests:** the stored fingerprints are recordings of 100-founder towns, and most tests are sized for about 100 people, so `js/tests/tests.js` keeps 100 founders on the test page (`SHIPPED` holds the game's defaults); no stored fingerprint changed. `realTownTests` +1: a 500-founder Real town runs cleanly (14 checks). The owner said not to run the full suite or push this change; it was covered later by the 994/994 run of the round-3 fixes.

**Merged into main (Dec 12 2026):** at the owner's request `playtest` was merged into `main` (merge commit 3b2b399; 987/987 tests on the merged code, which is identical to `playtest`). Everything below up to the Real town layout and the code-made sound effects is now on `main`. Keep working on `playtest`; merge again only when the owner asks.

**PICK UP HERE (Dec 9 2026):** the newest work is on branch `playtest` (974/974 tests). It is ahead of `main` by 14 commits (`git log main..playtest`): the AI playtests and their fixes, the new music, prison/rehab time, moving away, the talent path, risky choices, money weighing harder, the Sports & arts tile and city coaching). Merging `playtest` into `main` is the owner's decision. The project is being handed to another developer for a fresh look: `docs/FOR_DEVELOPERS.md` (layout, rules, tests, open points). Waiting on the owner: listening to the new music, the remaining short sound effects, publishing the website (`docs/WEBSITE.md`), and a native speaker's review of the Chinese (`docs/PL-17_REVIEW.md`). The older notes below are history, newest first.

**Art upgrade (Nov 23 2026):** plan in `Idea/Art upgrade/TECH_REVIEW.md` (local only). ChatGPT draws; `tools/art-import.py` cleans its sheets (magenta background -> game-size sprites, palette `tools/art/palette.json`, people in mask colours) and writes `assets/art/art-<batch>.js` (image embedded as data, so it works from file://; later packs override earlier frames; `"skip": true` in a manifest keeps a frame out). Run: `python -E -P tools/art-import.py tools/art/manifest-<batch>.json "Idea/Art upgrade/phases/<phase folder>" "Idea/Art upgrade/previews/<batch>"`, then copy `art-<batch>.js` to `assets/art/` (folder layout: `Idea/Art upgrade/README.md`). **Phase 2 done:** inside view of homes (`js/render/artpack.js` loader and per-person repainting with hair/tudung/hat overlays; `js/render/room.js` 3 kampung plans fixed per building, real household members only (posOf inside or at home), a display-only home routine, lamps at night; Town/Inside button `#btn-room`, off at 1 day/s and faster with a note). Drawing only, no world RNG; `roomTests` (17 checks, incl. same save with and without the view). Other home kinds use the kampung set until Phase 4; non-home buildings keep the town view until Phase 5. Owner review fix (Nov 23): rooms have roles (`Room.zones`: parents, kids, kitchen, living; wood floor and kitchen tiles are separate rooms), extra furniture only in its own room (mattresses in bedrooms, living room only for households of 9+), a couple shares the double bed, children then other adults get single beds or mattresses, a second baby gets a bed, eating only on a chair (else the person does something else), end chairs at the table, homework moves to the dining table; furniture is planned from the whole household so it stays put (`Room.family`). roomTests now 21 checks. **Phase 3 done (Nov 23 2026):** ChatGPT art batch P3 (`assets/art/art-P3.js`; import list `tools/art/manifest-p3.json`, new tool options `cut: bands` and `fit: cover`). 3.1 **Portraits redesigned (Nov 24 2026, owner approved the look):** ChatGPT batch PR (`assets/art/art-PR.js`, `tools/art/manifest-pr.json`, tool options `px` = the sheet's own pixel size and `remap` for skin drawn in natural colours). Teens and adults wear a whole expression head on their shoulders (8 heads); children, elders and babies keep their own bust face. `js/render/portrait.js`: painted busts with hair/scarf/hat, glasses, beards and an expression from health, energy, stress, mood and the last big moment (blinks now and then); used in the Person tab and My life. 3.2/3.5 `js/ui/album.js`: 📷 Album in My life (photos of the journal moments, grouped by played life, drawn at view time; birthdays only at round ages) and moment cards (4 s, never pause; switch in the album). 3.3/3.4 in `room.js`: keepsakes from records (`Room.keepsakes`), the family photo and the wedding photo painted with the real people, the ancestor wall from `w.player.chain`, hover labels (`Room.pickItem`). No save data; `memoryTests` (12 checks). **Phase 4 done (Nov 24 2026):** ChatGPT batch P4 (`assets/art/art-P4.js`, `tools/art/manifest-p4.json`; new tool option `fit: stretch` for wall strips and doors). `Room.PLANS` by home kind (kampung = ChatGPT plans, terrace = those mirrored, flat 12x9, condo 14x10 with a balcony, bungalow 20x12; written by Claude since no layouts came with the batch), `Room.look(country, kind)`: MY kampung keeps the kampung set, US kampung = mobile home (bunks, folding table), other cheapest homes and MY flats = older furniture with the country floors and walls, the rest modern furniture plus country pieces (fireplace, island, tea table...). Rooms are sized by their plan. `homeKindTests` (4 checks, all 60 plans). **Phase 5A done (Nov 24 2026):** ChatGPT batch P5A (`assets/art/art-P5A.js`, `tools/art/manifest-p5a.json`). `js/render/public-room.js`: one room per building (14x9, 3 plans per kind, fixed per building) for learning, office, shops, food and health kinds; people really inside (posOf), staff = WORK slot here (board, counter, desk, by the beds, in uniform), visitors by activity (desks, benches, tables, waiting chairs, beds, shelves), at most 4 standing, the rest as +N. `Room._render` shared with homes. `publicRoomTests` (6 checks). **Phase 5B done (Nov 24 2026):** batch P5B (`assets/art/art-P5B.js`, `tools/art/manifest-p5b.json`): factories, workshops, warehouses, depot; police, court, cells (jail/prison), rehab; mosque, Chinese and Hindu temples, church, hall, memorial; cinema, bowling, karaoke, pub/bar (karaoke kind in the UK/USA), gym, spa, lounge. Country pieces: mamak = teh tarik + plastic tables (MY), diner booths (US), noodle counter (CN); UK pub bar. New places: machines, belts, cells (behind bars), bunks, chairs in a ring, altars, prayer mats, lanes, treadmills, weights, massage beds. **Phase 6 done (Nov 24 2026):** batch P6 (`assets/art/art-P6.js`, `tools/art/manifest-p6.json`; new tool option `"colours": "own"` keeps the pictures' own 94 colours instead of the furniture palette). `js/render/art.js`: `Art.frontId(b)` picks a picture per kind (homes `town.<kind>.<country>.<1|2>` by id, 8 kinds per country, the rest shared); a picture bigger than the plot is not used (private school, HQ, the 3-wide bank keep the code look; a smaller one stands at the front of its plot). The building is drawn from the picture, then the code-drawn look is run on a do-nothing canvas (`NULLG`) so only its `sign()` calls paint. Night windows come from the picture's own glass pixels, lying snow whitens the roof rows (`frontInfo`). Shop names sit on the picture's sign band (`shopSignBox().art`, no awning or vacant-shop drawings). Trees, street lamps (night glow moved to the lamp head, `Art.lampHead`), the bus shelter and small props in front of shops, stations, schools and the police (`Art.drawStreet`) come from the street sheets; festivals (Raya, Gawai, CNY, Deepavali, Christmas, Merdeka bunting, fireworks) from the festival sheet (`festArt` in ambience.js). The map is repainted once the pictures have loaded. Not lined up with the pictures yet: factory smoke, hawker/mamak seats. `townArtTests` (6 checks: coverage, all countries with snow, art off = code look, lit windows and signs, no tile seams, speed, same world). **Phase 7 done (Nov 24 2026):** batch P7 streets (`assets/art/art-P7.js`, `tools/art/manifest-p7.json`; new tool option `boxes` = the artist's exact boxes from notes.txt). In `art.js` (section "Art upgrade Phase 7"): textures for grass, lawns, sandy yards, paving per country, gravel, car parks, asphalt, river, sea and beach (`tex`, patterns anchored to the map); pavement strips per country (kerb + pavement + MY monsoon drain), centre dashes, zebra crossings and the roundabout island (`r.<country>.*`); fences round home, school, college and industrial blocks with a gate (`FENCE`, condo guardhouse); decals (cracks, tufts, puddles, manholes), kampung laundry poles and water tanks, playground and garden pictures, parked-car pictures. The corner pieces were drawn without see-through road, so junction corners keep the code look. Drawing only: buildings and roads stay where they are. `townArtTests` +1 check.

**Play a Life: time inside prison or rehab (Dec 4 2026, branch `playtest`; plan approved by the owner as recommended):** before, a played person in prison or rehab had nothing to do for the whole sentence (the longest dead time in playtest round 2). `js/sim/player-inside.js` (loaded after player-politics.js) adds: 13 moments inside (IN-001..009 prison: first days, workshop, trade course, visiting day, a fight, a gang, an appeal, the parole hearing, almost free; RH-001..004 rehab: first week, group session, temptation, skills workshop), in all five languages (machine drafts for zh/ja/ko/es). Good-behaviour credit (0-100, starts 50, +2 a month; choices move it): released at two thirds of the sentence with credit 50+ (`Pl.INSIDE`). One appeal per sentence: a lawyer (1.5x typical monthly pay, 25% chance) or free legal aid (10%); a win halves the rest. Workshop pay through the ledger ('EMPLOYER'); two course steps give a vocational certificate (VOC) on release. 'Skip to release' (hub button; the character decides at once, the clock goes to 100 d/s; the big 'Free again' moment slows it to 1x). Hub: 'In prison · free on <date>', the credit and the skip. The town is unchanged unless the player takes part (early release, pay and the certificate need an answered moment or the skip). `player.js` offerEvents: while held, only moments inside. Tests: `playInsideTests` (9); three older checks updated (moment counts exclude inside moments; 'no events in prison' became 'only moments inside'). Full suite 935/935. Known: the hub mood line does not mention prison; someone admitted in a town's first month has no social class yet (pre-existing, only seen in test setups).

**Playtest round 2 (Dec 4 2026, branch `playtest`):** one Sonnet tester (~145k tokens, 11 min), new `r2-` seeds; report `docs/playtest/report-2026-12-04-r2.md` (scripts `r2-run.js`, `r2-i18n.js`). 9 lives and a 3-town region; succession, prison, divorce, talent, business, elections, mature content, lottery hidden; zh/ja/ko/es checks. No crashes or invariant errors; the round-1 fixes hold. Fixed: the business-sold reason '(the owner sold it)' stayed English in zh/ja/ko (glossary entry in every language; `playtestFixTests` +1). Full suite 926/926. **Owner's decisions:** a toddler's control ends when the family moves away; 8-12 years in prison with nothing to decide; going professional in a talent may feel too hard.

**Playtest fixes (Dec 4 2026, branch `playtest`):** (1) The big 'together' card repeated when the same couple got back together. Getting back with an ex (`p.exPartners`) is now the small moment `backTogether` ('Back together with {other}.', in all five languages); a new partner still gets the big card (`player-flow.js`). (2) The Planner no longer lists courses with a 0% admission chance (`life-planner.js`). (3) The flood news was partly English in other languages: the four flood names (Monsoon, Summer, Winter, Spring floods) are added to the glossary in every language. Tests: `playtestFixTests` (2). Full suite 925/925.

**Playtest by SOP (Dec 4 2026, branch `playtest`):** one Sonnet tester followed `docs/playtest/SOP.md` (~130k tokens, 8 min): 12 scripted lives (`docs/playtest/scripts/pt-run.js`) and a short browser check. No crashes, no NaN values, and save/load identical. Report checked by Claude: `docs/playtest/report-2026-12-04.md`. Real: the 'together' moment repeats when the same couple gets back together (`player-flow.js:190`); 0% admission degrees shown in the Planner; flood news partly English in Chinese. Not bugs: sudden deaths (life-table chance), the language redraw. **Next:** the owner picks the fixes.

**AI playtest trial (Dec 4 2026, branch `playtest`):** the owner asked whether cheaper models could play the game and find bugs; a trial with two testers, one after the other. Reports and scripts are in `docs/playtest/`. Tester 3 (Haiku, scripts in headless Edge, ~73k tokens, ~2 min): 4 countries x 2 seeds x 8 years, extreme settings, save/load round trips (with and without Play a Life), Play a Life auto-decided: no crashes, invariant errors or non-finite numbers. Its one 'suspicious' item (no births for years in a 20-founder town) was checked by Claude (`docs/playtest/scripts/check-births.js`) and is not a bug: tiny towns have about 10 births per 1000 people a year (6 in towns of 200), so about one birth in 5 years. Tester 1 (Sonnet, browser pane, ~89k tokens, ~2 min, 17 screenshots): no console errors; Chinese looked complete. Its 'setup cannot be closed' was checked: wrong, there is a Cancel button at the bottom (except on the very first setup), but Escape does not close the setup dialog (minor). Other points (owner's call): the language switch exists only on the setup screen; the top bar wraps at '1d/s · fast-forward' on a 1024 px window; the Story view shows the hero card twice; time runs while the 'Do something' menu is open. **Next:** the owner decides whether to run the full set of three testers.

**New game audio, step 3 for the effects (Dec 11 2026): all 13 short sound effects are made by code and in the game.** The owner asked Claude to make the rest itself (the music was already finished on Dec 4, so only effects were left). `tools/make-sfx.py` now makes all 13 from tones and noise (no recordings, samples or sound libraries, also for the train horn, car honk and fireworks): the four step-1 demo sounds plus a brass fanfare with timpani and cymbal (goal), a music-box lullaby (baby), three church bells pealing twice (wedding), one low bell tolling twice (funeral), a mallet arpeggio into a held brass chord (graduation), a soft falling minor phrase on a muted horn (sad), a five-note diesel horn in two blasts with the wheels rumbling away (train), a two-tone double beep (car) and three rockets whistling up and bursting with crackle (fireworks). Each is levelled to the old sound's average loudness (so the volumes in `js/ui/audio.js` still fit; a soft limiter keeps peaks under -1 dB). `--install` writes them over the game's files under the same names (.mp3 through ffmpeg), so no game code changed; the old files are kept locally in `Sound effects old/` (gitignored). New: `tools/sound-board.html` (play new and old side by side, and the 10 music tracks; open it through the local server) and `Sound effects/CREDITS.md`. Checked: every file loads in the browser with the expected length; waveforms and spectrograms look as designed (Claude cannot listen). No game code changed, so the suite was not re-run (987/987 on the Real town commit). **Next:** the owner listens (sound board or in game) and says which to change.

**Real town layout (Dec 11 2026, `docs/TOWN_LAYOUT_PLAN.md`, approved as recommended: an option, not the default; straight roads; Malaysia first).** Setup -> Advanced -> Street layout -> "Real town" (`cfg.layout = 'real'`; Varied stays the default and Classic grid stays too, their code and fingerprints untouched). All of it is in `js/data/town-real.js` (`LES.RealTown`); `town.js` only sends a Real town there (one line each in `buildTown`, `townAdder`, `townPath`, `roadPieces`, `junctions`, `townBlockAt`). How it lays out a town: the land is cut into north-south strips of 2-4 plots; each strip has its own street spacing, so streets jog where strips meet (staggered T-junctions); a 4-tile trunk road comes in from the station on the west edge, the road nearest the centre is the 3-tile main street (roundabout with a monument where they cross, traffic lights along them), some streets end in cul-de-sacs, a river may wind through (the trunk road and up to two streets cross on bridges, the rest stop at the banks), the sea may cut the east or south, hills sit in a far corner. Streets the river cuts off are dropped (everything stays reachable from the station). Plots are the usual 14x11 district blocks, so every district, building, room and town growth works as before; districts follow the same rules (centre, rich corner, kampung far out, industry at the edge). Plots near the water are `low` and flood first (`floods.js`, `government.js`). The plan is plain data in `town.real` (segments, river points, shore line, open land), so it saves and loads; the street graph, junctions and block lookup are cached, never saved. Drawing: roads take each piece's width (`p.rw`), `drawRealLand` (river, coast with boats, hills, oil palm / padi / forest on the unused plots) and `drawRealStreets` (bridge railings, palms on the trunk road, shade trees on the main street) in `art.js`; tree placement (`tiles.js`), cars (`renderer.js`), traffic lights and the region map know the new streets. Texts in 5 languages. Full suite 987/987. Tests: `realTownTests` (13: all sizes, no overlaps, every building reachable by road, routes along streets, same seed same town, junctions/buses, two-year run, save/load, UK). The working prototype is on the design canvas (board "Real town layout"). **Next:** the owner tries it; then perhaps the other countries' details (UK high street, US grid suburbs) or making it the default.

**Colour themes (Dec 11 2026, `docs/THEMES_PLAN.md`, approved as recommended).** Menu -> Appearance (`UI.openLook` in `js/ui/shell.js`): five themes (Dusk, the default; Daylight; Kampung; Pasar Malam; High contrast) as picture cards, Text size (Normal / Large: the panels, menus and dialogs 14% bigger with CSS `zoom`, the map unchanged) and Colour-blind friendly colours (the eight area colours, good/bad and chart colours from the Okabe-Ito palette). Kept in localStorage `les-look`, applied by a small script in `index.html`'s head before the first paint; a `les-look` event redraws the panels. How: every interface colour in `style.css` and `skin.css` became a token (about 130 lines mapped; the newspaper keeps its paper colours, data colours keep their meaning); area colours are `--c-work` ... `--c-friends`; gold used as text is `--gold-text`; the charts read `--chart-axis/grid/text` and `--well` (`js/ui/charts.js`). `css/themes.css` (loaded last) holds the token values per theme. Checks: `tools/contrast-check.py` (every text colour on every surface at least 4.5:1, in every theme and with colour-blind colours: all OK); `docs/playtest/scripts/theme-shots.js` (screenshots); the fit check with Daylight + Large text at 1366x768 and 390x844: 0 cut, 0 overflowing, 0 flat. 22 new text keys in five languages. Design canvas: a "Colour themes" board with real screenshots of each.

**UI follow-ups and two plans (Dec 11 2026).** (1) The owner saw flat buttons: the Play a Life pages' action buttons (`.life-cats`, e.g. Invest 25%), filter pills, the Hub/Planner/Story switch, the "?" and the person toolbar now have the same raised key edge as the rest; the chosen option looks pressed in; "not possible now" buttons stay raised but faded (`skin.css`, end). (2) `ui-fit.js` now also opens the Person page's five groups, the eight life pages, the Planner and Story views and the dialogs (newspaper, market, Fate, character creator) and reports flat buttons: 0 cut, 0 overflowing, 0 flat in all five languages at 1366x768, 1024x768 and 390x844. (3) The English report's last tip says Town -> Overview; the owner approved the new report check-values (`countryTests`). Full suite 974/974. (4) Plans waiting for the owner, nothing built: colour themes (`docs/THEMES_PLAN.md`: Menu -> Appearance, five themes, large text, colour-blind colours) and a real town layout (`docs/TOWN_LAYOUT_PLAN.md`: street hierarchy, old core, taman with cul-de-sacs, kampung lanes, landmarks, still random per seed, as a new "Real town" street-layout option so Classic and Varied keep their fingerprints).

**UI redesign, "Pixel town at dusk" (Dec 11 2026; plan `docs/UI_REDESIGN_PLAN.md`, approved by the owner, who left the design and coding to Claude).** The owner found the interface messy and hard to find things in. Design first, on a Claude design canvas (private to the owner: https://claude.ai/artifact/4bDfxXeAjYCRkGU264KTXe; the style board, a clickable 3-step setup, both main screens with a real map picture, side panels in English, Japanese and Spanish, a phone screen). Built: (1) `css/skin.css`, loaded after `style.css` and overriding it: warm night colours from the town art, pixel-cut corners (CSS `clip-path`, no images), buttons that press down, Inter for reading and the pixel font only for titles, numbers and the clock, focus rings drawn inside. (2) Top bar on one row: town and pixel clock; play/pause plus the speed in words with arrows (`renderSpeed` in `main.js`; a click lists all eight speeds with what each means, plus the night skip and turbo; keys 1-8 unchanged); Report; a Menu (`#menu-pop`: new world, save, load, add a person, music and sound, language, the tour). While playing a life the character badge replaces the economy and weather. (3) The side panel: five sections in a column of icon buttons with words that may wrap (My life, Selected, People, Town, News) instead of nine tabs; `UI.SECTIONS`/`UI.setTab` in `panels.js` keep every old tab page (`tab-<name>`) and show the others of a section as sub-tab pills (Selected: Person, Place; Town: Overview, Society, Crime, Government); the town's numbers sit above Town's pages; each section has a "?" with one or two plain sentences (`sec.help.*`). The Person page shows one group at a time (Overview, Money, Life story, Family & ties, Details; cards carry `data-grp`). (4) The map: a View menu (map colours, camera follows the action, inside view), zoom buttons bottom right, the goal box top left, and one news line at the bottom (the newest pop-up only, with "All news" beside it) instead of three cards over the map. (5) Setup in three short pages (`setup.js`): How to play (Watch a town / Play a Life cards), World, Your town; Back/Next and "Start now with the usual settings"; every field keeps its id, so `readForm` is unchanged. (6) A four-step first-run tour (`js/ui/shell.js`, Menu -> How to play). (7) Phones: the panel is a sheet with the sections along its bottom. New tools: `tools/shot.py` (screenshots in headless Edge at any size), `docs/playtest/scripts/ui-shots.js` and `ui-fit.js` (every section, sub-tab, menu and setup page in all five languages; reports any label cut off). Result: no label cut off in any language at 1366x768, 1024x768 or 390x844; only the character badge may shorten (it has a tooltip). 78 new text keys in five languages; texts that named the old tabs now say People, Town -> Overview (the English report's last tip too: the owner approved the new report check-values on Dec 11 2026, my-default e04ed130, my-pandemic-lawless d3e7b5fb, my-region ff70afd8, in `countryTests`). Full suite 974/974. Spanish: "Malasia" instead of "Malasio" where the texts say "de {adj}". New pixel icons drawn on the same grid (menu, play, pause, arrows, magnifier). The simulation is untouched.

**Translation check and fixes (Dec 11 2026, owner: "some words are not translated").** Every UI key already existed in all five languages. The leftover English came from the engine's own sentences. New tool `docs/playtest/scripts/i18n-records.js` (run with `tools/edge.py index.html`): runs a 15-year town in each country with a played life, collects every English sentence the engine writes (the feed and every life story, about 24,000), shows each in zh-Hans, ja, ko and es, and lists what is still English, grouped by shape. Before: about 1,500 sentences per CJK language. Causes and fixes: (1) The catch-all patterns "a name (A type)" and "a / b" sat in the middle of each sentence file, so every pattern added later in the file was hidden behind them (small-claims cases, for example, never translated). `js/core/i18n.js` now tries patterns marked `'last'` only after all the others; those two are marked in each language. (2) New patterns in all four languages: a council vote at the end of a law value, "the treasury has money to spare", values per month, police "(with auxiliary police)", goals "(after going bankrupt)", dying abroad (the "Lost partner" pattern now takes the shortest name), China's listed state companies, "was removed after a poor review", hukou after N years of social insurance, US community-college courses, and the UK and US leader titles (Council Leader, Council President, Lord Mayor) before a name. (3) Glossary: retired early, could not pay fees, after going bankrupt, their own choice, community college, School play, Serious Fraud Office, Pharmacy, Census, the exchanges. (4) Spanish: a lower-case name looked up through its capitalised entry stays lower case in a sentence ("negocio de restaurante"). (5) The government tab translates the police chief's "Supt." title. (6) Pop-ups already on screen clear when the language changes. After: no English left in the engine records except names and deliberate glosses ("开斋节（Hari Raya）"); the Chinese screen scan is down to names, Malay glosses and the seed. `i18nTests` and `i18nSentenceTests` pass.

**Play a Life: a Sports & arts tile and a coach in the city (Dec 8 2026, the owner approved the plan as recommended).** The owner could not find a basketball coach and found sport and arts hidden under Health. Measured (`docs/playtest/scripts/coach-count.js`, 4 towns of 150 over 30 years): basketball is a small sport in Malaysia (weight 1 of about 11.6), so a town has 0-3 basketball coaches and none about half the time (tennis and swimming are similar; football and badminton nearly always have one). Also found: a played child (6-17) had no arts card at all (sport sat under Learn, arts only on the adult Health page). (1) A new hub tile "🏅 Sports & arts" (`passion` in `player-ui.js`: adults 8 tiles, children and teens 4) holds the sport and talent cards, out of Health and Learn; the tile shows e.g. "Basketball 29 · Music 41" and a dot when a coach or teacher is free; its requests have their own orange colour in the day bar (`.g-passion`); the Story view's sheet follows automatically. (2) New `js/sim/player-sport-city.js` (after player-pressure.js): `TRAIN_IN_CITY` when no coach in town has a free place (quality 70, 1.5x a town fee each month spent to MERCHANT, charged by the sport engine through `Sport.outsideLesson`, only for the played person; stops with a journal line when unpaid; "leave" ends it; finding a town coach replaces it). One engine line in `sport.js` `SP.month` (the played person only, so the town and fingerprints are unchanged). The card now says why there is no coach ("No one in town has played Basketball well enough to coach. 1 other player in town." or "every coach is full") and lists only coaches with a free place. 19 text keys in five languages. Tests: `playSportCityTests` (8 checks); full suite 974/974. Checked in the browser: the adult tile and page, the city button and "Coach in the city" line, Health without sport, and a 9-year-old's Sports & arts page with both cards.

**Small fix (Dec 5 2026): "1 child", not "1 children".** The life summary's family line (`remember.family`) now takes plural forms through nested keys `remember.kids`/`remember.grand` (`count`; English and Spanish one/other, Chinese, Japanese and Korean just the number). Full suite 966/966.

**Play a Life: money weighs harder (Dec 5 2026, the owner chose "make it stronger").** After risky choices the three play styles still ended with similar happiness, so in `js/sim/player-pressure.js`: short of money -14 (was -10) and more stress; a new "Broke" worry on top (under a week's costs, or owing more than you own: -8); unpaid bills -8, bankrupt -10; where you stand in town each month (`s.pzRank`): the poorest fifth of adults "Poorer than most" -5, the best-off fifth "Well off" +4; the bankruptcy mark -15 and lost savings -14; the total limit widened to -35..+14. 6 new text keys in five languages. Re-measured (`risk-spread.js`, 18 lives): average happiness careful 77, gambler 66, hands-off 69 (before 76, 74, 68-70); lowest points 29, 28 and 10. Still only for the played person once they take part; `playPressureTests` 9/9, full suite 966/966.

**Play a Life: risky choices matter (Dec 5 2026, the owner approved the plan as recommended).** Playtests found careful, reckless and hands-off lives ended alike (happiness about 75, stress about 0 for every style; only money differed). New `js/sim/player-pressure.js` (after player-talent-path.js), for the played person only and only once the player has taken part (`w.player.played`), so the rest of the town and the fingerprints are unchanged: (1) worries and comforts, checked monthly (`Player.worries`: short of money counting investments, unpaid debts, bankruptcy, 6+ months without work, prison, lonely at 25+; a 6-month savings cushion and your own home help) shift the happiness target through `p.lifeMod` and add daily stress through `p.lifeStress` (two lines in `goals.js` `G.daily`; only the played person ever has these fields); the hub shows them as red and teal labels with tooltips. (2) Bold choices (a moment choice with a brave or ambitious trait, not moving, trials, appeals or credit) are gambles on the player's own dice (`Player.BOLD`): 65% pay off a little more (+3 happiness, less stress, 10% of a typical month's pay from EMPLOYER), 35% backfire (-6, more stress, 20% spent to MERCHANT, never below a month's costs). (3) Lasting marks (`Player.MARK`, spotted from monthly snapshots): bankruptcy, a failed business, a break-up, losing a partner, prison, losing half your savings within a year, a promotion, a qualification or a windfall weigh on happiness and fade over 2-4 years; each is journalled. (4) When a life ends the succession page adds a line: average happiness, wealthier than N% of the town, bold choices won and lost, the high point and the hardest time (`ended.how`). A new life starts with no marks; coming back carries them on. 45+3 text keys in five languages. Tests: `playPressureTests` (9 checks); full suite 966/966. Re-measured with `docs/playtest/scripts/risk-spread.js` (3 styles x 6 seeds, 35 years from adulthood): lives now differ much more (average happiness 49-92 across lives, was 70-83; low points down to 23), but the per-style medians are still close (careful about 76, gambler about 74, hands-off about 68-70). A stronger wealth effect for the played person is an optional knob, left for the owner. Checked in the browser: the labels on the hub and the How-it-went line.

**Play a Life: the road to a talent career (Dec 5 2026, the owner approved the plan as recommended).** Playtest round 2 found turning professional felt like a wall. Measured (`docs/playtest/scripts/talent-reach.js`, every adult of a 25-year-old town): with hard practice and a teacher from age 8 about 80% could reach a pro rating by 18; from 13, 44% after 6 years and 73% after 10; without a teacher only 3% and 29%. So the rules were fair but invisible: the card never showed the target, refusals gave no numbers, and good players often had no teacher left in town. New `js/sim/player-talent-path.js` (after player-move.js): (1) `Player.talentPath`: the card shows "Rating 52 of the 70 needed to ask for a pro contract" with a bar, an estimate at the present pace ("About 8 years", from `Talent.gainAt`, the same formula the engine uses, now split out of `Talent.gain` with the same arithmetic), the ceiling the person's natural ability allows ("tops out around 69") and up to two tips (a teacher would take about N years, practise hard, join a group, an agency). GO_PRO refusals now say the rating and the 70. (2) `TAKE_CITY_LESSONS`: when no one in town is good enough to teach you, lessons in the city (quality 70, 1.5x a town fee, spent to MERCHANT each month by the talent engine through `Talent.outsideLesson`, only for the played person; stops if unpaid; "leave" ends it). (3) BB-001 "A big break" (important): a semi-professional rated 66+ in their working years may be offered a one-year trial contract by a city scout (take it / keep the day job / turn it down); the contract is reviewed like any other after a year. 40 new text keys in five languages. Tests: `playTalentPathTests` (9 checks, including that the estimate matches real practice within a fifth). Full suite 957/957 (the run caught the big break first named TA-090, which the 50-talent-moments check counts; renamed BB-001, and both talent groups pass on their own). Checked in the browser: the target and bar, the ceiling tip, the estimate with the teacher tip, and city lessons. The town's own balance (about 2.5% of workers professional) is unchanged.

**Play a Life: moving away (Dec 4 2026, the owner approved the plan as recommended).** Before, when the town decided the played person's household moves away, it happened the same day with no question, and a toddler with no children of their own was offered a random resident of any age. New `js/sim/player-move.js` (loaded after player-inside.js): (1) `Migration.monthly` asks `Player.holdMove(w, head, reason)` before a household leaves; it only holds when the game is played on screen (`w.player.stopOn.important`, set by the UI), so tests and headless runs are exactly as before. An adult (head or partner) gets MV-001 (move / stay: the household stays and further moves are ignored for 2 years / wait a year: asked again); a teen 13-17 gets MV-002 when a grandparent, aunt or uncle in town can take them in (go / stay with them: care and home move to the relative, the parents leave / go with a proper goodbye) or MV-003 (three ways to go); a child under 13 just goes. Answers are carried out the next morning; unanswered, or "Let them decide", the family goes. All three always stop the clock. (2) The end of a moved-away life keeps the reason (`ended.reason`, shown on the next-life page). If that person comes back to town (the engine's normal returns) before you take over someone else, a toast and a card offer "Carry on X's life" (`succeed(..., 'back')` keeps the old life's state). (3) The next-life page also lists family still in town (parents, brothers and sisters, grandparents, aunts and uncles, cousins: `Player.family`) and a "Someone about the same age" button (within 3 years, else 6; the player's own dice: `Player.sameAge`). 46 new text keys in all five languages. Tests: `playMoveTests` (12 checks; the teen and family checks use a 34-year-old town). Full suite 948/948 (the run found 2 moment-count checks counting the new questions as life moments; they now skip them like the moments inside, and that group passes on its own). Checked in the browser: the question card, the next-life page with the reason and the new button, and coming back. **Not done (could come later):** following the family into a sister town of a region.

**New game audio, step 3 for the music (Dec 4 2026): the 10 Gemini tracks are in the game.** The owner generated them into `Sound effects new/`. `tools/prep-music.py` (ffmpeg) prepares them into `Sound effects/` under the old names, so `js/ui/audio.js` did not change: loop tracks lose Gemini's 5-10 s fade-out and their last 3 s are crossfaded into the opening (seamless loop, 150-170 s each); festival cues lose the silence at the end and get a 1.5 s fade-out. Loudness is now even: loops at -20 dB average, festival cues at -17 dB (the old tracks ranged from -12 to -32 dB, so the day and night music is louder than before and the setup and boom music quieter). Checked: all 10 load in the browser with the expected lengths. The short effects are unchanged for now (the code-made demo is still only in `Sound effects new/`). **Left:** the owner listens in game and says if a track should be louder/quieter or re-generated; the owner fills in the record table in `docs/AUDIO_PROMPTS.md`; the remaining effects (step 3 for effects) when the owner wants them.

**New game audio, step 1 (Dec 3 2026): the plan, the Gemini prompt sheet and a demo of sounds made by code.** The owner wants every sound replaced by ones that can be used commercially (the current ones are licensed for non-commercial use only). Plan: (1) the prompt sheet and a demo; (2) the owner generates the 10 music tracks in Gemini (Lyria) into `Sound effects new/`; (3) Claude trims, loops and levels them (ffmpeg) and makes the rest of the short effects, with CC0 library sounds for the train horn, car honk and fireworks (the owner approves each one); (4) swap them in under the same file names (no game-code change), add a sound board to compare old and new, add `Sound effects/CREDITS.md`, and run the tests; (5) the owner checks Google's terms again before any paid release (Google's terms on distributing generated music are not settled; keep the record table). Done in step 1: `docs/AUDIO_PROMPTS.md` (rules, 10 prompts with file names, lengths and loop/once, a record table) and `tools/make-sfx.py` (standard library only, fixed seed; bell, mallet, noise and a small echo; writes 44.1 kHz mono .wav into `Sound effects new/`, gitignored). The demo: `UI click`, `milestone chime`, `hired or promoted jingle`, `cha-ching` (the last is .wav; the game's name is .mp3, settled in step 4), levelled to about the old sounds' loudness (mean -20 to -23 dB). No game files changed, so no tests were run. **Next:** the owner listens to the demo and generates the music.

**Release and PL-16 (Dec 3 2026): `feature/playable-life` merged into `main` (owner's go-ahead; merge commit ac19f00), and the website copy (PL-16, the owner chose no Vite).** `python tools/build-site.py` builds `dist/` (not committed): only what a player needs, all tracked in git. It contains `index.html` and everything it lists, the other languages, the fonts, `Sound effects/` and LICENSE. The art pictures move out of the scripts into `.png` files, the music is re-encoded at 128 kbit/s with ffmpeg (52 MB to 27 MB; `--no-music` skips it), and every file gets `?v=<commit>`, including the languages `js/core/i18n.js` loads later (rewritten in dist only). The build stops on `Idea/`, `Prompt for later.txt`, docs, tests, tools, git files, any untracked file, or a likely secret. Fonts: Inter and Silkscreen (OFL, latin and latin-ext) are now in `assets/fonts/` and `index.html` loads them locally (no Google Fonts on the game page). The report's Google Fonts line in `js/ui/report.js` is unchanged, because the report check-values hash the whole HTML; changing it needs the owner's approval. Checked on a local server (`life-sim-dist`, port 8767): the town draws with the art from the `.png` files (1256 frames), people are repainted (pixel reads work over http), Chinese loads, the fonts are local, the sounds respond, and there are no missing files, console errors or requests to other sites. Size: a first visit is 6.3 MB (3.9 MB compressed); other languages 3.8 MB and sounds 27 MB load only when needed; the largest file is 3.7 MB. Guide and owner's checklist: `docs/WEBSITE.md` (sound licences to check; Cloudflare Pages steps). Publishing is the owner's decision. Full suite 923/923. **Next:** the owner checks the sound licences and decides on publishing; the Chinese review is still open.

**Talent careers, step 7 of 7 (Dec 2 2026): balance. Talent careers is complete.** `tools/talent-balance.js` runs 16 towns (Malaysia, UK, USA, China; 2 seeds; talent on vs off; 15 years; 300 founders): `python tools/edge.py tests.html "await (await fetch('tools/talent-balance.js')).text().then(eval)" 2700`. Found and fixed (`js/sim/talent.js`, `js/sim/actions.js`): (1) professionals browsed the job board weekly like everyone else and left for any job paying 15% more (Sales, Barista, Waiter; median 0.7 years as a pro): a talent professional no longer browses it (they still leave by burnout, starting a business, retiring, a lost contract, or a much better offer). (2) With that, pros piled up (one US town had 10, 11% of workers) and fame often reached 100: a town now supports about 2.5% of its workers as professionals, at least one (`TA.PRO_SHARE`; Play a Life's GO_PRO is not limited), and a pro's fame grows at (rating - 62) / 20 a month (was / 12). Final run: no invariant errors; the same running time on and off (319 s vs 308 s); 27-46% of children and 9-21% of adults practise; 1-6 teachers; 2-14 semi-professionals; 0-4 pros (up to 2.6% of workers); fame from 8 to 100 (one at 100); 1-7 fake-agent scams and 0-5 copying cases in 15 years; the arts centre opens in the first month (towns of 300). Unemployment on vs off moved a few points both ways across the three runs (22.9 vs 22.8, 24.8 vs 22.8): chance in towns of ~300, as in the earlier balance checks. Tests: `talentTests` has two new checks (pros keep their career; the town's limit on pros). Full suite 923/923. **Next (the owner's decisions):** merging `feature/playable-life` into `main`, PL-16 (Vite website), and the native speaker's Chinese review.

**Talent careers, step 6 of 7, part 2 (Dec 2 2026): the Phase 11 art is in the game.** `LES-art-P11.zip` (7 sheets and notes.txt) is in `Idea/Art upgrade/phases/P11-talent/` (local only). Manifest: `python -E -P tools/art/p11manifest.py "Idea/Art upgrade/phases/P11-talent" tools/art/manifest-p11.json` (reads ChatGPT's boxes from notes.txt; the props people hold keep their own colours), then the usual `tools/art-import.py`; the pack is `assets/art/art-P11.js` (script tag after art-P10 in index.html and tests.html). What it does: (1) the town: the arts centre and gaming café pictures replace the drawn stand-ins (picked up by `frontIds` in art.js; the drawn ones stay as the fallback); two sculptures and the busker's spot are drawn in the sculpture garden (`drawSculptures`, renderer.js). (2) Rooms (`js/render/public-room.js`): the arts centre shows the stage hall (curtains, spotlights, drums, grand piano, mics, theatre seats, prize table) or the gallery and studio (paintings on the wall, sculptures, benches, easels, potter's wheel); the gaming café a gaming room (tournament screen, light strips, chairs facing us and away, console sofa, snack counter). New places: perform, piano, drums, easel, seat, gamef, gameb. Musicians play guitar, sing, violin, piano or drums (fixed per person); actors act and now and then bow; artists paint; pro gamers and visitors game (children with a controller); the stage audience claps. Only real people, as before (the rooms are often quiet: only pros work there). (3) Homes (`js/render/room.js`): each household member who practises adds an instrument (keyboard, guitar, violin or piano), an easel and paints, or a gaming desk; a trophy shelf when someone is good or known. People who practise sometimes practise at home (instrument, painting, acting; on the sofa a game; children: recorder, drawing, paper crown, controller). Drawing only: no world dice, fingerprints unchanged. Tests: `talentArtTests` (9: every piece and 14 poses x 4 frames, building fit, the three rooms' places, who does what, the home pieces, the sculpture garden); the public-room test counts the new places. Full suite 921/921. Known: the gaming 'desks' are drawn as gaming chairs (ChatGPT's pieces), used as seats. **Next:** step 7 (balance) after the owner's review.

**Talent careers, step 6 of 7, part 1 (Dec 2 2026): ChatGPT's 50 talent moments imported; the Phase 11 art prompt.** `LES-events-talent.zip` (TA-001..050, five languages) is kept as `Idea/Event redesign/new-moments/new-talent.txt` and `summary-talent.txt` (zip in `new-moments/zips/`), imported with the usual command: 0 problems, 315 new moments in all. 25 moments have a `Field:` (all four talents). Like the sport and feud moments, they are everyday moments (none stops the clock). Fix: a parent's moment with a Field (TA-043, e-sports) follows the child's talent, not yours (`Pl.talentFieldOf`, `js/sim/player-talent.js`). Tests: `playTalentMomentTests` (10: every moment's situation, names, requests and real effects; all five languages; names in the gaming, parent and rival moments; field limits; the two effects in words; a real choice). The Phase 11 art prompt is `Idea/Art upgrade/phases/P11-talent/prompt-P11.md` (local only): 7 sheets: `p11-buildings` (Arts Centre 9x7 tiles, Gaming Café 4x4, two sculptures, a busker's stage), `p11-stage`, `p11-gallery`, `p11-gaming` (rooms), `p11-home` (keyboard, piano, guitar, violin, easel, gaming desk, trophy shelf), `p11-poses-adult` (9 poses) and `p11-poses-kids` (5 poses), mask colours as in Phase 10. **Next:** the owner sends the art prompt; then part 2 imports `LES-art-P11.zip` (manifest, building art replacing the drawn arts centre and café, rooms, poses), then step 7 (balance).

**Talent careers, step 5 of 7 (Dec 2 2026): the ChatGPT prompt for 50 talent moments, and the importer ready for them.** The prompt is `Idea/Event redesign/prompt-talent.md` (local only): 50 moments TA-001..050 (talentKid 6, talentTeen 6, talentGaming 6, talentEvent 5, talentSemi 5, talentPro 5, talentStruggling 6, talentTeacher 3, talentParent 4, talentRival 4), the four hard stories (fake agents, copying, parents worried about gaming, the struggling artist), the same file format as the feud moments, back as `LES-events-talent.zip` with `new-talent.txt` and `summary-talent.txt`. Each situation now offers only names that are always there ({field} everywhere; {parent}, {friend}, {student}, {child}, {rival} where the situation needs them; no {teacher}, {partner} or {event}, which could be missing). Importer (`tools/events-import.py`): new effects `TALENT SKILL +1..4` and `TALENT FAME +-1..3`; the TA situations and their names; the requests each situation allows (`TA_REQ_OK`; FEUD only in talentRival); an optional `Field:` line (music, art, acting, esports; talentRival only music or art); TA moments take every game stage their ages touch; targets (FIND_TEACHER -> talentFindTeacher, the rest talentNone); `fx.tskill` ('music skill +2') and `fx.tfame` in five languages. Game (`js/sim/player-moments.js`): a moment with a field shows only to someone practising that talent; the two effects change your talent's skill (and best) and fame. Checked with two sample moments (then removed): a wrong request is refused, the field limit works, the effects and their words show. momentTests counts the talent effects as real effects. **Next:** the owner sends the prompt to ChatGPT; then step 6 (import, and the Phase 11 art prompt).

**Talent careers, step 4 of 7 (Dec 2 2026): Play a Life.** `js/sim/player-talent.js` (after `player-sport.js`). Requests: TAKE_UP_TALENT {field} (6-75; an old field keeps its skill), PRACTISE {load} light/normal/hard (stays until changed; hard x1.4 practice and a little stress, light x0.6; also PRACTISE_HARD / PRACTISE_LIGHT for the moments), FIND_TEACHER {pid} (the teacher decides; best 10+ above your skill; fee monthly through the engine) / LEAVE_TEACHER, JOIN_GROUP / LEAVE_GROUP (a band, art circle, theatre group or e-sports team with 2+ townspeople of your field within 12 years: practice x1.15, happier; it breaks up when they stop), ENTER_CONTEST (an open contest now against 7 simulated rivals: place, prize RM1000/500/250 for adults, fame), SHOWCASE (release a song, exhibit, showreel, stream: hit / some notice / flop; money for adults), SIGN_AGENT (16+: a real agency signs a paid performer rated 64+; otherwise a fake agent may ask RM800-3000: spotted by intelligence and care, or paid and gone), GO_PRO (18+, rated PRO-2 or better, not past the field's peak +10: a talent job on a one-year contract), BECOME_TEACHER (22+, best 55+: the town can then hire you as a teacher), QUIT_TALENT (a talent job ends: back to the job market), COPY_WORK (music or art, a better paid rival: money and fame, or caught half the time: fame -10, a feud, standing -4), LIMIT_GAMING {pid} (a parent: six months of light practice for an e-sports child). Monthly: a child who games hard loses a little school ability (capped at 0.3) and stress; the parents may notice (journal `ta.worry`) and set a three-month limit (`ta.limit`; hard practice refused). Engine change: `TA.gain` multiplies by the load and the group (only the played character and limited children have them, so the town is unchanged otherwise). The Talent card is on the Health page after Sport (`talentHtml` in `js/ui/player-ui.js`); the moment situations for step 5: talentKid, talentTeen, talentGaming, talentEvent, talentSemi, talentPro, talentStruggling, talentTeacher, talentParent, talentRival (targets talentFindTeacher, talentPerson). 173 keys in five languages, 12 sentence patterns. Seen in the preview: the card renders, a greyed button says why, a contest result shows in the journal. Tests: `playTalentTests` (17). **Next:** step 5 (the ChatGPT prompt for about 50 TA moments).

**Talent careers, step 3 of 7 (Dec 2 2026): screens.** `js/ui/talent-ui.js` (read-only): `UI.talentCard` on the person panel after the feuds card (field and level, skill and rating bar, teacher, students, fame, agency, the last three prizes); `UI.talentTownHtml` on the Society tab after the feuds card (practising, share of children and adults, paid now and then, professionals, teachers; by field; when the arts centre opened; events of the last two years with winner and entrants; fake agents and copying; the famous-people list); `UI.famous(w, n)`: one list for talent and sport (fame 20+, the higher of the two, most famous first; athletes show their sport) - the first place athletes appear outside Play a Life; `UI.talentReport` in the report on the same line as the feuds section (so the stored report check-values are unchanged; empty before revision 18). Names link through `UI.plink` when the panels are loaded (plain names on the tests page). 45 `ta.*` keys in five languages (years as `ta.year`: Y15, 第15年...). Seen in the preview (a 300-founder Malaysian town after 6 years): card, Society card and famous list render, no console errors. The preview showed two people teaching each other: fixed (a teacher's best is now 10+ above the student's skill and is never one of their own students; a new invariant). Tests: `talentTests` now 21. **Next:** step 4 (Play a Life).

**Talent careers, step 2 of 7 (Dec 2 2026): the arts scene.** `js/sim/talent-scene.js` (system 'talentscene', order 153, daily hook, own dice `w.rng.talents`). The arts centre: town block 'a' (`js/data/town.js`: `artscentre` 9x7, `gamingcafe` 4x4, a decor sculpture garden), built on a free lot (one is always kept free) once the town has 250 people; talent jobs then work there (gamers at the gaming café; `TA.place`). Map drawings are placeholders in `js/render/art.js` (signs PUSAT SENI / CYBER CAFE, English in the UK, US and China packs) until the Phase 11 art; no room view yet (`publicGroup` is null for them). Yearly events: art exhibition (Mar 10), town concert (May 18), theatre show (Jul 26), e-sports tournament (Aug 5; ages 12-40), school play (Oct 25; children and teens, the lead logged, parents pleased), national contests (Dec 5; rated 68+, against 30 simulated entrants at N(76, 6), prizes 20000/8000/4000). Town events: up to 16 entrants rated 30+, prizes 3000/1500/800, fame 3/2/1; awards in `p.talent.awards`; 15% of adults enjoy a night out; feed lines (cat 'arts', icon 🎭). Agencies: a semi-professional rated 66+ may be signed (`t.agent`; 4% a month, more with fame): paid in 65% of months (less 15% commission), a pro chance of 25% from rating 70, fame x1.3; dropped when they fall away. Fake agents: ages 16-35, rated 35+, daring and not careful (`TS.scamChance`); a fee of 800-3000 (px) goes out of town (MERCHANT; a parent pays for a teen), stress and unhappiness; a police warning every third case. Copying (`TS.copyChance`): music and art semi-pros or pros copy a better rival; caught half the time (fame -10, both logged, a feed line, a feud with reason 'copying' at 60% when ties are on), else fame +1. Also: the good rarely give up (stop chance x0.4 from rating 65); semi fame now (r-60)/60 a month. Probe (15 years): the centre opens in the first months, 2-5 pros, 8-20 semi-pros, 2-8 well known (fame 30+; mostly the town's top performers who keep a better-paid day job), 4-7 scams, a few copying cases, no consistency errors, about 22 s a town. Translations: 15 sentence patterns and 12 terms in zh-Hans, ja, ko, es. Tests: `talentTests` now 16. Step 3 followed (entry above).

**Talent careers, step 1 of 7 (Dec 2 2026; plan approved the same day, rules revision 18, setting `talent`, on by default; the defaults and Today's rules now use revision 18): the talent engine.** The plan (owner's answers): music, art, acting and e-sports; realistic earnings (most stay amateurs, a few earn from gigs, very few turn professional); hard stories: fake agents, copying someone's work, parents worried about gaming, the struggling artist; one new arts centre (stage, studio, gallery) with e-sports at a gaming café; one shared famous-people list with athletes. Steps: 1 engine, 2 arts scene and arts centre (events, agents, fake agents, copying), 3 screens, 4 Play a Life, 5 ChatGPT's ~50 moments (TA-xxx), 6 Phase 11 art, 7 balance. Step 1, `js/sim/talent.js` (system 'talent', order 152, own dice `w.rng.talent`): `p.talent` = { id, skill, best, teacher, since, last, fame?, semi?, gigs?, stopped? }, one field a person (separate from sport). Rating = 5 x the field's abilities now + 0.45 x skill + up to +-5 personality; practice like sport's training (age, gift = the field's abilities in the potential, discipline, a teacher x1.3-1.9); e-sports skill fades after 28. Teachers: townspeople whose best skill is 55+, up to 6 students, fee `px(100 + 250q)` a month paid by the student or a parent (earned.gigs). Starting towns are seeded (30% of children, 8-18% of adults). Earnings: rated 60+ adults may become semi-professional (log `Was paid for a gig/a painting/a part in a play/streaming games for the first time`) and are paid in about 45% of months (uneven, from outside the town); rated 72+ (to the field's peak age + 10) may turn professional: `C.TALENT_JOBS` musician/artist/actor/gamer (pay 0.7-0.9 x police, more for the better), outside the job market, `job.talent` (not laid off or promoted; `labour.js`), one-year contracts renewed only while rated 66+ and known (fame 10+) or by luck. Fame grows with paid work (pros most), fades 1.5% a month; fame 30+ brings uneven royalties. Invariants, hash and snapshot (`row.talent`, `row.talentPros`). Probe (`tools/talent-probe.js`, 15 years, 300 founders): 28-41% of children and 11-19% of adults practise; 10-21 semi-professionals; 1-2 pros at a time (about 1% of workers); 0-2 famous; no consistency errors; about 20 s a town. Translations: the job titles, the first-paid lines and the setting in zh-Hans, ja, ko, es. Tests: `talentTests` (10). Also fixed `tools/ties-balance.js`, which set only `LES.Countries.use` and so ran Malaysian towns for every country (it now passes `country`). Step 2 followed (entry above).

**Feuds and alliances, step 6 (Dec 2 2026): ChatGPT's 50 feud moments. Feuds and alliances is complete.** `LES-events-feud.zip` (FA-001..050, five languages) is kept as `Idea/Event redesign/new-moments/new-feud.txt` and `summary-feud.txt` (zip in `new-moments/zips/`), imported with the usual command (`python -E -P tools/events-import.py "Idea/Event redesign/redesign" "Idea/Event redesign/new-moments" <events.json> "Idea/Event redesign/translations"`). Importer: the 12 tie situations and their names (`TIE_WHEN`), targets MAKE_PEACE/FORM_ALLIANCE/COMPLAIN -> `tiPid`, TAKE_SIDES -> `tiSides`, a check that each request fits its situation (no peace or complaint in tieFriendFeud, where `pid` is the friend; none for a child), new effects `FEUD {name} +-n` and `ALLY {name} +-n` (5-20). FA moments use the game's stages by age, and the adult ones (to 90) also reach seniors (`stages` on the entry; `player-moments.js` reads `n.stages || [n.stage]`; older moments unchanged). `Pl.applyEffects`: FEUD/ALLY change an existing tie's heat; a feud below 8 is let go ('faded'), an alliance below 10 drifts apart; a positive FEUD with someone you are not tied to starts a small quarrel ('sides', heat 15+n); journal words `fx.feud`, `fx.ally`, `fx.end.feud`, `fx.end.ally`. FORM_ALLIANCE now also works with a rival once the feud has cooled below 40 (half the usual chance; the feud ends and an alliance starts at 30; code `ok_rival`), because two moments ask a rival to team up. Earlier moments' data are byte-identical. Tests: `playTiesTests` now 15 checks. Next was talent careers (entry above).

**Feuds and alliances, steps 1-5 and 7 (Dec 1 2026, rules revision 17, setting `ties`, on by default; Today's rules and the defaults now use revision 17).** Engine `js/sim/ties.js` (system 'ties', order 158, own dice `w.rng.ties`): `w.ties.list` = [{ a, b, k: 'feud'|'ally', why, since, heat }], at most 3 feuds and 5 alliances a person (ordinary friendship stays a count). Feuds start from neighbours (same block, `Floods.blockOf`; impatience), colleagues (same `job.place`), the boss who fired you (`Labour.endJob`), business rivals (same type; a closed shop's owner blames the other), a bitter break-up (`Family.separate`), an inheritance (death hook), elections (losers vs the winner), sport (the same podium twice, `sport-comp.js` medal), taking sides (close allies) and a long feud passed to grown children (`fam`: the two family names; news line). Alliances: colleagues, the congregation (devout, same religion), good neighbours, owners who trade, the flood clean-up and the open house (`Ties.met`), in-laws (coupled hook), the leader and the officials, the enemy of my enemy. Monthly: feuds cool (0.8 + 1.6 x patience) and flare when the two keep meeting; stress and a little unhappiness from bitterness; elders (65+, responsible) help make peace; money disputes reach the small-claims court (fees, an award, a news line); allies give up to a month's costs in hard times (at most once in six months). Peace at a festival both celebrate (relatives 30%, others 15%). Effects elsewhere (all 0 or x1 with it off): votes (`Ties.vote` in `government.js` decide), council cronyism (`Ties.loyal`), hiring (hireWeight: an ally's family x1.25, an enemy's x0.3), sales (`Ties.bizF` in finance: feuding same-type owners x0.93 each, allied owners of different types x1.02), crime (temptation +0.35 and assault aimed at the enemy when a feud is bitter, heat >= 55). Screens (`js/ui/ties-ui.js`): a Feuds & allies card on the person panel, a town card on the Society tab, a report section, dashed red/green map lines from the selected person (to the other's home when they are indoors). Play a Life (`js/sim/player-ties.js`): MAKE_PEACE, TAKE_SIDES, FORM_ALLIANCE, COMPLAIN (council: mediated / upheld with a fine / rejected; only neighbours, work, business), the card on the Community page; 12 moment situations (tieFeud, tieNeighbour, tieRival, tieWork, tieFamily, tieElection, tieBitter, tiePeace, tieAlly, tieAllyNeed, tieFriendFeud, tieChild) and targets tiNone, tiPid, tiSides, ready for ChatGPT's 50 moments (FA-xxx; the importer gets the situations, FEUD/ALLY effects and targets when they arrive). Texts in five languages (keys, glossary, 14 sentence patterns). Balance (step 7, `tools/ties-balance.js`, 16 towns, 15 years, Malaysia/UK/USA/China, 2 seeds, on vs off): about 4.5% more running time; 6-12% of adults in a feud at a time, 40-65 alliances; 60-80 feuds started per town, 6-18 made peace, 0-4 court cases; happiness 70.8 vs 71.0; unemployment 16.5% vs 15.3% (within town-to-town noise: five towns higher, three lower); no consistency errors. Tests: `tiesTests` (17), `playTiesTests` (9); `tools/ties-probe.js` (one town). Step 6 (the 50 moments) followed on Dec 2 (entry above).

**Phase 10 people poses, the redo (Dec 1 2026).** ChatGPT's `LES-art-P10-poses.zip` (now unzipped in `Idea/Art upgrade/phases/P10-festivals/`, zips deleted; the first attempt kept as `rejected-*.png`) matches the Phase 9 style: 18 poses of four frames, exact 48 x 72 / 48 x 60 boxes on the 3 x 3 grid, mask colours only plus neutral prop colours (the manifest's `keep` list). `tools/art/p10manifest.py` takes `notes-poses.txt` as a third argument; `assets/art/art-P10.js` rebuilt (the 42 object pieces unchanged). Ids `person.adult.{angpow,salam,feast,dish,lamp,wave,umbrella,wade,carrybox,sweep,scrub,handout,coat}.0-3` and `person.child.{angpow,lantern,puddle,snowman,sparkler}.0-3`. Used at home (`seasonPose` in `room.js`): the open house (salam, feast at the table, dishes, festival packets, waving), festival nights (children's sparklers, Mid-Autumn lanterns, the Deepavali oil lamp), the mud clean-up (sweeping, scrubbing); in the relief-centre hall (staff hand out water, some evacuees carry boxes). The outdoor poses (umbrella, wading, coat, puddles, snowman) wait for an outdoor close-up (the town map draws people from code). Test: `festivalArtTests` (5).

**Festivals and seasons, step 7 of 7 (Dec 1 2026): final balance. Festivals and seasons are complete** (except the people poses: the owner has a prompt to redo `p10-poses-festival/weather/kids.png`; when they come, import them with `tools/art/p10manifest.py` extended and use them for the open house, the relief centre and the clean-up). 16 towns (Malaysia, UK, USA, China; 2 seeds; seasons on vs off; 15 years): no invariant errors; unemployment 13.2% vs 12.0% (small towns, one US town at 25%; the larger 16-town check gave 14.2% vs 13.8%), happiness and median wealth about the same; about 15% more running time. Per town in 15 years: 15 flood warnings, 22-88 evacuated households, 90-230 clean-up helpers, 1-6 dengue cases, 15-24 open-house seasons (Malaysia, over half of the visits across religions), 120-470 family reunions, a dragon boat race every year in China, 450-900 weeks of holiday programme. **Next in the agreed order:** feuds and alliances between townspeople.

**Festivals and seasons, steps 3-6 of 7 (Dec 1 2026, rules revision 16): floods, Play a Life, ChatGPT's 50 moments, Phase 10 art.** Step 3 (`js/sim/floods.js`, needs the government setting, which runs the flood): a warning three days before the flood day (households in low-lying blocks get ready by their care: `p.floodPrep`; feed line); on the flood: getting ready halves the damage, owners with a home loan have insurance (half, paid by the bank), 40% is paid now and the rest is a repair bill paid weekly (`p.floodRepair`), everyone at home stays at the relief centre in the community hall for 3-10 days (children shown there; history line), schools close three days, businesses in flooded blocks sell a fifth less that month, homes in blocks that flood again and again lose up to 12% (`Housing.value`); a clean-up week (CLEAN_UP, a choice like an outing at the nearest flooded home: takes some of the bill off; history and feed lines); a week later about 3% of evacuees fall ill (dengue). Climate trend (setting `climate`, off by default): floods and heatwaves up to twice as likely after 50 years (also the region's monsoon). Relatives living in a sister town are skipped by homecomings (that town keeps their books: fixed E-12 and a region test). Step 4 (`js/sim/player-festival.js`): requests GO_HOME, HOST_OPEN_HOUSE (planned up to a week before; once you have acted the town no longer picks you), VISIT_OPEN_HOUSE, GIVE_ANGPOW, FESTIVAL_STALL, SEASONAL_JOB, HOLIDAY_PROGRAMME (once you have acted the town no longer books it for you), TAKE_LEAVE, PREPARE_FLOOD (likewise for the warning), EVACUATE (early: less stress and harm), JOIN_CLEANUP; the festival card (`Player.festCard`; Community page for adults, Learn page for children); texts in five languages. Festival moments are also checked weekly (`offerEvents` with a filter; festivals, floods and snow days are short). Step 5: ChatGPT's `LES-events-festival.zip` (50 moments FE-001..050, ages 3-90, five languages) kept as `new-moments/new-festival.txt` and `summary-festival.txt`; importer: the 17 situations and their names, `Only:` (festival ids; `Player.festIdNow`), targets `fsNone`, `fsOpenHouse`, `fsKid`, stage by age. Founders have no family in town, so reunion, going-home and grandparent moments mostly come in later generations; a 6-year life saw 2-8 festival moments. Step 6: ChatGPT's `LES-art-P10.zip` (`Idea/Art upgrade/phases/P10-festivals/`; ChatGPT could not load the style references and drew on the pixel grid): the 42 pieces of the five object sheets imported as `assets/art/art-P10.js` (`tools/art/p10manifest.py` builds the manifest from its notes; `tools/art/manifest-p10.json`); the three people sheets were not used (off-style, frames barely change). Homes (`Room.plan`, `Festivals.homeLook`): festival decorations from a week before to a week after (Raya ketupat, pelita, kuih; Chinese New Year lanterns, scrolls, oranges; Deepavali kolam, lamps; Christmas tree, presents, lights; Mid-Autumn lanterns, mooncakes; fairy lights otherwise) placed where keepsakes go or on free floor in any room; the open-house food; flood water over the floor, then mud, a ruined sofa and the mop. The hall becomes the relief centre (tables cleared; camp beds, mats, aid boxes, water, the food line, the desk: `Room.reliefPlan`). Town map: flood water tiles, mud in the clean-up week, the relief tent by the hall, the festival market on a free lot in the rush. Checked in the preview, no console errors. Speed: from the same snapshot, seasons cost 15-21% more running time (Malaysia, UK, China); unemployment 14.2% with vs 13.8% without (16 towns). Tests: `floodTests` (12), `playFestivalTests` (15), `festivalArtTests` (4). **Next:** step 7 (a final balance over many towns, and a prompt to redo the three pose sheets).

**Festivals and seasons, step 2 of 7 (Dec 1 2026, rules revision 16, `js/sim/festivals.js`): festivals as social occasions.** On a festival's first day, for households that celebrate it (`Society.celebrates`, needs the society setting): reunions (a grown child in another home in town and the parents' household are happier and calmer; single relatives of 27-40 are sometimes asked when they will marry: a little stress; feed line); going home (grown children who moved away come home to their parents, the fare taken from the wealth they live on elsewhere; a resident whose parent moved away travels to them, pack `seasons.fare`; history lines). Open houses (Malaysia: Raya, Deepavali, Chinese New Year, Christmas, Gawai; pack `seasons.openHouse`, `ohCost`): about one celebrating household in eight may host for two weeks (food paid; likelier with charisma and a better home); other adults may drop in once a season (OPEN_HOUSE, a choice like an outing at the nearest host's home; calmer, happier; they join the social pool there, so people meet); visits across religions are counted; at the end the hosts are logged and the feed reports hosts, visits and visits across religions. Festival money (pack `seasons.gifts`: duit raya, ang pow, red packets, presents): 30% of a household's festival spending (`society.js`) goes to its young relatives in town (children, grandchildren, nieces and nephews under 18), equally, as their own cash. Festival markets: stalls, shops and restaurants sell up to 15% more in a month with the festival rush (`Festivals.bizMult` in `Finance.bizMonth`; `Seasons` counts rush days per month). Festival sport: a fun run on the national day (Merdeka, Independence Day, National Day; pack `seasons.funRun`), a dragon boat race in China (the town's 12 strongest against seven crews). Texts: sentence patterns for every new history and news line and the activity in four languages. Balance (16 towns, 15 years): unemployment 14.0% with seasons vs 13.8% without, happiness 71.1 vs 70.6, median wealth about the same; the extra running time measured on the same town is about 13%. Tests: `festivalTests` (11). **Next:** step 3 (floods with warning, relief centre and recovery).

**Festivals and seasons, step 1 of 7 (Dec 1 2026; plan approved the same day, rules revision 16, `js/sim/seasons.js`): seasons and the school year.** The plan (all four countries; realistic floods; a climate-trend option under Advanced, off by default; steps in order): 1 seasons and the school calendar, 2 festivals as social occasions (going home, reunions, open houses, festival money, festival markets, festival sport), 3 floods with warning, relief centre and recovery, 4 Play a Life (requests, festival card, watch your open house), 5 ChatGPT's ~50 moments (`LES-events-festival.zip`, IDs FE-001..050, situations festPrep, festHome, festReunion, festOpenHouse, festHosting, festGiving, festChild, schoolHoliday, holidayParent, seasonalWork, floodWarning, floodShelter, floodCleanup, floodHelper, badAir, snowDay, rainySeason; optional `Only:` festival ids; requests GO_HOME, HOST_OPEN_HOUSE, VISIT_OPEN_HOUSE, GIVE_ANGPOW, FESTIVAL_STALL, SEASONAL_JOB, HOLIDAY_PROGRAMME, TAKE_LEAVE, PREPARE_FLOOD, EVACUATE, JOIN_CLEANUP), 6 Phase 10 art (`LES-art-P10.zip` in `Idea/Art upgrade/phases/P10-festivals/`: festival market, flood tiles, home decorations per festival, open house, relief centre, flooded room, festival and weather poses), 7 balance. Both prompts were given to the owner in the chat. Step 1: weather is worked out in the simulation (`Seasons.sky` / `weather` / `snowAt`, the same numbers the screen always showed; `Ambience.weather` and the snow spells now call it). School year (pack `seasons.school`, day-of-year ranges for each country): children are at home on school holidays, festival days and UK/US/China snow days (`Seasons.schoolOff`; `World.childDay` labels). Weekly in the long holidays a child of 6-11 whose carers all work is minded by an adult at home, else a grandparent in town without a job, else a paid holiday programme (pack `seasons.programme` a week; the child goes to the school building), else the parents juggle (stress). Winter heating (pack `seasons.heating`, UK/US/China, Nov-Mar). The festival rush (pack `seasons.rush`): delivery, market, promoter and labour gigs pay 30% more in the three weeks before (`Seasons.gigMult` in Actions). Weather nudges outings (venueBias: park, futsal, golf -2..-4 on rain, haze, smog, heat, snow; mall, cinema, bowling +1). Setting `seasons` (Society & religion), Today's rules = revision 16; the top bar shows School holidays / Schools closed (snow). Balance (16 towns, 15 years, sport on): unemployment 13.9% with seasons vs 13.8% without (a first try with a -7..-14 weather penalty raised it to 14.7%: found by switching parts off one at a time), 11% more running time (the day's weather, school day and rush are worked out once a day), no invariant errors; 79-105 school-holiday days a year. Tests: `seasonsTests` (12). Two older tests depended on one town's history and were made sturdier, not changed in what they check: the sport share test uses town 'sp-y2' ('sp-years' became an outlier with 2 of 27 children playing; five towns average 35% with seasons, 39% without), and the "first full-time job" helper holds the other moments back while it waits (one important moment a month is picked at random). Full suite 791/791. **Next:** step 2 (festivals as social occasions).

**Sports careers, step 5 of 7 (Nov 30 2026): ChatGPT's 55 sport moments. Sports careers are complete.** `LES-events-sport.zip` (SP-001 to SP-055, ages 7-60, 165 choices, five languages) is kept as `Idea/Event redesign/new-moments/new-sport.txt` and `summary-sport.txt` (the zip in `new-moments/zips/`; the empty `sport-moments/` folder is gone), imported with the usual command (`tools/events-import.py`). Importer: new effects SKILL +N (1-4), FORM +/-N (1-10), FAME +/-N (1-3), INJURY minor; the sport situations and their names; targets for the sport requests (`sportNone`, `sportFindCoach`, `sportStudent`, REST `rest`); SP moments take the game's stage by age (child, teen, adult); a coach moment that asks to take on {student} uses `sportCoachNew` (a young player not yet yours); `sport.lc.<id>` (the sport's name, lowercase in English and Spanish) for {sport}; the words for what changed (`fx.skill`, `fx.form`, `fx.fame`, `fx.injury`) in five languages. Game (`js/sim/player-sport.js`): situations sportKid, sportTeen, sportScouted, sportBigEvent (sports day, school games, town marathon, nationals or the international games within 14 days), sportPro, sportInjured, sportFading (28-44, past the sport's peak, still competing), sportCoach, sportCoachNew, sportFun, sportParent; each needs its named people to be here ({coach}: your own coach, else the club's, else the town's best coach of the sport, else its best older player). Effects (`Player.applyEffects`, `js/sim/player-moments.js`): skill (0-100, also the best), form (-10..10), fame, an injury of 1-3 weeks; only while you play. Checked: played lives see 13-15 sport moments as a child (8 years), 9 as a teen, 0-3 as an adult (more if you play or your child does), no invariant errors. Tests: `playSportMomentTests` (9). 

**Sports careers, step 7 of 7 (Nov 30 2026): balance check.** Ran 32 towns for 25 years (Malaysia, UK, US, China; ~100 and ~500 founders; sport on and off). No invariant errors; the same running time with sport on or off; unemployment differences with sport on vs off were noise (both ways, small towns). About 25-33% of children and 10-15% of adults play. Towns of ~500 build the club and the sports complex (China's towns of 400-450 do not reach `CLUB_MIN`); pros are 2-3% of workers there, mostly the club's own squad (individual pros 1-2 per town). Fixed (`js/sim/sport-comp.js`): (1) the club topped the league every season (opponents were always strength 57): the league now has a level (`club.lvl`) that slowly follows the club's strength, like promotion, never below 57; positions now range 1st-10th. (2) Town records sat on the floor (sprint 10.48 s, swim 48.99 s, marathon 2:15:48) even in towns of 100: above national level (82) the time now nears the floor but never reaches it; records are now 10.6-10.8 s, 49-51 s, 2:16-2:19. (3) Medals were mostly gold: sports day now has every child of the age running (medals still only to sport players), and the school games a district field of 15 (was 7). The town marathon still often goes to the town's one trained runner (realistic). Translations: every `sport.*`, `act.*`, `cmd.*` and `nw.*` key is in all five languages (599 each). Tests: two balance checks in `sportCompTests`. Step 5 followed the same day (above).

**Sports careers, step 6 of 7 (Nov 30 2026): Phase 9 art, the sports complex and its rooms.** ChatGPT's `LES-art-P9.zip` (8 sheets, `Idea/Art upgrade/phases/P9-sport/`) imported as `assets/art/art-P9.js` (137 pieces, ~200 KB): the arena, aquatic centre, tennis courts and an outdoor basketball court; arena, pool and tennis room pieces; props (winners' podium, medals, trophy cabinet, finish arch, hurdle, balls...); people in mask colours, four frames each: adults dribble, bball, shoot, smash, tserve, pingpong, sprint, jog, warmup, coach, referee, podium, injured, swim (seen from above); children dribble, bball, smash, sprint, swim. Import: the pictures were bigger than ChatGPT's notes, so the pieces were found by `tools/art/p9find.py`; `tools/art/p9prep.py` cleaned the poses (27 loose yellow motion marks removed, the podium with its "1" cut from the waving frames; the game draws `pub.winners_podium`) and wrote `tools/art/manifest-p9.json`. New importer option `keep` (`tools/art-import.py`): colours on people the game must not repaint (ball oranges, racket and bench browns). Renamed to avoid clashes: `pub.floor.courtwood`, `pub.bball_rack`, `pub.winners_podium`. Previews in `Idea/Art upgrade/previews/P9/`. Town: block `p` (`js/data/town.js`): the sports complex (arena 8x6, tennis 6x5, aquatic centre 8x5, basketball court 4x4 decor), built on an empty lot once the town has a club and keeps a free lot (`SportCareer` complex(), rules revision 15). Athletes work where their sport is played (`SportCareer.VENUE`: basketball, badminton, ping pong at the arena; swimming at the aquatic centre; tennis at the courts; else the Stadium & Gym). Rooms (`public-room.js`): `arena` (a basketball court with keys, hoops and centre circle), `badminton` (net, ping pong tables), `pool` (four lanes with ropes, starting blocks, lifeguard, lap clock), `tennis` (net, umpire chair); athletes at work play their own sport there (`Room.SPORT_POSE`), coaches stand by in the coach pose. Watch your match uses the sport's own room (`Room.SPORT_ROOM`) and poses: swimmers race in the pool, basketball in the arena, tennis on its court, ping pong at a table; a winner ends on the podium, waving. Checked in the preview: the complex on the map, the pool, basketball, badminton and tennis, no console errors. Building names in five languages. Tests: `sportArtTests`. **Next:** step 5 (ChatGPT's sport moments, when `LES-events-sport.zip` arrives), step 7 (balance).

**`Idea/` reorganised (Nov 30 2026, local only; the owner asked).** The ChatGPT prompt files were removed (to the Recycle Bin), with exact duplicates (`Idea/Art upgrade/Phase 8/`, a second `LES-events-current.zip`, a second `new-home.txt`). New layout: `Idea/Event redesign/` has `redesign/` (the 320 redesigned moments and their summary), `new-moments/` (every `new-*.txt`; `summary-new.txt`, `summary-home.txt`, `summary-business.txt`; ChatGPT's zips in `zips/`), `translations/` (moments-en/es/ja/ko), and `sport-moments/` (where `LES-events-sport.zip` goes). `Idea/Art upgrade/phases/` holds each phase's sheets and zip (`P8B-farms/LES-art-P8B.zip`, `P9-sport/LES-art-P9.zip`); `docs/` keeps BRIEF and TECH_REVIEW. The older design documents (PRD, FSD, blueprint, task cards, template, review) are in `Idea/Design docs/`. `Idea/Life simulation expansion/` and `Idea/Expansion 1/` are unchanged. Paths in older entries below are from before this. Import command now: `python -E -P tools/events-import.py "Idea/Event redesign/redesign" "Idea/Event redesign/new-moments" <events.json> "Idea/Event redesign/translations"`.

**Sports careers, step 4 of 7 (Nov 30 2026): Play a Life, `js/sim/player-sport.js`.** Once you have acted (`w.player.played`), the town no longer starts, stops or finds a coach for the played character's sport, nor signs them to the club or as a pro (`sport.js` / `sport-career.js` skip `w.player.id`; before that the town is exactly as without play, as the play tests require); they are a coach for others only after BECOME_COACH. Requests: TAKE_UP_SPORT { sport }; TRAIN { load } (light / normal / hard for a month; TRAIN_HARD and TRAIN_LIGHT for the moments); FIND_COACH { pid } (the coach decides: places, your level vs their quality, closeness; the payer must afford three months) and LEAVE_COACH; TRY_OUT (13-19: the academy; adults: the town club); ENTER_EVENT (an open tournament now: three knock-out rounds, or a race against five; small prizes for adults' top three, form, fame); SIGN_CONTRACT (a pro contract, or a 10% better one); RETIRE_SPORT; BECOME_COACH (25+, best 55+); TAKE_STUDENT { pid } (their family decides); COACH_CHILD { pid } (free; starts them in your sport); USE_SUPPLEMENT (skill +2, form +6; each month for six months a 6% test: a two-year ban); TAKE_BRIBE (money; 35% caught: three-year ban, a fine twice the bribe, a criminal record if crime is on, standing -5); REPORT_BRIBE (standing +2). REST also heals an injury faster. A child in the football, athletics or swimming club takes up football, sprinting or swimming. Sport card (`Player.sportCard`; on the Health page for adults, the Learn page for children): sport and level, rating / skill / form, training load buttons, tournament / try-out / contract, coach (or up to three to ask, with quality and fee), medals, personal best, fame, the next event, the last result with **Watch**, becoming a coach, coaching your children, stop competing. Watch your match (`Room.watch`, `public-room.js`): 16 seconds in the stadium (a racket duel on the futsal court until the Phase 9 arena art): team kits (red you, blue them), the ball, the scoreboard following the match's timeline (goals or baskets), a race with runners in lanes moving at their real times, captions (goal, full time, the result). Checked in the preview: football, badminton and a sprint, no console errors. Texts: 170 keys in five languages (card, actions, results, every refusal reason) and sentence patterns for the new history lines. Tests: `playSportTests`. **Next:** step 5 (ChatGPT's 55 sport moments; needs `Idea/Event redesign/sport-moments/LES-events-sport.zip`), step 6 (Phase 9 art: `LES-art-P9.zip`), step 7 (balance).

**Sports careers, step 3 of 7 (Nov 30 2026, rules revision 15, `js/sim/sport-comp.js`): competitions.** A world system 'sport' with a daily hook (on only with revision 15 and the setting on). Performance on the day: rating + half the form + luck (more for risk-takers) + nerve in finals (resilience). The town club's league (February-November, a match every 7th day, home and away): football goals (Poisson from both sides' strength) or basketball points, scorers from the squad (players from outside fill the team), a final table against nine simulated clubs (feed lines; 'won the league!' makes the paper; champions gain fame). Fans (`p.fan`): adults who follow the club (more if they or a child play its sport); a home win +1 happiness, a home loss -0.5. Calendar: school sports day (12 July, children 7-11, by age group), school games (20 September, teens per sport against a simulated district field), the town marathon (16 November, runners plus about 6% of residents for fun), the national championships (10 December, rated 65+, 31 simulated rivals, prize money and fame; team players rated 82+ are called up to the national team), the international games (every fourth year, 20 August, rated 84+ or the year's champions). Times for the 100 m sprint and swim and the marathon (`SportComp.time`, with a floor), personal bests (`p.sport.pb`), town records (`w.sport.records`; a new record is logged). Medals in `p.sport.medals` (counts and the last 12). Playing eases stress by 1 a month (not on a hard load). A 'sport' feed category (icon, newspaper section 'Sport'); every result line has sentence patterns in four languages, with sport, medal and event names in the glossaries. Checks: 12-year towns of 450 founders: the club mid-table on average, records like 10.5 s / 49 s / 2:16, no invariant errors. Tests: `sportCompTests`; `sportTests` allows a wider children's share (a small town of about 20 children swings). Left for later: watching a match as an outing (fans at the stadium), a smaller crime risk for children in sport. **Next:** step 4 (Play a Life: the Sport card, actions, watch your match).

**Sports careers, step 2 of 7 (Nov 30 2026, rules revision 15, `js/sim/sport-career.js`): careers and money.** Sport jobs outside the job market (`C.SPORT_JOBS`: Professional Athlete, Sports Coach, Physiotherapist; pay from each country's police wage x1.15 / 1.05 / 1.25, more for better athletes); they are not laid off by the business cycle nor promoted by level (`job.sport`, labour.js). Scouts each September: the best teens for their age (13-19, rated 8+ above a typical good rating) win an academy place (free coaching of quality 0.7 until 20 or a contract); places per 100 people x the funding law. Town club: a town of 450+ has a club in the country's team sport (football; basketball in the USA and China) with a squad of one per 100 people (at most 16) from residents rated 55+, a coach (the best ex-player with best skill 65+) and a physio (club injuries heal a third faster). Contracts of one or two years, renewed while good enough and young enough, else 'contract ended'. Individual pros: a racket, swimming or running athlete rated 77+ (16-36) may turn pro; a team player rated 80+ may sign for a big-city club (a commuter job at 2.5x). Fame (0-100) grows with a pro's rating and fades; at 30+ sponsors pay monthly (with charisma), from outside. Law 'Sports funding' (rev 15, all four packs: none / basic / strong; Malaysia and UK basic, USA none, China strong): the treasury pays 25% / 50% of children's coaching fees (spending line 'youth sport') and funds 0.5x / 1x / 1.5x academy places; votes weigh families with children in sport against the cost. Balance (6 towns x 15 years, sport on against off): unemployment 13.3% vs 13.0%, pros about 1% of workers; four countries with 450 founders: clubs in football (MY, UK) and basketball (US), no invariant errors. Left for later: a resident-owned 'sports academy' business, university sports scholarships, a coaching certificate, referees. Tests: `sportCareerTests`. Tests made sturdier against changed histories: `playBabyTests` tries a few towns for a newborn with carers; the job-loss moment test keeps the town's openings empty and other moments waiting while it waits (one moment a month is picked at random among the important ones); the trip test compares with the price when paid. **Next:** step 3 (competitions: matches and races, records, news, fans).

**Sports careers, step 1 of 7 (Nov 30 2026; plan approved the same day, rules revision 15, `js/sim/sport.js`): the sports engine.** Eight sports (`Sport.SPORTS`: football, basketball, badminton, tennis, ping pong, swimming, sprinting, marathon), each with its attributes, the personality that helps, peak ages and popularity per country (`Sport.POP`: badminton and football in Malaysia, football in the UK, basketball in the USA, ping pong in China). A player has `p.sport` { id, skill 0-100 (their own, separate from attributes), best, load, form, coach, inj, ... }. Rating: 45% body fit + 45% skill + 10% game sense, +-5 personality. Monthly (`Sport.month`, after the businesses' months): people start (children by the country's favourites and their body) and stop (age, work, injuries); training gains skill (faster for children, talent, discipline, a coach 1.3-2x, a hard load; harder near the top; fades without training and after 40); injuries 1-6 weeks (hard load, risk-takers, age; fewer with a coach). Coaches: townspeople with a best skill of 55+, quality from that skill, charisma, intelligence, patience; up to 8 students paying a monthly fee (a parent pays for a child) through the books. A starting town is seeded at its first month. Setting `sport` ('on' / 'off', Society & religion, from revision 15); the Today's rules preset is revision 15. 15-year towns: 30-38% of children and 10-16% of adults play, the country's favourites lead, no invariant errors, no extra running time. Also fixed: a coach who changes sport lets their students go. Test seed changed: `playBabyTests` uses 'pl5-t3' (in 'pl5-t' the new history sends the baby to the welfare home, with no carer). Tests: `sportTests`. Prompts for ChatGPT written: `Idea/Event redesign/sport-moments/PROMPT for ChatGPT.txt` (55 moments SP-001..055) and `Idea/Art upgrade/docs/CHATGPT_PHASE9_PROMPT.md` (8 sheets, LES-art-P9.zip). **Next:** step 2 (careers and money), 3 (competitions), 4 (Play a Life), 5 (moments), 6 (art), 7 (balance).

**Businesses that hire people, step 3 of 3 (Nov 30 2026): ChatGPT's 15 business moments, the report, balance. The feature is complete.** BZ-001..015 (`Idea/Event redesign/business-moments/LES-events-business.zip`, copied as `new-business.txt` into the new-moments folder; `tools/events-import.py` knows the five situations and the targets) in five languages. Situations in `js/sim/player-staff.js`: bizHiring (your business has an open post and a relative out of work qualifies; {relative} with `pid` and `job`), bizStaff (someone works for you; {worker} = the longest-serving), bizLosing (your business lost money last month and has staff; {worker} = the newest), bizBoss / bizFamilyBoss (you work for a resident's business, a stranger's or a relative's; {boss}). Targets: `bizOfferRel` (OFFER_JOB to the named relative for the named post), `bizWorker` (RAISE_STAFF / LET_GO); ASK_RAISE, QUIT_JOB, INJECT, VISIT use the usual ones. Report: a 'Town businesses as employers' section (share of workers, hired, family, laid off, the five biggest employers; empty under older rules, so the stored report check-values are unchanged). Balance: in 12-year played towns about 10 of 170 adults run a business, so these situations are rare for most lives; a played restaurant owner saw 1-4 business moments in 4 years (3 seeds), no invariant errors. Tests: `playStaffTests` (moments, situations, a moment's raise choice becomes a real raise, boss moments, texts), `bizStaffTests` (report section).

**Businesses that hire people, step 2 of 3 (Nov 29 2026): Play a Life.** `js/sim/player-staff.js`: OFFER_JOB { pid, job } (a friend or relative who qualifies; they weigh your pay against theirs and how close you are), RAISE_STAFF { pid } (+8%, closer, less stressed), LET_GO { pid } (closeness -15; a relative costs 2 standing). ASK_RAISE for someone working at a resident business is the owner's decision (`Player.bossOf`: their responsibility, the business's profit, closeness, how well you suit the job; +8% or closeness -2). Work page: the boss line, and for owners the Staff list (`Player.staffCard`: name, job, pay, fit, family) with Raise / Let go and offers for open posts (`staffCandidates`); planner entries. The town still hires for your business when you do nothing. Texts in five languages. Tests: `playStaffTests`.

**Businesses that hire people, step 1 of 3 (Nov 29 2026; plan approved the same day, rules revision 14, `js/sim/bizstaff.js`).** Resident businesses have staff posts by kind and size (`BizStaff.STAFF`, floor of posts x size; a stall below its starting size none, at most 12): helper, cook and waiters, shop assistants, mechanics, sales and an accountant, developers and an analyst, sales and a manager. Monthly (`BizStaff.month`, after the businesses' months): openings (vacancies with `biz`) only while the profit before wages covers every wage, the new one too; the owner may first give the job to an unemployed relative who qualifies (likelier with low responsibility); a relative applying gets a small edge (`familyBonus` in `Labour.award`). Staff are paid from the business's cash (`Labour.payJob`); running costs drop by the real payroll (not below 20%). Staff quality and numbers move sales (`revenueF`: -10% with no staff .. +3% suited staff). Three losing months: the newest goes and no hiring for 180 days. Closing lays staff off; a sale keeps them (paid as an outside employer). Job balance: each hire into a resident business stands in for one market opening (`bizStaff.credit`, skipped in `Labour.dailyMarket`). 12 towns x 20 years against revision 13: unemployment 18% vs 23% (both ways town by town, within noise), pay, business failures and population about the same; staff 1-20% of workers. There are no businesses at the start of a town, so no starting staff. Records in five languages. Tests: `bizStaffTests`. Also fixed (an older bug the new history exposed): an inheritance for a child who had moved to a sister town and then moved on again was paid to their old record there and stuck; `Family.whereNow` follows the moves to where they live now (`townOf` pays through that town). **Next:** step 2 (Play a Life: Staff list, hire / let go / raise, a real boss), step 3 (ChatGPT moments, report, balance).

**Home moments imported (Nov 29 2026).** ChatGPT's 25 home moments (`Idea/Event redesign/home-moments/LES-events-home.zip`; `new-home.txt` copied into `new-events/from ChatGPT/`, where the importer reads it): HM-001..020 for adults, HM-021..025 for seniors, over the 13 home situations, 9 callbacks, 29 choices with requests (buy, buy smaller, sell, pay extra, ask parents, buy or sell a let home, move). Rerun: `python -E -P tools/events-import.py "Idea/Event redesign/from ChatGPT" "Idea/Event redesign/new-events/from ChatGPT" <events.json> "Idea/Event redesign/translations/from ChatGPT"`, where events.json is the original 320 only (Player.EVENTS without NEW_MOMENTS, CALLBACKS and FR/CP/HM). The import only added texts (200 keys per language) and the HM entries in `player-moments-data.js`. Tests in `playHomeTests`.

**Art upgrade Phase 8B (Nov 29 2026): farms and cheering fans.** ChatGPT's `LES-art-P8B.zip` (`Idea/Art upgrade/phases/P8B-farms/`, exact boxes in its notes) -> `tools/art/manifest-p8b.json` -> `assets/art/art-P8B.js`: the farm field per country (`town.padi.my/uk/us/cn`: padi with a stilt hut, wheat with hedgerows, corn with a barn, terraced paddies), drawn on the 12x5 padi plots as land (no window lights); `person.adult.cheer.0/1` (standing, mask colours): at the stadium and the futsal court half the adults in the stands stand and cheer. Every land plot now has a picture (only a built lot keeps the code look).

**Art upgrade Phase 8, part 2 (Nov 29 2026): the stadium and the futsal court inside.** `tools/art/manifest-p8r.json` -> `assets/art/art-P8R.js` (own colours; floor pieces cut inside their outline so they tile): stadium floors (pitch, track, stands), centre circles, goals, seats, team bench, scoreboards, floodlight, cones, drinks cooler, the futsal court, spectator benches, shoe rack, water cooler, ball basket; poses `person.adult.kick/keeper` and `person.child.kick/fan` (two frames each). The adult spectators in ChatGPT's sheet sit in red seats, which are the skin mask colour, so adults in the stands use the seated watching pose. Rooms (`public-room.js`): plans `stadium` (the Stadium & Gym: 2 of 3 buildings) and `futsal`; `look.floorAt(r, c)` gives several floors in one room and `it.rot` turns the goals (room.js `staticLayer`); `SPORT[...].build` adds the centre circle, the goals and ten players' places (two keepers; the far half mirrored, `flip`). Visitors who came to train or play take the pitch, the others watch; children cheer from the stands. Tests in `publicRoomTests`. Not used yet: the commentary box, trophy, corner pieces, the railway crossing and platform; the farms sheet is still missing.

**Test runner fix (Nov 29 2026): the full suite no longer stalls.** Since the suite grew past ~10 minutes, `runAll` sometimes stopped with "the page is idle": the headless browser froze the hidden page, and the next `setTimeout(0)` the tests yield on never fired (every group passed on its own; a replay of the same order with a pending heartbeat timer finished). `tools/edge.py` now marks the page active and focused (`Page.setWebLifecycleState`, `Emulation.setFocusEmulationEnabled`) and keeps a heartbeat interval pending while the expression runs. Also: the report's empty Homes section no longer adds a line (older reports' check-values unchanged); the played-life noise test compares savings without homes and ownership separately, and takes noise from all six towns. Full suite 692/692 in under 10 minutes.

**Art upgrade Phase 8, part 1 (Nov 28 2026): the open land.** ChatGPT's pictures (`Idea/Art upgrade/phases/P8-land/`, renamed from the download; 13 of 14 sheets: `p8-farms.png` is missing, the download had the buildings sheet twice) imported with `tools/art/manifest-p8.json` into `assets/art/art-P8.js`: lakes (tropical / temperate), hills and town parks per country, forests (tropical / temperate), the plaza and garden strips (3 wide), the town padang (4x11) and the school field (12x4), golf, the futsal court from outside, four empty lots (for sale, wild forest, oil palm only in Malaysia, scrub), the builder's yard by stage, the railway track (the crossing and platform pieces are imported, not used yet), and the private school, HQ tower and small bank that did not fit before. `Art.frontIds` picks them (by plot size, block, stage and country) and `frontId` now takes the first picture that both exists and fits. Land has no lit windows, no snow roof and no building shadow. Also fixed: three regular expressions held an invisible backspace instead of `` (the new land check, `save.js`'s old 'malaysia' path renaming, the test page's `?autorun`). **Next:** part 2, the stadium and futsal rooms (they need floors of several kinds in one room) with the sports poses; the farms sheet when ChatGPT sends it.

**Home buying, step 5 of 5 (Nov 28 2026): report and balance.** The town report has a Homes section (`housingSection` in report.js, only when `w.hous` exists, so the stored report check-values are unchanged): share of households owning, owners with a loan, landlords / let homes / tenants, bought / sold, deposits helped, repossessions; each level's price and its price in years of a typical household's income (head plus partner); today's new-loan rate; a chart of the terrace-level price over ten years. Family help now counts both partners' parents, and China's is likelier (`RULES.cn.helpMul` 1.6). Balance (25-30 years, several seeds): ownership Malaysia 60-76%, UK 53-63%, US 56-63%, China 49-59%; births with home buying on and off within chance in China (80 vs 87 over three towns) and elsewhere; population, migration and happiness unchanged. **Known limit:** China's real ~90% comes from history; here the lowest level (Room in an urban village) has about half as many units as households living at it, which caps ownership. Raising it would mean more units at that level (owner's call). **Waiting:** ChatGPT's 25 home moments (`LES-events-home.zip`) for `tools/events-import.py`.

**Home buying, step 4 of 5 (Nov 27 2026): Play a Life.** `js/sim/player-home.js`: requests BUY_HOME { tier }, BUY_SMALLER, SELL_HOME, PAY_EXTRA { share of savings above three months' costs; the repayment is worked out again }, ASK_DEPOSIT (a parent with spare savings decides on the player's own dice: responsibility, closeness, how much they have), BUY_LET { tier }, SELL_LET { i }; the bank's reasons are shown as refusal texts (`cmd.<KIND>.<why>`). The character never sells or lets on their own (`NEVER` in player-flow); the town still runs the character's home by its rules when you do nothing. The Home card (`Player.homeCard`, `homeHtml` on the Money page) and planner entries: what you own (value, loan, rate, repayment, years, missed months) or rent (the bank's quote, buy / buy smaller / ask parents), let homes and tenants, the town's five-year price trend (`Housing.trend` from a monthly terrace-price history). The lowest level has its own name when owned (`Housing.name`: Kampung house / Small flat / Mobile home / Village house). Thirteen moment situations with their names (homeRenting... homeOwnerSenior); `Housing.reviewRate` records `mort.upDay`, inheriting sets `own.keptDay/keptFrom`. **Moments:** the ChatGPT prompt is `Idea/Event redesign/home-moments/PROMPT for ChatGPT.txt` (25 moments HM-001..025, `LES-events-home.zip`); `tools/events-import.py` already reads `new-home.txt` from the new-moments folder (situations, names, request targets). Texts in five languages. Tests: `playHomeTests`.

**Home buying, step 3 of 5 (Nov 27 2026): landlords.** An owner aged 30-70 with savings to spare (a monthly chance; more for risk-takers, patient people and the INV strategy) may buy a unit to let at level 1-2 (`Housing.letQuote/buyLet`, at most 3): a deposit of at least 25% (China 30%), the rate +0.5 point, at most 25 years, the normal buying tax (no first-home relief; the UK adds 5% of the price), affordable with 70% of the rent counted as income. `p.lets` [{ tier, home, paid, day, debt, rate, monthly, end, tenant }] count as owned units and in net worth (`Housing.wealth`, also kept out of the luxury spending). Each month (`landlordsMonth`): a renting head at that level living in the building becomes the tenant (`p.lord`), or now and then one moves in from elsewhere; the landlord pays the let's loan, upkeep and property tax, or sells it if they cannot. A tenant's rent goes to the landlord (`Housing.payRent` from `Finance.payBill`; counted as the landlord's income, `earned.invest`); a broken link (moved, bought, died) falls back to the market. Let homes are sold when the landlord dies (into the estate) or leaves town; the tenant stays. Invariants check both sides of each tenancy. 30-year runs: 6-28 landlords with 10-34 let homes, about half to three quarters let. Tests in `housingTests`; records in five languages.

**Home buying, step 2 of 5 (Nov 27 2026): taxes, the First-home help law, loan rates.** `Housing.TAX`: a buying tax by the country's bands (Malaysia stamp duty 1/2/3/4%, UK SDLT 0/2/5/10/12%, US transfer tax 0.5%, China deed tax 3%), lower for a first home (`p.everOwned` unset) under the law; a yearly property tax charged monthly with the bill (US 1%, Malaysia 0.15%; the UK's council tax already applies); a tax on selling soon (Malaysia's RPGT 30/20/15% of the gain within 3/4/5 years; China 5% of the price within 2 years; not on estates or repossessions). All through `Fiscal.collect` (tags: stamp duty / transfer tax / deed tax, property tax, property gains tax), so the treasury gets them. New law `firstHome` (none / relief / grant; Malaysia, UK, China default relief, the US none) in each pack with `rev: 13`: `Gov.lawsFor(w)` gives a world its own law list, so older worlds' polls, platforms, hashes and stored fingerprints are unchanged (government.js loops, gov-ui, report, the life UI and PROPOSE_LAW use it). The grant (5% of the price, capped RM25k / £25k / $25k / ¥100k) is paid by the treasury (`first-home grants`). Voters value it through `Housing.helpValue` (young renters who never owned gain; others pay a little), the treasurer through `helpCost`; the community director counts it as care. Loan rates: `RULES.fixYears` (Malaysia and China variable, reset each year; UK fixed 5 years; US fixed): `Housing.reviewRate` works the repayment out again for the rest of the term. Asking a price never creates housing state. Records in all five languages. Tests added to `housingTests`.

**Home buying, step 1 of 5 (Nov 27 2026; plan approved the same day, rules revision 13, `js/sim/housing.js`):** households can own their home. Each home building has units (one per two residents of room); a unit is owned by a resident or by the market (rented, as before). A home costs a number of years of its base rent (`Housing.RULES`: Malaysia ~19, UK 12-19, US 9-15, China 26-30) times a price index per level that follows how full the level is, the economy's phase and interest rates. The bank lends price minus deposit (Malaysia/UK/US 10%, China 20%) at the deposit rate plus a margin, fixed, for at most the term (35/30/30/30 years) and paid off by the end age (70/75/85/70), to heads with a steady job (a year), the deposit plus a month's costs in reachable savings (cash, investments, EPF flexible) and repayments within 35% (China 50%) of household income. Owners pay the loan and upkeep (0.4% a year) instead of rent (`Finance.payBill/monthlyCost`), keep their level (`reviewTiers`), count value minus loan in net worth (`P.netWorth`; not in the luxury spending). Heads aged 23-60 buy with a monthly chance (responsibility, patience, partner, children); parents with spare savings may give the rest of a deposit; owners trade up now and then. Any move away from an owned home sells it (`Finance.setHome/moveHome`), and so do leaving town, moving in with a partner who is head (an owner stays head in `formCouple`), prison alone (`Crime.heldHome`: someone at home takes the home and loan). Three months behind: the bank takes it and sells at 80%, no new loan for three years; two months behind with equity: they sell first. A death: a partner living there keeps home and loan, else it is sold into the estate. Starting towns: owners at about the national target (75/65/65/90%), more of the older, part-way through their loans. 30-year runs: ownership Malaysia 60-71%, UK 46-63%, US 56-63%, China ~50% (below the real 90%, which comes from history); population, migration and happiness as with it off; China had fewer births in two seeds (loans cost more than rent there): **to tune in step 5**. Setting `homeBuy` (Advanced, Economy); older revisions never set `p.own`, so stored fingerprints are unchanged. Records in all five languages (sentence patterns placed first). Tests: `housingTests`. **Next (each needs the owner's go-ahead):** step 2 taxes and the First-home help law; 3 landlords; 4 Play a Life (Home card, actions, ~20 ChatGPT moments); 5 report, translations, balance.

**Audit and three Play a Life fixes (Nov 27 2026):** a stress test (20 played lives: four countries, every stage, six years each, random requests and answers, mature content on, a save and reload in each) found no crashes, invariant errors, broken numbers or raw text, and every reload carried on identically. Reading the code found three small bugs, now fixed: (1) every public-school child counted as the same school, so children's friends never drifted and "classmates" were always the same few; now `Player.schoolOf` gives the building the pupil actually goes to (World.childDay's rule; none under 7 or for adults). (2) A friend who became your partner kept the friendship's closeness (as low as 20), raising the breakup chance up to 2.5x; now `Player.coupleStart` (daily, and before a moment touches the partner) starts a new couple at 60 at least, a couple from an older save is left as it was. (3) 16-19-year-olds can now be friends across the adult line (within 2.5 years). Player-only: the town's history and the fingerprints are unchanged. Tests in `friendTests` and `coupleTests`.

**Life moments redesign (Nov 24 2026):** ChatGPT rewrote all 320 moments and added 40 callbacks (`Idea/Event redesign/`, local). `tools/events-import.py` checks the redesign against the game's own event list (choices, requests, names, Chinese placeholders, memories) and writes `js/sim/player-moments-data.js` (effects per choice, callbacks) and `js/i18n/en-moments.js` / `zh-Hans-moments.js` (titles, situations, labels and the new `.res` result texts; the Chinese file loads after zh-Hans-sentences.js). `js/sim/player-moments.js` applies each choice's effects on top of its unchanged request: mood (shown after limits), ability growth under 18 (same step and cap as clubs), trait points (`w.player.traits`, levels at 2/5/10), closeness with the named person (`bonds`, from 30), standing in town (`rep`, from 50), memories (`memories`; a callback = an existing moment's situation + the memory, 20%, once), time (1 energy an hour) and the one cost. Traits, closeness and standing are shown (profile line, journal, pop-up) but change nobody's odds yet (planned parts 4-6). They reset for a successor (LIFE_KEYS). **New moments (Nov 24 2026):** 70 more from ChatGPT (`Idea/Event redesign/new-events/`): 10 baby (BA-151..), 10 child, 10 teen, 20 adult (AD-251..), 10 senior and 10 affair moments (AF-001.., mature stories only), in all five languages; each borrows an existing moment's situation and names (or an affair situation), once in a life, 15 of them callbacks. New blocks: another person's mood (`their`) and the partner's suspicion (`susp`). Affairs now have a suspicion meter (`w.player.affair.susp`: +8 a month, found-out chance susp/400 a month, found at 100; shown on the profile), situations affairOn/Long/Suspect/Found/Over, the CONFESS request and one outcome step `Player.affairComesOut` (closeness with the partner and confessing make staying likelier). `tools/events-import.py <redesign> <new moments> <events.json>` now writes all five `js/i18n/<lang>-moments.js` (ja/ko/es: only the new moments and the effect words until the redesign's translations arrive). `momentTests` (11 checks). **Plan part 1 (Nov 24 2026): birth rate as a number.** Advanced > Birth rate > "A number (children per woman)" shows `tfr` (0.3-6; setting meta `showIf`, also used by the report so the report fingerprints stay). `LES.fertMultOf` scales the national multiplier by asked / the pack's official TFR; above that TFR `LES.fertShiftOf` (1.7 x ln(asked/official), added in `Family.desire`; 0 for every other setting) makes couples want more children, so the measured TFR follows the number (asked 1.0 -> ~1.2, 3.2 -> ~3.6 against ~1.8 today). Warnings below 1.3 and above 3, a blocker outside 0.3-6, all five languages. Also (Nov 24): a child created on their own (age < 18, no cast parent) now joins a town family at that age instead of arriving at 18 (`Cast.addGroup`). Waiting for the ja/ko/es moment translations before pushing (owner's choice). **Plan part 2 (Nov 24 2026): cleaner day planner** (`js/ui/life-planner.js`, owner approved the mock-up): one column; a header line (hours used, cost, cash after, clear, fold), the 8-hour bar with the free hours shown, area buttons and search on one row, the possible requests as a card grid with a ＋ button, and the ones not possible tomorrow folded into "Not possible now (N)" with their reasons. The profile, bars and decisions are no longer repeated in the drawer (on phones, where the side panel steps aside, the decisions show in it); the side panel drops its Tomorrow card while the planner is open (the area tiles stay: they open the detail pages). New keys `plan.notNow`, `plan.freeHours` (5 languages). **Plan part 3 (Nov 24 2026): traits and standing matter a little** (`Pl.TRAIT_FX`, `Pl.traitOdds`, `Pl.traitLearn` in player-moments.js): per trait level (1-3) the chance of 10 requests answered by others moves by 2-4% (each trait has an upside and a downside: e.g. brave helps raises, dates and proposals but not counselling; studious makes studying hard teach 15% more a level but dates and new friends a little harder; careful lowers monthly stress, ambitious raises it). Standing (rep) adds up to +-4% to dates, moving in, friends, raises and proposals, and up to +-0.3 on the played candidate's election appeal (government.js; only `w.player.id`). Only the played character changes; the profile's trait tooltip says what each does (`traitfx.*`, 5 languages). **Plan part 4 (Nov 24 2026): friends for every age** (`js/sim/player-friends.js`): up to 12 friends (`w.player.friends`, closeness in `bonds`: 40 met in person, 20 online); friends you see anyway (same home, workplace or school) stay close, others drift 2 a month after a month apart and end below 10; close friends (70+) take up to 2 stress a month. Requests (the other person decides): MAKE_FRIEND for adults too (within 12 years), MEET_ONLINE, HANG_OUT (2% of pay for adults), HELP_FRIEND, ASK_HELP job (apply where the friend works; `Player.referralFor` +0.06 in `Labour.award`, only the played character) or money (a real loan paid back over 6 months), INTRODUCE (+10% on a date with that person), GIFT to friends. Three friend moments FR-001..003 (invitation, friend in trouble, good news). People page (Friends tile for every age): closeness bars, actions, people you could meet at work/school/nearby, meeting online. `friendTests` (7 checks); texts in 5 languages (appended to each base language file). **Plan part 5 (Nov 24 2026): closeness with your partner** (`js/sim/player-couple.js`): partner closeness in `bonds` (a couple starts at 60); monthly +1 sharing a life, -2 when both are very stressed, -2 after two months without couple time, +1 married; date nights (+6, DATE_NIGHT, 5% of pay, the partner decides), counselling (+6) and gifts (+3) bring you closer; journal lines when it goes cold (<30) or warm (80+). The engine's monthly breakup chance for the played couple only is multiplied by `Player.coupleMul` = 2^((60 - closeness)/30) (family.js); a found-out affair is forgiven more by a close partner. Four couple moments CP-001..004 (more time together, anniversary, argument, bigger home). Love page: closeness bar, Date night, Confess (mature). `coupleTests` (3 checks), 5 languages. **Plan part 6 (Nov 25 2026, owner chose every president): the council votes on law changes** (rules revision 12, `Gov.COUNCIL_REV`; the new default and "Today's rules"; older worlds and saves change laws without a vote, so every stored fingerprint is unchanged). `Gov.propose` (government.js) sends the president's changes (platform, emergency, budget surplus, a played president's proposal) to the treasurer, police chief and community director; at least as many yes as no passes it (an empty council lets it through). `Gov.councilLean`: the official's politics against the change (law econ/soc axes x their leanings), their job (treasurer -3 x cost share and debt; police chief policing laws; community director aid and services), loyalty 0.47 (+0.4 a relative), caution (responsibility), the president's approval, urgency (emergency), a played president's meeting (+0.6 for 60 days), and chance (N(0, 0.45), its own dice per vote so a vote that passes changes nothing else). Measured over 6 towns x 40 years: 80% of changes pass. A rejected platform law is tried once more after 180 days; votes are kept in `w.gov.votes`; the news shows the tally and who voted against (sentence patterns in 4 languages). Austerity and scenario rules are not voted on. Played president (`js/sim/player-politics.js`): PROPOSE_LAW (the journal lists each official's vote and reason) and MEET_OFFICIAL; the Community page lists the council and every law with each official's likely vote. `councilVoteTests` (4 checks). Also: a room-layout fix found by this work: without a couple the double bed sleeps one, so an extra mattress is laid out (room.js, `R.family().couple`); the pay-spread check now averages four towns (one town swings +-0.03). **Nov 25 2026:** ChatGPT's Japanese, Korean and Spanish texts for the redesigned moments are in (`tools/events-import.py ... "Idea/Event redesign/translations/from ChatGPT"`); full suite 651/651. **Fixed (Nov 25 2026):** under-18s now recover 40 energy a night (`World.endOfDay`; before, only adults did, so a played child or teen stayed tired until 18) and REST works from age 3. Residents' children never spend energy, so their histories and every fingerprint are unchanged.

**To do (keep this list current; the same list is in `docs/ROADMAP.md`):**

**Review follow-up (Nov 2026): 6 tasks from a UI/art/bug review, done one at a time.** Tasks 1 (pop-ups and
small screens), 2 (side panel), 3 (Report and Compare), 4 (people art), 5 (buildings and winter) and 6 (crime rev 8) are done (ticked below). The review follow-up is complete. Rules for each: UI and art tasks
must not change simulation results (no `js/sim/` edits, never use the world RNG in render code; use hashes of
ids/positions for variety); keep the full suite passing (`python tools/edge.py tests.html "await
LES_TESTS.runAll(), document.getElementById('out').textContent" 1800`, 343/343 at 1a84ec6); keep a 2,500-founder
town no slower to draw (`docs/PERFORMANCE.md`); tick the item here when done.
- [x] **Task 3: Report and Compare** (Nov 2026, UI only; `js/ui/compare.js`, `js/ui/report.js`, `css/style.css`).
  - The comparison world runs in slices; every slice puts back the live world's country pack before it yields
    (`CMP.run`, `guarded`), so the map, money and tiles never show the other country between slices.
  - Options (`CMP.targets`): Malaysia under today's rules -> Classic rules; another country under today's rules ->
    "Classic rules in <country>" ('basic': same pack, Classic settings, extra systems off; the default) or
    "Classic rules in Malaysia" ('classic'); a scenario, Classic or custom world -> today's rules. Buttons in the
    Compare window switch between them; each option has a one-line description (`CMP.describe`). 10-year runs of
    'basic' in the UK, US and China keep invariants clean.
  - The report opens in-app (`R.open`): full-screen overlay `#report-overlay` with the report in an iframe
    (`srcdoc` = `R.html(w, prev, true)`: `html.app` dark look, no buttons of its own), bar with Download, Print and
    Close; Esc closes it (also from inside the frame) and other shortcuts wait meanwhile; the report music stops on
    close unless the world has ended. `R.download` saves the stand-alone file (light/dark with the system) and
    frees its link; the file's own Download button and the CSV export free theirs too. Report styling: pixel-font
    headings, app colours. REPORT check-values re-recorded for the styling (before: ab1b27f1, f1c1593e, b2dad035).
  - Tests: `compareTests` (options, UK/US/China runs in both modes with the live pack checked between slices, the
    in-app copy, overlay open and Esc). Full suite 352/352.
- **Owner-approved plan for tasks 4-6 (Nov 2026, as recommended):** order 4, then 5, then 6 is fine but 6 may
  come first. Task 4: work clothes while working on a site (hi-vis vest for day labourers); each worker a fixed
  patch of the plot; at most ~15 drawn per place with a "+N" badge that selects the building; 3 body builds by id
  hash; sticks at 75+; children near a parent; sitting/queuing poses; bigger dots and cosmetic traffic zoomed out.
  Task 5: 4 empty-shop looks (rent banner on ~1 in 3); 2-3 shophouse/office variants and signs by business type;
  the construction yard cycles foundation -> frame -> nearly finished every 2 months by date (render only; there
  is no build progress in the sim; new estates as building sites was *not* chosen); frost through UK/US/China
  winters and 1-2 (UK), more (US), rare (China) seeded snow spells with flakes, repainting only when a spell
  starts or ends. Task 6: rebase `c543efa`, drop the `CR.probe` debug hook, retune to +-30% of target, **tune
  Malaysia under rev 8 too** (254 vs 170), rev 8 default for new worlds. Delete the empty/finished worktrees in
  `.claude/worktrees/` once their work is merged.
- [x] **Task 4: People and crowd art** (Nov 2026, drawing only; `js/render/renderer.js`, `sprites.js`, `ambience.js`,
      `js/main.js`). No simulation code or results changed; variety comes from hashes of ids, never the world RNG.
  - Uniforms: `Renderer.activityAt(it, tm)` treats someone moving about their site (`it.area`, set by `wander`) as
    at their place, so `outfitOf` gives construction workers and electricians their hard hats while they work.
    Day labourers (GIG labour) wear the new `hivis` outfit (vest, reflective band, hard hat).
  - Crowds: on building sites (and site jobs elsewhere, `SITE_JOBS`) each worker has a fixed 12x10 px patch of the
    plot. `Renderer.arrange` (on-screen people only, sprite zoom only): at most `LES.CROWD_CAP` = 15 per place (the
    selected person always shown; the same ones every frame, by hash), the rest in a teal "+N" badge; clicking it
    (`pickBadge`, main.js) selects the building (Place tab lists "Here right now").
  - Variety: builds 0 slim / 1 average / 2 broad (`Sprites.person(..., build, pose)`, by id hash); a walking stick
    at 75+; children at the same place as a parent stand next to them.
  - Poses: diners at a mamak/hawker take the seats beside its tables (`seatsOf`), others count as inside; a third
    of park visitors sit on benches; some clinic/mall/cinema/bowling visitors and job seekers queue at the door
    in one line of up to 8 (the rest inside). No activity bubbles for seated or queuing people.
  - Zoomed out: 4 px dots (were 3), light cosmetic traffic on existing road pieces (up to 140 cars, one per 8
    people on the move; routes worked out once per town); queues are not shown as dots.
  - Speed (2,500 founders, steady frames, alternating old/new): z 0.9 1.15 -> 1.22 ms, z 2.5 1.30 -> 1.24 ms,
    z 4 1.17 -> 1.23 ms, within run-to-run noise. Needed: one fixed object shape for people on the list (the
    spread `{ p, ...pos }` with many shapes cost ~20%) and a cached look key in `Sprites.person`.
  - Tests: `peopleArtTests` (12; tests.html now loads renderer.js). Full suite 364/364.
- [x] **Task 5: Buildings, site stages and winter** (Nov 2026, drawing only; `js/render/art.js`, `tiles.js`,
      `renderer.js`, `ambience.js`; `art.weather.snow` in the UK, US and China packs).
  - Empty shops (`LES.vacantLook(id)`, drawn per frame in `drawShops`): rent banner on ~1 in 3; others shutters down
    (padlock), shutters with posters and graffiti, or a clean empty front. Occupied shops: an awning in the
    business type's colour (Malaysian five-foot way, US storefront, UK cafés/restaurants). `drawShops` now skips
    shops off screen and the details below zoom 0.8.
  - Variants by `Art.variant(b, 3)` (id hash): Malaysian shophouse (terracotta gable / Straits parapet with louvred
    shutters / zinc roof with balcony rail), UK shop (sash / oriel window / stucco), US (stepped front / dentil
    cornice / name panel with arched windows), China (tank and solar / tiled roof / potted plants), office tower
    (blue-grey / glass curtain wall / stone-clad with a spire). The tech hub is unchanged.
  - Builder's yard (`construction`): `Art.siteStage(b)` foundations -> frame -> nearly finished, every 60 days by
    date (offset per yard). The renderer calls `Art.setDay(day)`; when the day moves, `MapTiles.refresh()` repaints
    only buildings whose signature changed (the yard's stage is in `sig`); `prepare()` only runs when something did.
  - Winter: `Ambience.snowSpells(winter)` seeds 1-2 (UK), 3-5 (US), 0-1 (China) spells per Dec-Feb from
    `art.weather.snow.spells/days/lying`; flakes fall on spell days (weather 'snow' now follows the spells), snow
    lies until `lying` days after. `Art.setSnow` + season changes trigger the one full repaint. Lying snow: white
    roofs (`snowRoof` in `roof()`), snow on bare branches and conifers, and `Art.winterGround` (after buildings,
    before trees) turns grass-like greens white; through the rest of the winter it gives a light frost. Malaysia
    never changes. Cost: a 512 px tile paints in ~5.5 ms in winter vs ~3.5 ms (once per tile, no per-frame cost).
  - Bug fixed on the way: ground textures (grass, paving, asphalt) were made lazily with the tile's drawing area
    still set, so `rect()` skipped most of the pattern and roads/paving/grass showed as the plain background green
    in many places. `memo()` now makes patterns with the drawing area switched off (a test checks for holes).
  - Frame time (2,500 founders, alternating old/new): z 0.9 1.22 -> 1.12 ms, z 2.5 1.35 -> 1.23 ms.
  - Tests: `buildingArtTests` (8). Full suite 372/372.
- [x] **Task 6: Crime outside Malaysia (rules revision 8, the new default; Nov 2026).**
  - Cause: `CR.CASES_PER_OFFICER` was calibrated on Malaysia (170 index crimes per 100k, 4 officers per 1,000).
    The UK has 12x the crime and 2.4 officers per 1,000, so police capacity fell to ~0.1, the felt chance of being
    caught collapsed and crime spiralled; the packs' `crimeTuning.opportunity` (UK x5, US x1.75) added to it.
  - Rule (`js/sim/crime.js`, `CR.REV = 8`, `CR.rev8(w)`): `CR.casesPerOfficer(w)` scales case capacity by
    `(pack.crime.index / 170) * (4 / pack.gov.policePer1000)` (Malaysia x1, UK x19.6, US x6.0, China x1.5); the
    notional force without a government uses the pack's police per 1,000; every tuning use goes through
    `CR.tuning(w)`, which under rev 8 is `{...crimeTuning, ...pack.crimeTuningRev8}`. Pack values (opportunity
    only): MY 0.8, UK 1.5, US 0.6, CN 0.18. Revisions 1-7 and older saves are unchanged (tested).
  - Measured (national preset, 10 years, crime averaged over Decembers after year 5; 8 seeds at 300 founders,
    6 seeds at 1,000 for rev 8, 4 for rev 7; index crime per 100k, % of the official figure):

    | Country (target) | rev 7, 300 | rev 8, 300 | rev 7, 1,000 | rev 8, 1,000 | prisoners/100k rev 8 (target) |
    |---|---|---|---|---|---|
    | Malaysia (170) | 243 (143%) | 208 (122%) | 164 (96%) | 138 (81%) | 377 / 294 (256) |
    | UK (2,000) | 8,060 (403%) | 1,728 (86%) | 6,658 (333%) | 1,770 (88%) | 133 / 126 (142) |
    | US (590) | 2,425 (411%) | 573 (97%) | 2,207 (374%) | 518 (88%) | 424 / 342 (540) |
    | China (150) | 687 (458%) | 144 (96%) | 449 (299%) | 115 (77%) | 38 / 27 (120) |

    Unemployment, median wage, household Gini, median wealth and births are the same within noise (e.g. UK
    1,000: unemployment 19.0 -> 19.7%, wage GBP 2,846 -> 2,838, Gini 0.209 -> 0.216, births 323 -> 325). Deaths
    fall (UK 64 -> 32, US 104 -> 63 over 10 years at 1,000 founders) because far fewer crimes end in a killing.
  - Notes: single seeds vary a lot (Malaysia 300 founders: 58-406), and small towns run ~20-40% above large ones
    (more unemployment); small opportunity changes are partly undone by the police feedback, so the values were set
    from many seeds, not one. China's prison population stays low (27-38 vs 120: short `sentence` 0.15 from Phase 6).
  - Tests: `crimeRevTests` (4: default is rev 8; capacity factor and tuning per revision; a rev-7 world ignores
    rev-8 settings; one quick 400-founder x 8-year crime band per country, +-40%). Full suite 376/376.

**Second review (Nov 2026), owner's priorities in order:** (1) goal and wealth — done below; (2) founder ages - done below (rules revision 10):
every founder is a young adult (about 18-35), so for 20-30 years there are no elderly, life expectancy shows
artifacts (98.6 in a 15-year UK town), and unemployment starts very high (UK 31% in year 1, 6% by year 14) — next
to plan; then smaller items: China's crime falls to ~45% of target over 40 years (rev 8 was tuned on years 6-10);
prisoners (Malaysia ~2x, China ~1/4 of official); "Criminal record: none" while in prison for drug possession;
map labels in today's money vs the glance card in Year-1 money; awards (one person takes 4; "Longest life" for a
living 56-year-old); default speed 60x (a day takes 24 real minutes); phone top bar ~40% of the screen.
- [x] **Goal and wealth (rules revision 9, the new default; Nov 2026).** `Finance.WEALTH_REV = 9`.
  - Found: lifestyle budgets (`reviewTiers`: `+ 0.004 x net worth`) and the "rich spend some wealth" rule counted
    locked retirement savings, so people chose lives their cash could not pay for: 110-175 "Could not afford ...;
    downgraded" a year, 35-65% of the town news; the luxury rule sold index funds to pay for it.
  - Rule: both now use usable wealth (`F.liquid` = cash + investments + EPF Fleksibel; luxury: net worth minus
    `F.locked`). Malaysia's EPF has its three accounts (pack `retirement.accounts`: Fleksibel 10%, Sejahtera 15%,
    rest Persaraan; KWSP May 2024) as sub-balances of `p.epf` (`p.epfFlex`, `p.epfWell`; `F.retireIn`,
    `retireDividend`, `retireClamp`, `retireEmpty` at 55/death/emigration/Great Reset; invariant checks them).
    `raiseCash` uses Fleksibel before selling investments (and now sells only the remainder); Sejahtera pays study
    fees (before a study loan) and medical bills (`F.useWellbeing`). Unpaid bills stay in the person's log (imp 0)
    and the town news gets one line a month ("N people could not keep up their spending and cut back"); the Events
    "All" view also hides old saves' per-person lines (they stay under Wealth).
  - Goal: milestones 100k / 1M / 10M are in the country's own money under rev 9 (`world.milestoneList`; before they
    were ringgit-sized, so $1.75M in the US); `world.firsts` records the first person past each one (any revision;
    the news line "First in <town> to pass ..." only under rev 9). Display: real share of the goal
    (`F.goalShare`: '<0.1%', '1.4%') and the next milestone (`F.nextMilestone`) in the top bar, person panel and
    glance card (the log-scale "56% to goal" is gone); the Stats race card uses Year-1 money and lists the
    milestone race (`UI.firstsHtml`); the Report adds a Milestones paragraph (rev 9 only, so pinned report texts of
    older revisions are unchanged); setup warns when the goal is over 3x the pack's `typicalTop` (richest fortune
    of a 300-founder town after 40 years: MY RM12M, UK 14M, US 50M (single towns $36M-$242M), CN 50M).
  - Measured, 300 founders x 40 years x 2 seeds, rev 8 -> 9: downgrades a year MY 174/160 -> 27/18, UK 141/109 ->
    60/55, US 139/111 -> 55/86, CN 151/158 -> 94/148; downgrade lines in the town news -> 0; richest MY RM8.3M/6.9M
    -> 12.4M/11.8M, UK 9.0M/16.1M -> 12.4M/15.1M, US $242M/144M -> 36M/60M (lottery-like), CN 23M/38M -> 48M/59M;
    more firms started (MY +30-50%).
  - 80-year calibration (150 founders, realistic crime, laws fixed, 3 seeds), rev 8 -> 9: household Gini MY 0.41 ->
    0.40 (target 0.39), UK 0.35 -> 0.42 (0.38), US 0.43 -> 0.46 (0.48), CN 0.45 -> 0.43 (0.465), all within +-0.06;
    unemployment MY 4.7 -> 5.2%, UK 5.0 -> 6.4%, US 6.0 -> 3.1%, CN 3.3 -> 4.0%; median wage MY RM2,980 -> 2,820,
    UK 3,150 -> 2,810. Malaysia's public revenue per person stays low (~RM500 vs 815; unchanged by this work).
  - Tests: `wealthRevTests` (14). The rev-8 crime test now checks `>= 8`.

- [x] **Founders of all ages and population balance (Nov 13 2026): rules revision 10, the new default.** Owner
  approved both plans "as recommended" and chose "more crime, normal deaths" for Lively crime.
  - Founders: households drawn from each pack's `ages` (5-year bands; DOSM 2024, ONS mid-2023, Census V2024,
    NBS 2024): `World.initHouseholds`, `World.ageFounder`, `World.mixedFounders`; Advanced setting `founderAges`
    'mixed' (default) | 'young' (the old 18-35 strangers). Year-1 unemployment 6-16% (was 25-36%). Life
    expectancy is NaN without >= 30 deaths and >= 100 person-years at 65+ (`calibration.js`).
  - Population balance, pack `demography`: `fertMultRev10` (fertility via `params.derive`), `mortRev10` (factor on
    old-age mortality, `World.mortRev10()`), `netMigration` per 1,000 a year (extra newcomer households of ~1.7 in
    `Migration.monthly`). Final values: MY 0.54 / 0.8 / 0; UK 0.635 / 0.96 / 5.0; US 0.95 / 0.88 / 2.7;
    CN 0.47 / 1.2 / 0.
  - Found while calibrating: default towns shrank because of Lively crime, not births. (a) Prisoners died: stress 100
    drained ~18 health a year and unpaid housing bills 2 a month, so multi-year sentences killed (32 "poor health"
    deaths in 40 years vs 2 under Realistic). Rev 10: `World.heldCare` - inmates of prison/rehab are fed and housed
    (no stress, cheapest-food or unpaid-bill health loss); prisoners are not in the labour force in
    `Migration.indicators` (they made lively towns look jobless and halved newcomers). (b) `Crime.harm(w)` = 1/10
    under Lively (rev >= 10): ten times the crimes and stories, but killings, victim injuries, gang-fight harm and
    drug health loss/overdoses each a tenth as likely or severe. Malaysia Lively e0 68.0 -> 75.7 (Realistic 75.7).
  - Measured (default rules, 6 towns x 300 founders x 40 years, pooled): TFR / e0 - MY 1.64 / 75.4 (target 1.6 /
    75.3), UK 1.47 / 81.5 (1.41 / 81), US 1.73 / 79.5 (1.6 / 79), CN 0.93 / 77.3 (1.0 / 79); net migration UK 5.2,
    US 2.5 per 1,000. 100-founder towns after 120 years: MY 113-183, UK 135-238, US 46-101, CN 8-28 (a TFR of ~1
    without migration halves each generation; the UN projects a similar fall for China). Single 100-person towns
    vary a lot; small samples (3 towns x 80 years) were too noisy to tune on (+-0.25 TFR).
  - Tests: `founderTests` (9), `populationTests` (5: Lively harm factor per revision; a prisoner stays healthy over two
    years under rev 10, not rev 9; 50-year Malaysian and British towns keep/grow their size; UK net migration
    2.5-8.5 per 1,000; life expectancy in band). The "young == revision 9" founder check compares the founding day.
  - Also: a chosen founder age range (startAgeMin/Max other than 18-35, e.g. Eternal Life, the pension tests) keeps
    its founders (`World.mixedFounders`); aristocrats' founder children are noble too; the life-expectancy NaN rule
    and the report's "Founders' ages" row (`sinceRev: 10` in SETTINGS_META) apply only from revision 10, so older
    revisions' stored report fingerprints are unchanged. Tests of the original engine (TC-001, the UK degree table)
    pin `founderAges: 'young'`; the private-school test waits for a first payroll (fewer jobless people to hire).
  - Later: founders' degree shares come out at ~0.8 of each pack's `education.founders` table in every age band
    (the ability weighting's /1.35 normaliser assumes a mean intelligence of 5; founders average ~4.7). Older
    than revision 10; with all ages it shows more (UK 25-64: ~37% vs the table's ~47%).
  - Full suite 403/403.

- [ ] **Playable Life Mode (Play a Life), branch `feature/playable-life`, started Nov 13 2026.** Design package
  (local, git-ignored): `Idea/Life simulation expansion/` (master report, task cards PL-00..PL-17, numeric rules,
  test matrix, 320-scenario catalogue; several referenced files are missing, so work from these five). One task
  card at a time; commit and push the feature branch after each; never merge into main without the owner.
  Owner decisions (PL-00): a ~5 days/s "Story" speed (10x = 10 sim minutes/s cannot give a 2-hour life); lottery
  on but hideable; casual partners/infidelity behind an adult-content switch, off by default; suicide only as
  non-graphic crisis/support stories, never an action; emigrating abroad ends control and offers succession.
  - PL-00 (baseline): `Idea/Life simulation expansion/PL-00_BASELINE_REPORT.md` (engine map, feature status,
    smallest path: `js/sim/player.js`, `js/ui/player-ui.js`, hooks guarded by `w.player` beside `God.apply`, in
    `Actions.choose` and `Services.schoolMonth`).
  - PL-01 done: `js/core/i18n.js` (`LES.I18n.t/ev/render/num/set/apply/validate/coverage`), dictionaries as scripts
    `js/i18n/en.js` (always loaded) and `js/i18n/zh-Hans.js` (loaded on first use; file:// cannot fetch JSON).
    Keys `<namespace>.<name>`; event content `ev.<EVENT_ID>.<title|body|CHOICE_ID|...>`; saved records keep
    `{ key, params }`. Language is a browser preference (`les-lang`), never in cfg/saves. Setup screen: title, steps,
    buttons translated and a 🌐 picker; CJK font fallback in CSS. Old text stays English until PL-17.
    Tests: `i18nTests` (8; incl. the same town in Chinese and English: same hash, fingerprint and save).
  - PL-02 done: `js/sim/player.js` (`LES.Player`: `STAGES`/`stageOf` baby 0-2, child 3-11, teen 12-17, adult
    18-59, senior 60+; `on(cfg)`, `begin(world|region)`, `town`, `person`, `summary`). Settings `cfg.play` 'off'
    (absent) | 'random' | 'cast', `cfg.playStage` (random), `cfg.playCast` (a My Cast spec id; that household
    becomes founders; `Cast.founders` records `w.playCastPid`). The choice uses its own stream (`seed|play`), so a
    played town equals the unplayed one until the first decision. `w.player = { id, how, since, chain, pending,
    nextId, journal }` (saved with the world). Setup: a highlighted "🎮 Play a Life · NEW" card at the top, off by
    default (random resident + life stage, or my character + "Create my character"). Top bar: "🎮 Name, age ·
    stage" badge (click follows them); a new played world opens on the player. Tests: `playerTests` (10).
    Note: the person panel still calls every minor "Child"; the player badge uses the five stages.
  - PL-03 done (`js/sim/player.js`): command queue modelled on God Mode's Fate. `Player.request(w, kind, args)`
    -> immutable command in `w.player.pending` (duplicate pending refused); `Player.tick` (called by `World.step`
    right after `God.apply`, only when `w.player` exists) re-checks alive / away / held / stale (> 7 days) / age /
    cooldown / time (8 player-hours a day) and the handler's own checks, runs it once, and journals
    `{ kind, code, key: cmd.<KIND>.<code> | cmd.error.<code>, params }`. Handlers in `Player.HANDLERS`; first one
    `APPLY_JOB` (4 h): joins the vacancy's real applicants (as the autonomous APPLY action); the employer's normal
    `Labour.award` decides; `res.hired` / `res.notHired` is journaled when the vacancy closes. `w.player.played`
    becomes true with the first applied command. Events: data records in `Player.EVENTS` with named
    `CONDITIONS`/`TARGETS` (no code in content), checked every 30 days for the player only, own stream
    `seed|play|events`; inbox items expire (journal `evt.passed`); `Player.choose(w, uid, choiceId)` -> a command or
    `{ story: true }`. First event AD-001 "Your first full-time job" (typical-pay / best-paid / keep looking).
    Note: a jobless resident's routine applies to most openings itself, so targets prefer jobs not yet applied
    for and otherwise report `already_applied`. Message params may themselves be messages (`{ key, params }`).
    Tests: `playCommandTests` (15). No UI yet (PL-04).
  - PL-04 done: `js/ui/player-ui.js` - a gold "My life" tab (first tab, shown only when playing; red count of open
    decisions): portrait, age · stage, status (job/studying/seeking...), cash and net worth, health/happiness/stress
    bars; Decisions (event cards with choices and "Let them decide" = `Player.pass`); What to do (Work, Learn,
    Money, Love & family, Health, Community - only Work works so far: your applications and a job board with
    Apply; the others say "Coming in a later update"); Life journal (newest 40, from `{ key, params }`); Play
    settings: life-event frequency (`w.player.freq` important|balanced|detailed = `Player.FREQ`, events carry
    `imp`) and "Pause when a decision arrives" (browser preference `les-play-pause`, on). New decision ->
    toast + pause (`UI.watchLife`). A new played world opens on this tab. Speed "Story" = 5 days/s (between 1d/s
    and 10d/s; keys 1-8). Measured in the full app (headless Edge): Story holds 5.0 days/s with 100 and with 2,500
    people (China), worst UI gap 177 ms. Checked in Chinese and at phone width. Tests: `playUiTests` (4).
  - PL-05 done (baby 0-2): Start at Birth = setup stage "Newborn (wait for the next birth in town)"
    (`cfg.playStage: 'newborn'`): `w.player.id = -1, waiting: 'birth'` until the first baby born in town after play
    began (not newcomers); journal `life.born`; the game pauses and follows the baby. In a 150-person town the wait
    can be ~1 year (Story speed suggested). New command `ASK_CARE` (age <= 11, 1 h, 1-day cooldown): the first
    present caregiver decides (yes chance 0.35 + 0.5*resp + 0.25*energy - 0.3 if stressed > 70, +0.1 if crying;
    player stream); yes = `careSessions + 1` (feeds `Family.childMonth` upbringing, so abilities/character at coming
    of age) and carer energy -6 (+3 stress if crying); no = `busy`, nothing changes; welfare children get `welfare`.
    Nine baby events (BA-002/004/006/008/010/012/023/032/044) tied to real situations (carer present, new sibling,
    carers changed, carer stressed / working / short of money, baby unwell, age 1+, another toddler in town) with
    real names (`Player.PARAMS`); quiet choices are story-only. At most one new event a month (most important
    first). My life tab: baby/child show a "Family" section (carers, "Reach for ..."); money hidden for children
    with nothing. Tests: `playBabyTests` (9).
  - PL-06 done (childhood 3-11; `js/sim/player-child.js`): a child's abilities are recomputed yearly from potential
    (`World.yearClose`) and at 18 from potential + upbringing, so lasting choices move only those, capped (w.player
    .boost per ability +0.6 / -0.3 for life). Commands: `SET_EFFORT` relaxed|steady|hard (own choice, free; hard
    +0.003 INT potential a month, happiness -1; relaxed -0.0015, +1); `ASK_CLUB` (9 clubs, `Player.CLUBS`; refused
    if the household cannot afford it (cash >= 6 fees or spare income >= 2 fees); else the carer decides: 0.25 +
    0.45 resp + 0.15 charm (+0.15 for learning clubs if the carer's strategy is EDU); the carer pays a real fee
    (a quarter of the pack's monthly child cost) to merchants each month; +0.004 a month to the club's abilities,
    happiness +2; stops when unpaid); `QUIT_CLUB`; `ASK_ALLOWANCE` (a tenth of the child cost a month, a real
    carer-to-child transfer; chores +0.2 yes; stops when the carer has < 3 months of it); `STOP_SPENDING`;
    `MAKE_FRIEND` (a real non-adult within 2.5 years; yes 0.2 + 0.4 personality similarity + 0.25 charm; up to
    6, `w.player.friends`). `Player.MONTHLY` hooks run these every 30 days; all end at 18. Handlers may set
    `minAge`. Eleven events CH-001/002/004/006/009/011/015/016/021/031/032 with real classmates/newcomers.
    My life tab for children/teens: Family, Learn (pace, club, pocket money), Friends. Tests: `playChildTests` (10).
  - PL-07 done (teens 12-17; `js/sim/player-teen.js`): four-tier school choice. `Player.schoolOffers(w, p)`: public
    (free, quality `w.gov.eduQ`), private (only a real `privschool` business with a free seat; otherwise
    `why: 'none'`; the engine charges its fee), international / prestige (out-of-town, fees 1.10x / 2.20x the town's
    median wage `Player.typicalPay`, paid monthly by the carer to merchants). Feasible only if spare income >= 1.25
    fees or usable savings >= 12 fees + 3 months' costs. `ASK_SCHOOL` (age 7-17, cooldown 300 days): prestige needs
    an entrance exam (potential INT x 0.85-1.15 >= 6.5); carers choose among feasible schools with the design 2.2
    score (fit, values, status, welfare, child voice 0.25 at 12+, savings, fee vs capacity = spare income + savings
    / 36; softmax 0.8, player stream): `ok` / `ok_other` / `ok_stay`. Out-of-town schools: +0.006 x (Q-1) x (0.5 +
    fit) INT potential a month and a little CHA (capped +0.5 for life, separate from clubs); prestige with a poor fit
    costs happiness; unpaid fees -> back to public (journal). `Services.schoolMonth` no longer auto-enrols the
    player's child once their carers have chosen. `SET_PLAN` degree|vocational|work (14+). Club `tuition`. Nine
    teen events TE-001 (at 12, four schools with fees), 003, 006, 008, 011, 024 (crush -> friendship only),
    029, 038, 050. Learn tab shows schools with fees and why unavailable. Measured (80 families who could afford
    a paid school): asked international -> granted ~1 in 4; asked prestige -> exam stops most. Tests:
    `playTeenTests` (8).
  - PL-08 done (adults; `js/sim/player-adult.js`), all through engine paths: `ASK_RAISE` (6+ months in the job;
    the employer decides with `Labour.yearClose`'s promotion chance x1.5 for asking; yes = level +1 and the usual
    raise, no = stress +3; cooldown 180 days), `QUIT_JOB` (`Labour.endJob` 'resigned'), `ENROLL` / `DROP_OUT`
    (`Labour.enroll`: real admission, yearly places, monthly fees or study loans; `Player.courses` lists what
    residents themselves could apply for, with fee and admission chance; results ok / ok_scholar / rejected /
    no_place / next_year), `MOVE_HOME` (heads only; up only if rent <= 40% of household income or 6 months of it
    in cash; a partner may refuse; `Finance.moveHome`; `w.player.homeTier` makes `Finance.reviewTiers` keep the
    chosen home unless the rent cannot be paid), `INVEST` / `SELL` (the index fund via `Finance.buy` /
    `sellFraction`, keeping 2 months of costs in cash). Monthly: job loss (not resignation) and the index peak are
    noticed for events. Ten adult events AD-003/004/007/008/021/022/025/026/061/101. My life tab for adults: Work
    (job, raise, resign, applications, job board), Learn (courses), Money (cash, invest/sell, home levels with
    rent and Move). Love, Health and Community came in PL-09..11. Tests:
    `playAdultTests` (13).
  - PL-09 done (adults; `js/sim/player-family.js`): every other person decides for themself, with the engine's
    own compatibility (`Player.compat` = `Family.matchSocial`'s formula x both family wishes). `ASK_DATE` (single
    adult of the other sex, not related, age gap <= 15; yes chance 0.05 + 0.3 x compat (+0.08 per earlier date),
    x0.6 for an ex, capped 0.8; a yes costs 0.05 x typical monthly pay to merchants), `ASK_PARTNER` (after 3 dates;
    `Family.formCouple`), `PROPOSE` civil 0.5 x pay / wedding 1.5 x pay (partner decides; `w.player.married`,
    a small addition since the engine has partners only; the player's marriage x0.6 on the monthly breakup chance
    in `Family.monthCouples`), `SEPARATE` (`Family.separate`), `COUNSEL` (both agree: stress -12), `BABY_WISH`
    (yes/later/no/auto replaces only the player's side of `Family.desire`; the partner still decides),
    `CARE_CHILD` (+2 care sessions), `CHOOSE_SCHOOL` for your own child (PL-07 offers and affordability; another
    carer may refuse fees; prestige exam; `w.player.kidSchools`, fees monthly, back to public when unpaid;
    `Services.schoolMonth` skips those children), `VISIT` and `GIFT` (parents, grown children, grandchildren; a
    ledger transfer). Mature stories (off by default, My life settings): `AFFAIR` / `END_AFFAIR` (the other person
    must agree; found out 12% a month; the partner then leaves with 45-75% by responsibility). Ten events
    AD-031/032/035/036/037(mature)/040/041/044/045/047. Love & family panel. Tests: `playFamilyTests` (10).
  - PL-10 done (adults; `js/sim/player-society.js`): `START_BIZ` (any type `Player.bizTypes` lists: the engine's
    gates - credential, 40% of capital in savings/investments, room in town; `Finance.startBusiness` does the rest:
    own money, bank loan up to 60%, setup costs, a place; a job is kept unless the person is an entrepreneur at
    heart), `INJECT` (own cash into the business), `SELL_BIZ` (`Finance.sellBiz`, 70% of value), `CLOSE_BIZ`
    (`Finance.closeBiz`). Lottery `BUY_TICKET` (owner: on but hideable, `w.player.noLottery`): one ticket a month,
    adults, price 0.001 x typical pay, prizes 2x (15%) / 10x (2%) / 10,000x (0.001%) = 60% back, odds shown;
    tickets to and prizes from the ledger's LUCK sector (the outside world, as the engine's own windfalls);
    measured over 20,000 tickets ~15% / ~2% / ~50-60% back. `DONATE` (to WELFARE; counts as `p.donated`),
    `VOLUNTEER` (welfare-home children +0.004 upbringing each; otherwise the community hall), `STAND` (21+, no
    record: `Government.pickCandidates` adds the player to the next campaign, replacing the 4th; the voters decide;
    the result is journaled), `WELCOME` (a recent arrival: happier, less stressed). Events AD-011/014/024/072/077/
    079/080/091. Work tab: your business or start one; Money: lottery with odds and your record; Community tab.
    Tests: `playSocietyTests` (8).
  - PL-11 done (adults and seniors; `js/sim/player-wellbeing.js`): `SEE_DOCTOR` (the engine's clinic visit and
    bill; +12 health only when below 90, a healthy check-up finds nothing), `COUNSELLING` (0.05 x pay to HEALTH,
    stress -15), `REST` (a whole day: stress -8, energy +20), `SET_EXERCISE` light/regular (monthly stress -2/-4,
    health +0.5/+1 only below 95), `TRAVEL` domestic (0.4 x pay, 4 days, to MERCHANT) / abroad (2 x pay, 10 days,
    to ABROAD): an abstract trip (the map has nowhere to go; the person's routine is not moved), other requests
    answer `travelling` meanwhile (`Player.DAILY` hooks end the trip; stress -15/-25 and happiness on return, half
    for a partner). Content settings in My life: difficult stories (grief, feeling overwhelmed; non-graphic,
    support-seeking choices only, with a real-life helpline line) can be hidden (`w.player.noSensitive`); mature
    stories (PL-09). Hidden events are skipped before the player's own roll, so hiding never changes the town
    (tested: identical world hash). Events AD-051/052/053/058/063/064/094/097. Health tab. Tests:
    `playWellbeingTests` (8).
  - PL-12 done (`js/sim/player-senior.js`): `RETIRE` (55+; job ends) and `KEEP_WORKING` (`Labour.yearClose`
    skips its retirement roll for the player via `Player.keepsWorking`, not past 70, never past China's statutory
    age for social-insurance jobs). When the played person dies (the engine's normal death and estate, untouched) or
    leaves town, `Player.tick` calls `Player.endLife` once: pending requests cancelled with one receipt each (no
    payment), inbox closed, `w.player.ended = { day, id, why, age }`, nothing more runs for that life. Succession
    (My life tab, pauses the game): a child or grandchild in this town (`Player.heirs`; the option is empty when
    there are none; other towns of a region are not searched), a random resident (`Player.randomHeir`, own stream
    `seed|play|succ|<n>`), search by name (`Player.search`), or just watch (`w.player.spectator`; a life can still
    be taken over later). `Player.succeed` clears every per-life field (no inherited plans, schools, clubs,
    marriage), keeps the journal and lotto record, appends to `w.player.chain`. Tested: no second death notice,
    taking over someone without acting leaves the town hash identical to watching, save after a death -> load ->
    choose -> carries on. Visits now include grandchildren. Eight senior events SE-001/011/012/015/018/023/026/045.
    Texts that promised "a later update" are updated. Tests: `playSeniorTests` (11).
  - **Next: PL-13** (catalogue rollout in small tranches) - waiting for the owner's go-ahead. Full suite 516/516.
  - **PL-13 part 1 (Nov 21 2026): baby, child and teen catalogues, 50 events each.** New file `js/sim/player-catalog.js`:
    - each choice is a real request (same commands as everywhere) or the character's own reaction (`Player.FX`
      profiles: a few points of stress/happiness/energy; for children a small potential step, capped at +0.3 per
      ability for life);
    - new request `ASK_CLINIC` (the carer decides and pays the real clinic fee; +12 health when unwell);
    - revised where the engine has no such thing (for example teens cannot be hired, so job moments are reactions);
    - each event is marked important (`imp: 2`) or everyday. Tests: `playCatalogTests`. Full suite 542/542.
  - **PL-13 part 2 (Nov 22 2026): adult 120 and senior 50. PL-13 is complete, waiting for the owner's review.**
    - Totals: baby 50, child 50, teen 50, adult 120, senior 50 (320). Events with at least one real request /
      reaction-only events: baby 34/16, child 36/14, teen 26/24, adult 93/27, senior 42/8. Nothing is deferred.
    - Revised (the engine has no such thing): loans to relatives become gifts or budget help; tax refunds and
      inheritance become "money to spare"; buying a home becomes moving to a better rented tier; hiring staff,
      pensions and annuities are reactions; bus lines, schemes and bribes are the character's reaction only.
    - New adult/senior conditions are prefixed `a`/`s` in `player-catalog.js`; new targets `homeDown`, `sellBiz`,
      `giftFamily`, `datingInCard`.
    - Measured over 5 years (character deciding everyday moments): adult about 10.6 moments and 1.8 important
      stops a year, senior about 8.2 moments and almost no stops. Full suite 542/542.
    - Next: PL-14 (UX, pacing, art and playtest), after the owner's review.
  - **PL-14 (plan approved Nov 22 2026; 5 steps, one at a time):** 14.1 stop budget and whole-life journal;
    14.2 phone layout; 14.3 family cards, school comparison, story by stage; 14.4 keyboard, Chinese wrap, message
    cap; 14.5 live playtest and pacing notes. Mockups: `docs/design/pl14-phone.html`, `docs/design/pl14-pages.html`.
    - **14.1 done.** Before: about 170-190 important stops in a whole life (target 60-100). Now a stop budget
      (`Player.overBudget`, `Player.STOP_RATE`: 1 a year under 3, 1.5 a year to 39, 1 a year from 40; up to 1.5
      saved; Balanced and Important only, not Detailed). Crises in `Player.ALWAYS_STOP` always stop but use
      budget. An event over budget gets `item.quiet` and is decided by the character like an everyday moment
      (journal `evt.auto` with `quiet: true`). Measured: whole lives of 90 and 78 years had 76 and 86 stops.
      The journal (`Player.journal`) trims everyday lines first and keeps up to 600 more highlights (important
      lines, life moments), so childhood survives to old age. Tests: `playPacingTests` (6).
    - **14.2 done.** Phones (760 px or less): a 3-row top bar (logo, date, character; speeds scrolling sideways
      and +1 day; economy badge, icon-only Report/Save, New world); the side panel is a sheet over the map
      (`js/ui/sheet.js`: min / half / full, tap or drag the handle, arrow keys; a tab tapped while down opens it
      halfway; an important decision opens it at least halfway; remembered in `les-sheet`). Tabs scroll in one
      row. The Story view and the open day planner hide the sheet; the folded planner bar moves to the top of
      the map. Desktop is unchanged. Checked in the preview at 375x812 (the test page has no UI).
    - **14.3 done** (`js/ui/player-ui.js`, as in `docs/design/pl14-pages.png`):
      - Love & family: partner, children, parents and grown children as cards (`kinCard`): portrait, relation
        (wife/husband/son/daughter/mother/father), age, job or school, a happiness bar, a red note when health is
        below 60, and quick buttons (counselling / spend time / compare schools / visit / give money).
      - School comparison (`schoolHtml`, page `school`): the four kinds side by side with this town's real
        monthly fees, teaching quality, what each is, whether there is one in town, and whether the family can
        afford it. A parent chooses (`CHOOSE_SCHOOL`); a child asks (`ASK_SCHOOL`; the carer decides). Opened
        from a child's card or the child's own Learn page; works in the Story view too. The old dropdown is gone.
      - Full life story (hub): grouped by stage, newest first; highlights first, everyday lines folded per stage.
      - New texts in English and Chinese (`kin.*`, `school.*`, `schoolk.*`, `era.*`). Checked in the preview.
    - **14.4 done** (`js/ui/player-ui.js`):
      - Keys: while an important decision waits (the speed is locked then), 1-4 answer it (numbered on its
        buttons, with a hint line; the game's own 1-8 speed keys work as before otherwise). Enter or Esc continues
        a big-moment card. Esc goes back one My life page, closes the Story view's sheet, then the Story view.
        The listener runs first (capture) so a handled key does not also change speed or deselect.
      - Visible focus outlines on tiles, decision answers, card buttons and Story family faces.
      - Pop-ups: at most 3 life pop-ups in 8 seconds; the rest are counted in one "+N more in your life story"
        note (`lifeToast`). Important decisions always show.
      - Fix: an answer with nothing to do it with (no target) used to close the decision; now the decision
        stays open, like any other impossible answer (`Player.choose`; test in `playPacingTests`).
      - Chinese at 320 px: every My life page (hub, work, money, love, health, community, school, story)
        checked for text spilling past the screen edge: none. The game's own tabs are still English (PL-17).
    - **14.5 done: live timing and the 2-hour figure (a target, not a promise).**
      - How it was measured: the app's built-in preview pane stays hidden to the tools (no animation frames),
        so the real page (`index.html`, the real frame loop) was run in headless Edge. There, frames run for about
        10 seconds and then stop (even with the anti-throttling flags), so timings were taken inside that window.
      - Story speed: exactly **5 game days a second** while frames run (10 days every 2 seconds, 60 frames a
        second; drawing ~0.1 ms and the panel update ~0.4 ms a frame). Note: Story steps days inside each frame
        with a 0.1 s cap per frame, so a machine drawing under 10 frames a second would run slower than 5.
      - Big moment, watched live: the card appears at once, the game drops to 1x, the count goes 10, 9 ... 1 a
        second, and Story speed is back at 10.1 s.
      - Whole lives (character deciding everyday moments): 90 and 79 years, 76 and 86 important stops, 27 and
        17 big moments.
      - **An 80-year life:** 29,200 days / 5 = 97 minutes of clock, plus about 80 stops at 10-20 s each (13-27
        minutes), plus about 20 big moments at 10 s (3-4 minutes) = **about 1 h 55 min to 2 h 10 min.** A 90-year
        life is about 20 minutes more. The Story button's "about 2 hours" stands, as a target.
      - Not done: a timed session by a person on a visible screen (the owner can confirm on their own laptop).
  - **PL-14 complete (Nov 22 2026), waiting for the owner's review.** Next: PL-15 (final integration and
    calibration), only after the owner's go-ahead. PL-16 (Vite) needs separate approval.
  - **PL-15 (Nov 22 2026): final integration matrix.** New test group `playMatrixTests` (7 checks) on top of
    the ~130 Play a Life checks that already cover the acceptance matrix (commands, consent, money, schools,
    family, death and succession, saves, language switching). Results:
    - Off, in Malaysia, UK, US, China and Classic: no player state and **0 calls** to player code (spied).
    - On but untouched, same five: the town is **identical** (hash and stable fingerprint) to the town with it off.
    - A 3-town region, 6 played years: the played person is always in the right town; books balance in every
      town; a region saved mid-life and loaded carries on identically.
    - God Mode Fate on the played person with a request waiting: the engine's death, the request ends with
      code `dead` (once), the life ends once, books balance.
    - 2,500 people: 22.2 ms a day with the mode off, 21.8 ms with a played life (no extra cost).
    - 15 years x 3 seeds, played life (character deciding) vs none: population 4.6% apart (seed noise 6%),
      median wealth 11.8% (14%), degrees 2.5% (17%), jobs 1.9% (17%), deaths 1.3% (15%): within noise.
    - Tests: passing checks now keep their details in `globalThis.LES_TEST_DETAILS` (for reading numbers back).
  - **Known issues and limits (PL-15):**
    - Nobody has timed a real play session on a visible screen yet (the preview pane stays hidden to the tools;
      timings were taken in headless Edge, see 14.5). Story speed runs below 5 days/s if the page draws under
      10 frames a second (each frame's step is capped at 0.1 s).
    - The game's own tabs, panels, report and setup are mostly English; only Play a Life and the setup screen
      have full Chinese (PL-17).
    - About 90 of the 320 moments are reaction-only (no request); hiring staff, pensions and annuities, loans
      between people and home ownership are not in the engine, so those moments are reactions (see PL-13).
    - School fairness is tested by rules (a poor family cannot pay, a rich one is not bound, the teen's wish
      counts) and for one played child; it is not measured across income groups over many seeds, because only
      the played family uses the four-tier choice.
    - God Mode has one action (Fate); it is covered. Saves from before Play a Life load in watching mode.
    - Big moments slow to 1x, which is 1 game minute a second: the town nearly stops for those 10 seconds.
    - Release: merging `feature/playable-life` into `main` is the owner's decision. PL-16 (Vite website) needs
      separate approval. PL-17 (full Chinese) needs a native speaker's review before release.
  - **PL-17 (approved Nov 22 2026; plan `docs/PL-17_PLAN.md`; Chinese is a machine draft until reviewed):**
    - **Step 1 done: tabs, buttons, tooltips, speed bar, dialogs.** `I18n.apply` now also fills
      `data-i18n-aria` and `data-i18n-placeholder`, and a language switch fires a `les-lang` window event
      (`main.js` redraws the speed bar, map hint and panels on it). `index.html`: tab names and tooltips, top-bar
      buttons (text in `<span data-i18n>` where a `data-icon` adds an SVG), map tools, search box, leaderboard
      buttons, newspaper button. `main.js`: speed labels and tips (`speed.*`), map and region hints, God Mode's
      Fate dialog and toast (`fate.*`, plural forms), rename dialog (`rename.*`), end screen (`end.*`), error
      banners (`err.*`). `sheet.js`: the handle's labels. 126 new keys in English and Chinese; English text is
      word-for-word as before. Engine-made text (e.g. "Normal economy", `God.resolve` errors) waits for step 5.
    - **Step 2 done: person panel, leaderboards, events feed, stats, top-bar figures** (`js/ui/panels.js`,
      keys `pn.*`, ~240). New glossary `I18n.g(english)`: data names (strategies, attributes, personality,
      lifestyle levels and effects, economy states, weather, life goals) are translated by their exact English
      text (`g:<English>` keys), so each country pack's own names work and unknown names stay English. The feed
      filter buttons redraw on a language switch. Still English (engine-made, step 5): feed and life-story
      sentences, job titles, the activity in the status line, causes of death.
    - **Step 3 done: society, crime, government, places and stock market, newspaper, My Cast, comparison**
      (`society-ui.js` `so.*`, `crime-ui.js` `cr.*`, `gov-ui.js` `gv.*`, `places.js` `pl.*`/`bu.*`, `news-ui.js`
      `nw.*`, `cast-ui.js` `ca.*`, `compare.js` `cm.*`; ~510 keys). Dropdown options and slider labels in My Cast
      go through the glossary (`sel`/`slider`). Country-pack notes (laws, taxes, council, bank) pass through
      `I18n.g` so they can be translated later as data. The comparison window now matches a finished run by its
      kind, not its label (the label is in the reader's language). Text-file helper: keys with an apostrophe are
      written in double quotes.
    - **Step 4 done: the report** (`js/ui/report.js`, keys `rp.*`, ~270): the analysis paragraphs ("Why it
      turned out this way"), Hall of Fame, the person panel's "What shaped their wealth", every section, chart,
      table and the page frame (`<html lang>` follows the language). The English is byte-for-byte the same: the
      stored report fingerprints (`countryTests`, "Its report reads exactly as before") still pass. Plural and
      phrase pieces (e.g. "a weak positive association") are keys too.
    - **Still English after steps 1-4 (for step 5 and the data work):** sentences the engine writes into
      records (news feed, life stories, council log, newspaper stories, the activity in "Why did they do
      that?", job titles, causes of death); data descriptions (building info, calibration labels and sources,
      settings names, country-pack notes, course names); dates ("Jan Y2"). Step 5 needs the owner's review first.
    - **Step 5 done: the engine's sentences** (Nov 22 2026). Changed approach (approved plan said "store a key"):
      the fingerprints read the stored English (`textOf` hashes every log and feed sentence, `stableHash` the
      last feed line), so the engine keeps writing exactly the same English and nothing it stores changes.
      Translation happens only when a record is shown: `I18n.sentence` matches the English against sentence
      patterns in `js/i18n/zh-Hans-sentences.js` (198 patterns, loaded with the Chinese texts) and fills the
      Chinese template; captured words (job titles with their rank, courses, business types, crimes, causes of
      death, reasons) go through the glossary. Anything unmatched stays English. `I18n.render` applies it, and
      every place that shows a record uses it (feed, life story, glance, newspaper, report, pop-ups, director
      caption, My Cast alerts, status line, "Why did they do that?"). Old saves are translated too.
      Coverage (8-year towns): Malaysia 99.5%, UK 99.9%, US 99.6%, China 99.5% of records read in Chinese.
      Tests: `i18nSentenceTests` (English shown exactly as stored; >= 95% in Chinese; every pattern's groups
      exist; showing Chinese changes no hash, fingerprint or stored text). Still English: dates ("Jan Y2"), long
      data descriptions (building info, calibration labels, settings names, country notes).
    - **Step 6 done (Nov 23 2026): dates, data descriptions, review checklist.** Dates on screen follow the
      language (`U.fmtDate` / `U.fmtMonthYear`; 第2年2月5日); the engine's own records keep English dates
      (`U.fmtDateEn`, the election-campaign line), and Play a Life stores a date as `U.dateRec(day)` (formatted
      when shown, so saves stay language-neutral). A Chinese-only data glossary (`I18n.glossary`, in
      `js/i18n/zh-Hans-sentences.js`, ~720 entries) translates settings and their help, scenario cards, building
      descriptions (all four countries), laws, country notes, official-statistics labels, council roles and
      worship names by exact English text. The setup screen (cards, settings, My Cast section, the settings
      check's messages via sentence patterns) is now Chinese too. Chart year labels use `rp.yr`. Tests: two more
      checks in `i18nSentenceTests` (dates; every setting name and building description has Chinese).
      Review checklist for a native speaker: `docs/PL-17_REVIEW.md`. **PL-17 is complete except that review.**
    - **Owner's review fixes (Nov 23 2026): gaps, Chinese layout, deleting saved people.**
      - *How the gaps were found:* a scanner (headless Edge on `index.html`) started a world in Chinese for each
        country and each life stage, opened every tab, ~90 people, every kind of building and every dialog, and
        listed English left on screen (3,678 lines at first, ~600 after, the rest being people, company and
        newspaper names). A data audit walked the four country packs for names with no Chinese.
      - *Lookup (`js/core/i18n.js`):* `I.g` and `I.sentence` are now one cached lookup: exact text, then a rank
        before a title, then the sentence patterns, whose parts are looked up the same way (so "Senior Delivery
        Driver", "injured in a work accident as Electrician" or a goal with an icon in front read in Chinese);
        a lower-case word also tries its capitalised forms ("terrace house", "trading company"); the
        newspaper's "Name + sentence" lines split the name off. Text values that carry a data name (`job`,
        `home`, `course`, `goal`, `festival`, `ret`, `name`...) are looked up when a text is filled.
      - *Glossary:* ~800 more entries (all jobs and offices in four countries incl. the Malay council titles,
        courses, festivals, homes and transport, gigs, sectors, laws and their options, tax and spending lines,
        goals, report sources for $/£/¥, death causes, reasons) and ~40 patterns (goals, injuries, budgets,
        titles with names, money "RM100 million" → RM1 亿, dates in feed lines).
      - *Screens:* the crime tab showed the Malaysian police title in every country (now each country's own);
        data names wrapped in the glossary in Play a Life, person, places, government, crime, report; the
        family tree, comparison and map overlays (`js/ui/extras.js`) translated; the report bar, mini-map,
        panel handles and speed bar labels follow a language switch; class names via `Society.shortT`
        (screen only; the engine keeps `Society.short`); the newspaper month; council roles no longer repeat
        a title whose explanation translates to the same words.
      - *Chinese layout (`css/style.css`, Chinese only):* text under 12px raised to 12px (11px for tiny
        tags), notes with more line height, headings and the date in the UI font without letter-spacing (the
        pixel font has no Chinese, so mixed headings looked uneven). Measured in every tab at 1366 px and
        360 px: no Chinese-only overflow (the phone speed bar scrolls sideways as in English).
      - *Delete saved people on the setup screen:* ✕ on each saved person (asks first; partner and children
        stay, without the link; other choices kept). `UI.castDelete` also serves the Leaders tab's Remove.
      - Tests: two more checks in `i18nSentenceTests` (every data name shown in four countries has Chinese;
        composed sentences read fully in Chinese).
      - *Translation tools kept in the project (Nov 23 2026):* `tools/i18n-check.py` (`audit` and `scan`, with
        `tools/i18n-audit.js` / `tools/i18n-scan.js`), for any language. The scan now recognises the game's own
        English (every text, glossary name and sentence pattern, via `I18n.sources()`), so it also works for
        languages in Latin letters (tested by scanning with nothing translated: ~96% of English lines found, the
        rest are headings joined with their subtitles); for Chinese, Japanese and Korean it also reports Latin
        words that are not names. Guide for a new language: `docs/TRANSLATING.md`.
    - **Prison and rehab (owner's review, Nov 23 2026; rules revision 11, `World.HELD_REV`):** the owner noticed
      that people in rehab still paid living costs. An audit (a character sent to rehab for 12 months and prison
      for 24; 20 played lives recording each life event with the character's situation) found: bus fares, rent,
      festival spending, luxuries, random spending (repairs, weddings), scams, windfalls, business ideas and
      medical bills all continued while held, and Play a Life offered 38 kinds of event in prison (a first job,
      dating, holidays). Fixed for new worlds (`World.heldFree`): while held the state pays food, bed and health
      care (`Services.medicalBill` returns 0), `F.payBill` charges only rent, `F.monthlyCost` shows only rent, no
      festival spending, no luxury spending, and `F.luckMonth` lets only illness through (the dice are still
      rolled, so nobody else's luck shifts). Rent, the owner's option 1 (`Crime.admit` → `heldHome`): a partner or
      another adult at home takes over the rent and keeps the home; someone living alone gives up a rented home
      (address = the institution meanwhile, not a household head) and moves into the cheapest home on release.
      Play a Life: no events while held (open ones lapse quietly); "Your first full-time job" only for someone who
      never worked; a partner in prison or rehab is not "at home" for partner events and commands. Classic and
      older saves keep their rules (no stored fingerprint changed: those tests pin their revision). Tests:
      `heldTests` (8 checks). Not done (a separate idea): events about prison or rehab life itself (visits, coming
      home, starting again).
    - **Japanese and Korean (Nov 23 2026; machine drafts by ChatGPT, not yet reviewed):** the owner had ChatGPT
      translate in 24 parts each (`translations/Japanese/`, `translations/Korean/`). Checked: every interface text
      present, placeholders as in English, all 299 patterns identical to the Chinese set, every data name covered.
      Joined into `js/i18n/ja.js` / `ja-sentences.js` and `ko.js` / `ko-sentences.js`; added to `I.LANGS`.
      Claude added what came after the parts (rent while held, 4 new keys) and fixed what the scan found in all
      three Asian languages: the general "… a month" money patterns caught whole newspaper lines (now only an
      amount), law values "(emergency)", courses with a field, "moved on after N terms", "arrested for …",
      development projects; the Government tab's "and" (`ui.and`), grouped pop-ups (`toast.casesHtml`,
      `toast.timesHtml`, they were English), and a separator between a name and the sentence in newspaper lines
      (`i18n.nameSep`: none in Chinese, "：" in Japanese, ": " in Korean). CSS: the Chinese rules (12px minimum,
      no letter-spacing, UI font for headings) now cover Japanese and Korean, each with its own fonts; Korean
      breaks lines between words (`word-break: keep-all`). Checked in every tab at 1366 px and 360 px: no overflow.
      Test: every language in the picker is complete and translates jobs and composed sentences.
      Spanish is next: `translations/source/` holds the 24 English parts to paste into ChatGPT.
    - **Spanish (Nov 23 2026; ChatGPT draft, not yet reviewed):** joined from `translations/Spanish/` into `js/i18n/es.js`
      / `es-sentences.js` and added to the picker. Checked as Japanese and Korean (all keys, placeholders, patterns,
      data names). Claude added the texts made after the parts and fixed: the "Seriously …" template (a whole
      sentence sits inside it), "National Insurance", "Economía: …". Lookup: `I18n.hasName` (a name the language
      lists as it is, e.g. "Barista") and ranks before such names ("Barista principal"); the audit and the tests
      count those as translated, and the "English left" test now looks for the source's own English words (works
      for Latin-script languages). CSS: long table headers may break (`table.cmp th`), tighter Spanish padding.
      Checked in every tab at 1366 px and 360 px: no overflow.
    - **GitHub clean-up (owner, Nov 23 2026: "work files only"):** no longer on GitHub, kept on this laptop and in
      `.gitignore`: `translations/` (ChatGPT parts and English source parts), `docs/design/` (mock-ups) and `.claude/`
      (incl. `launch.json`; `docs/NEW_LAPTOP.md` says how to recreate it). Developer files (CLAUDE.md, docs, tests,
      tools, the Play a Life design package) stay so work can continue on another laptop. Earlier commits still
      hold the removed files (the repository is private).
    - **Language picker at the top right of the setup screen (owner, Nov 23 2026):** moved from the bottom button row
      into a header row beside the title (`.set-head`, a teal "🌐" pill). Found on the phone check: the phone's bottom
      panel (layer 30) covered dialogs (layer 20); dialogs are now layer 35 (below the report, 40) and the error
      banner 50.
    - For the native-speaker review: some PL-13 life-moment texts use 他 as a general "they" (common, but
      a reviewer may prefer 其 / TA); the new texts use 其 / 此人.
  - Owner requests, Nov 14 2026 (after PL-12):
    - **Planned for tomorrow:** a list of queued requests, each with Cancel (`Player.cancel`, journaled
      `cmd.cancelled`). `Player.describe` words every kind (`act.<KIND>`, English and Chinese; a test checks all
      kinds). It warns when the plan is over 8 hours.
    - **Bug: folded sections and dropdowns closed at once.** The tab is redrawn every 0.2 s. It now:
      - keeps `<details data-keep>` open (read from the page before each redraw);
      - skips redrawing while a list or text box is in use;
      - skips identical redraws;
      - remembers typed numbers.
    - **Choose shares:** `BUY_STOCK` / `SELL_STOCK` take `{ tk, shares }`, where `tk` is `'idx'` for the index
      fund. Buying costs shares x price / 0.995 (the fee included) through `Finance.buy`; selling goes through
      `Finance.sell`. Asking to sell more than you hold sells them all. Money tab: a "Shares and the index fund"
      section with price, 1-month change, holding, a number box and Buy / Sell / sell all. Tests:
      `playControlsTests` (6). Full suite 522/522.
    - **My life redesign: three options, waiting for the owner's choice.** Pictures and mockups are in
      `docs/design/`:
      - A: Life hub (tiles in the side panel, drill-down pages);
      - B: Day planner (a drawer under the map with an 8-hour timeline and an activity list);
      - C: Life story view (a full-screen story with "Live on until something happens").
      Build only after the owner picks one.
  - **Owner's plan (approved Nov 14):** view A (hub) is the default; B (planner) and C (story) are switchable
    views. Work is done one step at a time.
    - **Step 1 done** (`js/sim/player-flow.js`, rules only):
      - **Plans that can happen:** `Player.check(w, kind, args)` uses the next day's rules (alive, here, age,
        waiting period, away on a trip, already planned, the handler's own check) plus time (8 h minus what
        is planned) and money (cash minus the cost of the other plans; `Player.costOf`).
        `Player.plan` queues only what passes; `Player.whyNot` gives the reason in words (`plan.*`).
        `Player.choose` refuses an impossible choice and keeps the decision open. `Player.request` itself stays
        permissive: the API and tests still work, and everything is re-checked when it runs.
      - **Two kinds of decisions:** `Player.IMPORTANT` (51 of 74 events, imp 2) and everyday (imp 1).
        `Player.urgent(w)` gives the important decision waiting.
      - **At fast speeds the character decides:** when `w.player.autoMinor` is set (by the UI), everyday
        decisions are settled by the character through `Player.AFTER` hooks at the end of each day.
        - `Player.autoChoice` scores each choice from personality, charisma, wish for family, stress, health
          and money, and picks softly on the player's dice. It never chooses an affair, a separation,
          resigning, closing or selling a business, retiring or dropping out.
        - The journal records it: `evt.auto` "{name} decided: ... (careful with money)".
        - `Player.autoDecide` is also what "Let them decide" will use.
      - **Life moments:** `Player.DAILY` compares a snapshot of the life each day and records moments
        (`w.player.moments`, journal kind 'moment'). Big: born, school, school done, graduated, first job,
        together, married, child, grandchild, business, elected, retired, lost, jackpot. Small: new job,
        promoted, home, birthday (a year in review).
      - **Life goals:** `SET_GOAL` picks from the engine's own goals (`Player.goals`).
      - **Mood:** `Player.mood(w, p)` gives a line from the person's real state and recent moments.
      - Tests: `playFlowTests` (10).
    - **Step 2 done (view A, the default; `js/ui/player-ui.js`, `js/main.js`):**
      - **Layout:** a Hub / Planner / Story switcher (B and C disabled until built; remembered as
        `les-life-view`); a character card (portrait, mood line, health/happiness/stress rings, cash) and a
        life goal you can change; decisions with important ones first (★, gold, "Let {name} decide" =
        `Player.autoDecide`). Each choice that cannot happen tomorrow is greyed with its reason.
      - **Tomorrow:** an 8-hour bar coloured by area, with chips that cancel (✕) and the total cost.
      - **Six area tiles** (status, plus a dot when something is worth doing) open their own page with Back.
        Then the latest 3 journal lines with the full story folded, then settings.
      - **Buttons:** every one goes through one map (`ACTIONS`): `Player.check` greys out what cannot
        happen (title = reason; a click explains it); clicks use `Player.plan`.
      - **Clock:**
        - The UI sets `w.player.autoMinor` (setting `les-life-auto`, on by default, at 1 day/s and
          faster) and `w.player.stopOn`.
        - The engine raises `w.pauseRequested` ('life' for decisions, 'moment' for big moments; any town of
          a region; `app.pauseReason`).
        - `app.setSpeed` / `togglePause` / "+1 day" refuse while an important decision waits
          (`UI.lifeBlocked` shows it and flashes the card).
        - Big moments: speed 1×, a card with the portrait and the bell sound, "Back to your speed in 10 s"
          unless the player clicks or types (Continue restores it). Small moments are toasts. Several
          moments queue.
      - The old "Pause on new decisions" setting is replaced.
    - **Step 3 done (view C, the life story; `js/ui/life-story.js`):**
      - **Where it shows:** it covers the map area when the player picks Story (the side panel keeps the hub
        and the town's other tabs). "Town view" (or the town plan in the left column) goes back to the map;
        a gold "Back to {name}'s story" button returns.
      - **Left column:** a big portrait, mood, four rings (energy too), the people who matter (partner,
        children, parents, grandchildren with real portraits; click to select them), money, life goal, and
        the town plan (`RegionMap.drawTown`).
      - **Middle:** decisions now, tomorrow's plan, then the story of this life grouped by age (journal lines
        with icons; moments in gold).
      - **Dock:** "Live on until something happens" (Story speed; the clock stops by itself at the next
        important decision or big moment) and "+ Do something": a sheet with Suggested first (real requests
        that pass `Player.check`, from the person's situation), then each area's page.
      - **Shared parts:** the same pieces and click handler as the hub (`UI._life`); share buttons read the
        number box in their own row.
      - **A life remembered:** a card at the top of the succession view in every view: dates, cause, partner,
        children and grandchildren, highest qualification, worth on the last day (`w.player.ended.nw`), and
        the life's big moments.
    - **Step 4 done (view B, the day planner; `js/ui/life-planner.js`):**
      - **Where it shows:** a drawer over the bottom of the map (fold it with the gold tab).
      - **Left:** a small portrait, mood, four bars, and the decisions.
      - **Middle:** tomorrow as an 8-hour track. One block per request, sized by its hours, coloured by area,
        with ✕ and who decides; the money tomorrow and the cash after; the hours left; "Clear the plan".
      - **Right:** everything the person can do now (`catalogue`: work, money, love, health, learn,
        community; children: care, effort, clubs, schools, friends), filtered by area and by a search box
        (filters in place). Each item shows its time, cost, note (pay, capital, rent), admission chance and
        who decides; what cannot happen tomorrow is greyed with the reason.
      - **Narrow screens:** the left column hides below 1100 px wide; a single column below 700 px.
    - **Step 5 done (measured):** six 20-year lives at Story speed with the stop rules on (every decision
      answered at once):
      - important decisions: about 2 a year for adults, 1.8 to 2.2 from birth or childhood, 1.1 for seniors;
      - big moments: about 0.2 a year;
      - at Story speed (73 s a year) that is a stop about every 35 to 40 s; left as is.
      - Bug found by the measurement and fixed: the exam-tuition choices (TE-003, TE-038) pointed to a target
        that did not exist (`club_tuition`; tuition was added to the clubs after their targets were made). A
        test now checks that every choice has a real target.
  - Sources for the plan: ONS LTIM YE Dec 2024 (+345k revised) and long-term assumption +340k/yr; Census Vintage
    2024 (+2.8M) and projections (~0.9M/yr); DOSM CPE 2024/2026; NBS 2024 communique.

- [ ] C09c optional small gift (sandbox, blueprint 10.4): deferred by the owner; build only if asked.
- [ ] Optional extras from 4.2: tax competition between towns, real map thumbnails for the region view.
- [ ] Expansion 1 deferred item: 'Social butterfly' goal (needs real friendships; `p.friends` only counts socialising).
- [ ] Expansion 1 follow-ups if wanted: firefighters as public-sector posts paid by the treasury (now ordinary
      openings at the police station); a real start date for partnerships (the lasting-love goal counts from when
      it is chosen); US inequality sits slightly lower with the new jobs (0.42-0.44 vs target 0.48).
- [ ] Performance follow-ups if wanted (`docs/PERFORMANCE.md`): run compare/calibration runs in a Web Worker;
      one worker per town for big regions. Engine is linear (~8-10 us per person-day) with a flat profile.
- [x] More names (Nov 2026, rules revision 7): each pack's `namesMore` (12-38 more first names per sex for every
      group, more family names) joins `names` in new worlds through `C.namesFor(w)` / `C.NAMES_ALL`; revisions 1-6
      and older saves keep the original lists, so their fingerprints are unchanged. 500 founders: distinct first
      names MY 101 -> 232, UK 87 -> 181, US 99 -> 221, CN 53 -> 134; most-repeated first name 15-33 -> 7-11 people.
      Sources: JPN/NRD 2025 statements, ONS baby names 2024, MPS name reports, Iban/Kadazan naming references.
      `nameTests` (4).
- [x] Side panel (Nov 2026, UI only): Person tab shows "Town at a glance" once a day has passed (closest to the
      goal, this week's big events, population/jobs trend vs a year ago, "?" toggles the short help; keys now say
      1-7). Person header: icon toolbar (Follow, Compare, Spotlight, Bookmark, Close) + "More" menu (Bookmark
      family, Celebrate, Fate); Esc closes the menu first; focus survives re-renders (`UI.focusKey/restoreFocus`).
      Side panel resizable by its left edge (`#side-grip`, arrows when focused, double-click resets; width in
      localStorage `les-side-width`, CSS `--side-w`, default clamp(430px, 25vw, 560px); phones ignore it).
      Place tab without a selection lists key buildings by group (`UI.keyPlacesHtml`, `UI.showBuilding` selects
      and centres; "All places" goes back). Log charts tick at 1/2/5 x 10^n of the *displayed* currency
      (`logTicks`, `U.moneyScale`); `fmtAxisMoney` prints 2M / 50k. Leaders lists have a strategy colour key.
      Youngest adults sorted by age; Stats no longer promises "Research Mode (later)".
- [x] Pop-ups and small screens (Nov 2026, UI only): toasts moved to `js/ui/toasts.js`. They are cleared when a
      new world starts, a save is loaded or another town opens (`UI.clearToasts`), and a click only selects a person
      in the world the toast came from. Smaller cards in the map's top-left corner, at most 3 (the oldest fades out
      early); same-kind events on the same day share one card ("Had a bag snatched — 5 cases today"; key = day,
      category and wording without names/numbers). Under 600 px the stack becomes a one-line ticker (newest only).
      Speed bar can shrink and scroll so 🌙/⚡ are reachable at 375 px; at 600-1000 px the top bar keeps two rows
      (no long title, icon-only Report/Save, speed / +1 day / + Person / goal on row 2).
- [x] Pay ceiling for unskilled jobs (Nov 2026, rules revision 6, below).
- [ ] Small: `checkInvariants` reports "P... has no class" if run mid-month (class is set at month end); the app
      only checks at quarter ends, so it is never shown, but the check could skip people not yet classed.
- [x] Performance pass (Nov 2026, `docs/PERFORMANCE.md`): CPU-painted map canvases, double-buffered overview,
      Turbo view (⚡ / T), pump no longer waits on held-back frames. China 2,500: ~12 -> ~27 days/s (~33 Turbo).
- [x] Expansion 1: 23 jobs, research centre, 6 degrees, 9 specialisations, 9 goals, 8 outfits, 9 looks (Nov 2026, below).
- [x] Country shop lots, eateries and scenery (Nov 2026, below).
- [x] Country civic buildings, sport, memorial and lakes/forests (Nov 2026, below). Cinema, bowling and spa
      were judged generic enough to share (the spa's palm already becomes a local tree).
- [x] Blueprint C00-C11 and C07 (all on `main` and pushed; `dev/blueprint-2026-11` holds the same commits).

**Pay ceiling for jobs without qualifications (Nov 2026; rules revision 6, the new default):**
- Problem: offers reached 0.85 x 2.4 = 2.04x base pay, the ablest workers collected them by job-hopping, and four
  promotions of +12% added x1.57: a China rider could earn ~3.2x base (~CNY 17k a month; 1 in 10 riders above
  CNY 12.8k). Real riders rarely pass ~CNY 10-12k.
- Rule (`Labour.offerSpread`, `Labour.promoRaise`, `Labour.unskilled`; jobs with `req: null`, rulesRev >= 6):
  offers 0.95x base x lognormal(sd min(paySd, 0.35)) clamped to 0.5-1.6; promotions +6% (levels and titles kept,
  so 'Top of my profession' stays reachable). Ceiling ~1.9x base. Skilled jobs, Classic and revisions 1-5 unchanged
  (one normal draw per offer either way). Founders' starting jobs use the same rules.
- Measured (400 founders x 30 y x 2 seeds): China rider median x1.17 (CNY 6.4k), p90 x1.60 (CNY 8.8k), max x1.87
  (CNY 10.3k), was x1.14 / x2.33 / x3.15; Malaysia rider p90 RM3.5k, max RM4.3k (was RM5.1k). Four countries
  (300 x 30 y x 2): invariants clean at month end; Gini unchanged within noise; median wage in band everywhere
  (MY RM2,900, UK GBP 2,820-3,070, US $4,350-4,880, CN CNY 5,590-5,780). With the middle offer left at 0.85 the
  median fell 10-18% and the UK and US dropped below their bands. `payTests` (5); `marketTests` now measures
  sales with the firm sizes from before the month-end growth (the share is set from those); the estate cases
  pin rules revision 5 (their seeds need particular households).

**Expansion 1 (Nov 2026, `Idea/Expansion 1/`; rules revision 5, the new default):**
- Gate: everything new is marked `exp: 5` and exists only when `cfg.rulesRev >= 5` (`C.expOn`). Classic (1),
  older saves and revision 4 run exactly as before; `countryTests` pins its stored fingerprints to revision 4.
- Jobs (content.js, every pack): 23 new (`waiter` ... `researchcoord`), titles and pay per country. Pay was
  checked against each pack's existing jobs and trimmed where the design was above them (e.g. Malaysia's
  bus driver RM3,700 -> 2,800, UK hospitality to near the minimum wage, China's lawyer 15,000 -> 11,000);
  no new job pays more than a doctor. How common: `common` (1-10, one scale for every country); `World.jobMix`
  keeps each entry level's (none / vocational / degree) share of openings and lets the new jobs take at most a
  third of it (`World.EXP_SHARE`; half lowered US inequality from ~0.50 to ~0.39). `alt` = fallback workplace
  (`World.sitesFor`); older jobs keep their exact lookup. Firefighters are ordinary openings at the police station.
- Research & Innovation Centre (`researchcentre`, town code 'r'): built on an empty lot at the start when the
  town has two or more (one is kept for growth); otherwise its six jobs use the university or an office.
- Education: six bachelor's courses (`BACH_SCI`, `BACH_CS`, `BACH_ARCH`, `BACH_LAW`, `BACH_PHARM`, `BACH_SOC`)
  as real courses in `C.BACHELORS` (one bachelor's is enough; places and exam bars as for any degree); pharmacy
  is not a medical degree; Computer Science also opens software jobs (`req` may be a list). Fees/months per
  country (UK capped fees; US law is a JD route of 7 years and pharmacy a PharmD of 6). The six vocational and
  three master's subjects are specialisations (`C.SPECS`, `p.specs`, `Labour.giveSpec`): the credential stays
  VOC / MASTER, the subject is picked by a fixed hash (no random stream moves) from the design weights times
  ability fit, master's subjects must follow the first degree, the fee changes by the subject's multiple and a
  matching subject adds 0.05 to the hiring score (`job.pref`). Founders get the new degrees and subjects too.
- Goals (goals.js, `eligible()` added): debt-free living, a lasting love, raise good children, master a skill
  (intelligence or perception, to 9 or the person's ceiling), career stability, rise from poverty (needs a B40
  childhood, `p.clsOrigin`), create opportunities (only owners of firms that really hire staff), live a long
  life (50+), the comeback (only after a recorded bankruptcy; half of bankrupt people rethink their goal).
  Social butterfly deferred (see To do).
- Looks (sprites.js, cast-ui.js): hairstyles 4-9 (curly, buzz cut, ponytail, braids, wavy, side parting) in
  all three views, round spectacles (glasses 3), goatee (beard 4), beanie (hat 5); residents get them by the
  existing fixed rule. Outfits: overalls, security, firefighter, lab coat, apron, business, graduation gown (two
  days after a degree) and wedding clothes (the day partners get together; Malay, Indian and Chinese couples
  wear their community dress); `Ambience.eventOutfit`, presentation only.
- Balance check (300 founders x 30 years x 2 seeds, rev 4 vs rev 5, all four countries): invariants clean;
  new jobs ~30-35% of employment; unemployment a little lower; Malaysia, UK and China Gini about the same;
  US Gini 0.44/0.42 (was 0.51/0.48); unfilled openings back to revision-4 levels with the one-third cap; life
  expectancy unchanged (six seeds: 74.8 vs 74.1; single runs are noisy). `expansionTests` (16 checks).

**Country looks (Nov 2026, presentation only; engine fingerprints and Malaysia's map unchanged):**
- Empty shop lots no longer say SEWA everywhere: the word comes from the pack's `town.signs.SEWA` (UK
  'TO LET' on a white estate-agent board, US 'FOR LEASE', China 'FOR RENT' on a red-and-gold banner) and the
  place card says the same.
- `art.js` country painters: shop lots (`shopUK` Victorian high-street shop with brick upper floor, sash
  windows and a painted shopfront; `shopUS` Main Street storefront with a false-front parapet and awning;
  `shopCN` ground-floor shop under a tiled flat with caged windows, an AC unit, laundry and lanterns),
  the mamak (`cafeUK`, `dinerUS`, `noodleCN`), the hawker centre (`marketUK` glazed market hall,
  `foodhallUS` with food trucks, `foodstreetCN` with lantern strings), the karaoke bar (`pubUK`, `barUS`;
  China keeps the KTV), the town hall's flags (`townFlag`) and the hill scenery (China: karst towers with a
  pavilion; US: a pine bluff with a fire lookout; UK moors already existed).
- Outside Malaysia the business sign is a fascia above the shop window: `LES.Art.shopSignBox()` gives its
  place (y 22, 12 high, 2 lines) and the renderer draws it there (UK and China gold-lined).
- Checked in the browser pane for the UK, US and China (shops empty and let, café/diner/noodle shop, market
  hall/food hall/food street, pub, karst and bluff).
- Second pass: police (UK blue lamp, US flag), China's court (grey stone block with the red emblem), the
  futsal pitch (US rec court and China basketball court via `basketball`; the UK keeps five-a-side), the
  memorial (`memorialCentre`: UK cenotaph, US wall of names and flag, China stele; markers drawn live in
  ambience.js through `LES.Art.memorialMarker()`: UK poppies, US candles, China white chrysanthemums; pack
  descriptions say the same), lakes (UK and US grassy banks, UK rowing boat and ducks, US canoe; China lotus
  pond with a zigzag bridge and pavilion) and forests (UK woods and US preserve with a creek and footbridge,
  US pines and a ranger cabin; China bamboo among camphor trees). Festival lanterns on shops hang below the
  fascia outside Malaysia.

**Blueprint work (Nov 2026, `Idea/LES_*_2026-11-05.md`):** merged into `main` and pushed.
Status: C00-C11 and C07 done (C09c deferred, optional). Rules versions: 1 Classic and older saves, 2 C03, 3 C04b,
4 C06 (today's rules). Owner decision (Nov 2026): no crime or life-expectancy retune; the remaining gaps (UK/US
prisoners, UK crime, Malaysia life expectancy, see C11) are accepted as small.
- C00 baseline on c2a3032 (clean tree apart from the two untracked Idea docs). No Node here: run the harness
  checks in headless Edge (`python tools/edge.py tests.html "<js>"`). Full suite 229/229 (359 s; one earlier
  attempt hung idle in the harness and timed out, not reproduced). Hash, 1500 days, 100 founders: today's rules
  base-1 9b8da9b9, base-2 36736c1e; Classic base-1 d664f679, base-2 05aa1507. Soak 60 years x 2 seeds
  (150 founders): invariants clean every quarter, heap ~45 MB, feed capped at 800, 720 paper issues.
  Bench 10 years x 150 founders: 5.8-6.2 s (hash a4f11506..., same as at 61fe75b; the machine was slower than
  last session's 2.8 s). Old Malaysia save fixture continues identically (countryTests).
  Audit findings still present on HEAD: Spearman without ties (C01), tertiary counts any qualification (C02),
  catastrophe multiplied after the cap (C03), business shares to local heirs only (C04), revenue per current
  person (C05), no admission capacity (C06), twins accepted separately.
- C01 DONE: `LES.Report.rankWithTies` / `R.spearman(xs, ys, minN = 8)` (average ranks for ties, Pearson of ranks,
  non-finite pairs dropped, null for too few pairs or a constant side); report shows n/a, the sample size and
  "association in this simulated town, not cause"; 'self-made' claims replaced by "recorded cash inheritance and
  gifts as a share of tracked lifetime receipts (inherited business stakes are not counted)"; the award is
  "Richest with little recorded inheritance". Report-text fingerprints re-recorded (old values kept in the test
  comment); engine fingerprints unchanged. `reportStatsTests` (8 checks); 237/237 pass. Next: C02.
- C02 DONE: `LES.Calibration.eduLevel(p)` = highest credential as ISCED (none 0, VOC = pack `education.vocIsced`:
  Malaysia SKM certificate 4, UK Level 3 Diploma 4, US associate degree 5, China dazhuan 5; bachelor's 6, MED and
  master's 7); the `tertiary` measure counts adults 25-64 once at level 5+, with `tertiaryHits/tertiaryN` and
  NaN below `Cal.MIN_EDU_N` (20). Report's official-figures table shows the source of every target and n of N
  for tertiary. Malaysia's target source now says it is the labour force with diplomas, which the sim lacks.
  No behaviour change (fingerprints identical). `eduLevelTests` (5); 242/242 pass. Not re-measured over 80 years
  (no tuning in this card): the old 74%/64%/72%/56% figures counted vocational-only people too. Next: C03.
- C03 DONE: `A.catProb(cfg, gap, risk)` caps the chance of a catastrophe after a failed risky task AFTER the risk
  multiplier (`clamp((catBase + catGap x gap^2) x RISK_MULT, min(catBase, cap), cap)`, non-finite -> cap);
  `A.taskOdds` gives success, catastrophe-if-failed and overall catastrophe (= failure x conditional) for
  explanations. Versioned by the new cfg `rulesRev` (DEFAULTS and today's rules 2; Classic 1;
  `LES.upgradeConfig` sets 1 for older saves; no setup-screen field). Validator: catCap 0-1, 0 <= catBase <= catCap,
  catGap >= 0. At default settings the old rule never exceeded the cap (96,898 risky failures over 2 x 1,500 days
  + 30 years: highest 0.0151, none changed), so all fingerprints and C00 hashes are identical; it differed only
  for heavy work with a gap above ~3.7 or custom catGap/catCap. `catCapTests` (6); 248/248 pass. Next: C04a
  (estate design checkpoint: present the design before coding).
- C04a DESIGN (awaiting owner approval; no code yet). Verified on HEAD: `Fa.settleEstate` (family.js) liquidates
  investments, EPF and trust, pays study debt only, taxes CASH only, splits cash equally (sen remainder by heir id;
  away heirs via ABROAD: a sister-town mirror or `h.away.wealth`), then gives business shares to LOCAL heirs only.
  Reproduced: a 60% owner whose children all live away -> the other owner went 40% -> 100% for free (RM102k of
  stake); the children got nothing. A sole owner with no local heir -> the firm is closed. US medical debt is left
  on the dead person (dropped, not written off). Idempotent today only through `World.die`'s alive guard.
  Decision: cash-settlement with equalisation (blueprint alternative B), not portable cross-town ownership (A
  would need owner references through distribute, sale, closure, migration, return moves and cross-town deaths).
  Under a new `rulesRev` 3 (Classic and older saves keep the current code):
  1. Value the estate: cash after liquidation + Sum(stake x b.equity). Debts: study, then medical where the pack has
     it; unpaid -> `L.writeOffs`. Tax base = net estate incl. equity (pack relief, e.g. UK business relief, if
     approved); tax funded from cash first, then by selling part of the stake to the outside investor.
  2. Entitlement q = net / heirs (integer sen). Remote heirs get estate cash first; any shortfall is met by selling
     that slice of the stake to an outside investor at the price below, paid via the existing ABROAD route. Local
     heirs share the remaining cash and stake so each gets q (fractions exact to 1e-9).
  3. Outside investor = new `b.outsideShare` (default 0): `F.distribute` pays its part to MARKET; managers stay local;
     new invariant: sum(local shares) + outsideShare = 1 for every open firm.
  4. No heirs: cash to ESTATE (as now); the stake goes to the outside investor (other owners unchanged); a sole-owner
     firm with no heirs is sold with `F.sellBiz` (proceeds to ESTATE) instead of closed.
  5. `p.estateSettled` flag + one `w.estates` record per death: cash, equity value and stake per heir, tax, debts.
  Tests E-01..E-12 (blueprint 4.7) as fixtures in a new `estateTests`. Changed: family.js settleEstate (rev 3
  branch), finance.js distribute + invariant, world.js checkInvariants; save field `b.outsideShare`.
  Open policy questions for the owner: buyout price (recommend full valuation; the migration buyout uses 70%);
  equity in the tax base (recommend yes, UK with its business relief); medical debt from the estate (recommend
  yes, US); spouse share (recommend none, as now).
- C04b DONE (design approved as recommended): `Fa.settleEstateV3` when `cfg.rulesRev >= 3` (DEFAULTS and today's
  rules 3; Classic 1; older saves 1). Debts study then medical, unpaid written off; stakes valued at `b.equity`;
  tax on cash + stakes above the allowance (UK `tax.estateBusinessRelief`: first GBP1M exempt, half taxed above),
  funded from cash then stake slices sold to the outside investor at full valuation; each child gets
  floor(net / heirs): children away paid in cash (sister town via ABROAD), children in town share the rest of the
  cash and the stakes; no children: cash to ESTATE, stakes to the investor, a firm with no resident owner left is
  sold by the estate. `b.outsideShare` (investor's fraction): `F.distribute` pays it to MARKET first (all of it when
  the investor owns everything), migration buyouts keep it, invariant: residents' shares + outsideShare = 1.
  `p.estateSettled` makes settlement one-off; rev-3 records hold cash (measured from the account, checked
  exactly), equity, stakes, tax and debts (value checked within rounding). Spouse: no share (game rule kept).
  Tests: `estateTests` E-01..E-12 (E-01 fixture: RM92k tax, RM156k value per child within 1 sen, investor holds
  48/900 of the firm); full suite 264/264. Fingerprints unchanged (no stake, tax or medical-debt estates in the short fixed runs);
  60-year soaks for Malaysia, US and UK clean every quarter (460 estates: 29 with stakes, 2 taxed, 7 write-offs).
  Fixed on the way: a payout when the investor owned 100% divided by zero. Known limits: the minority buyout
  when someone moves away still pays 70% of value (unchanged); the report's inheritance share still counts cash
  only (stakes are now in the estate records and the log line). Next: C05.
- C05 DONE (reporting only, no rule changes, fingerprints identical): `Cal.DEFS` is the metric-definition map
  (num, den, obs, minN, comparable, note); `Cal.TARGETS` carries it; the calibration table prints notes for
  non-comparable measures and the report's official table flags them. Revenue: `g.revBase` stores each month's
  [residents, price] next to `revHist`; `Cal.revenuePerPerson` averages revenue_m / (residents_m x price_m) over
  12 months (older saves: last-month fallback marked approximate). TFR is now the period TFR from age-specific
  rates over 10 years (`Cal.periodTfr`, min 30 births); completed family size of women 45+ is `completedFert`
  (shown, not a target). Crime rows: `prison` = sentenced prisoners only, `custody` = police lock-up (remand),
  rehab apart. 'Unemployment' is labelled 'Not working, share of eligible adults' (not the labour-force
  definition: no search/availability test). Clearance = arrests per crime (not comparable). Low samples -> NaN
  (medWage 20, Gini 20 households, clearance 30 crimes). A single small town rarely has 30 births in 10 years, so
  `Cal.table` pools births and exposure over seeds (`Cal.pooledTfr`, `r.tfrParts`). 80 years x 3 seeds: Malaysia
  period TFR 1.54 (target 1.6; completed 1.37), revenue RM577, tertiary 47% (degrees only, target 29%); China
  revenue ¥3,170 (barely changed: real growth, not the old denominator), tertiary 53% (20%). Next: C06.
- C06 DONE (rules revision 4; Classic and older saves keep the old code, rev 3 reproduces the previous fingerprint).
  Measured first (Malaysia, 80 years): founders started at 16% degrees but reached 44% within 20 years because
  adults kept enrolling (58% of applications accepted, nearly all graduate). Now: (1) founders' credentials by
  age group from pack `education.founders` ([below age, degree share, vocational share]; approximate, not
  official), ability-weighted (exp(0.45 x (INT - 5)) / 1.35); (2) `L.places`: yearly credits per course group =
  pack `education.places` x an average one-year 18-24 cohort, capped at two years' worth; under-25s first
  (older applicants need a spare place; master's not restricted by age); a rejected or placeless applicant waits
  for next year's round; (3) pack `education.admitBar` (MY 1, UK -0.5, US 0, CN 1; was 1 everywhere). Exempt:
  scenarios with `noEduPlaces` (Born Equal, Education Ban, Five Clans, Aristocracy vs Meritocracy).
  80 years x 3 seeds: tertiary 25-64 MY 22% (29% incl. diplomas, which the sim lacks), UK 33% (52%, warn),
  US 43% (51%), CN 34% (20%; the town is young and today's intake is high, the target is the whole 25-64 stock).
  Other measures in band except: more crime and prisoners with fewer graduates (education lowers the pull of
  crime in crime.js): UK prisoners 273 (142), US 995 (540), MY 306 (256) -> crime tuning needs a re-run (C11);
  MY life expectancy 71.6 (75.3, warn). China period TFR n/a (under 30 births pooled). `eduPlacesTests` (9),
  TC-009 given a place; 282/282 pass. Next: C07 (optional) or C08 (town name).
- C08 DONE (labels only; engine fingerprints unchanged): `LES.cleanTownName` (NFC, control/invisible characters
  removed, spaces collapsed, 1-40 code points), `LES.setTownName(w, name)` ('' = default) and `LES.townName` now
  prefers `w.displayName`, then the region's name, then `cfg.townName` (new optional setting 'Town name' in
  Advanced -> Town & map; in a region it names the first town), then the country default. Click the town name in
  the top bar to rename (`app.renameTown`). Region UI, cross-town logs, gang chapters, the region map and report use
  the display name; unescaped uses fixed (welcome card, 'living outside'). Policy: past log lines and newspaper
  issues keep the name of their day; the newspaper's title is the country pack's. Report-text fingerprints
  re-recorded (a 'Town name' settings row). `townNameTests` (8): rename on day 100 -> identical `w.hash()` on day
  1,000, save/load, escaping, Unicode, region. 290/290 pass. Next: C07 (optional), C09a.
- C09a DONE: `js/ui/spectator.js` (`LES.Spectator`): Spotlight (dims the map around one person), Bookmark person or
  family (partner, parents, children; ribbons on the map; Leaders -> Bookmarks list; saved in localStorage per
  country + seed, never in the world or save), Celebrate (confetti from a fixed pattern, no random numbers). Follow
  is the renderer's existing camera follow. Drawn from `Renderer.drawLabels` (read only); buttons on the person
  card (`app.action` spotlight / bookmark / bookmarkFamily / celebrate). `spectatorTests` (3): 1,000 actions with
  drawing during a 3,000-day run leave `w.hash()` and `stableHash()` identical to an untouched twin. 293/293 pass.
  Next: C09b (Sandbox Fate; C04b is done) or C07.
- C09b DONE: `js/sim/god.js` (`LES.God`), the only state-changing God Mode action. Person card -> 'Fate…' ->
  confirmation window (`app.askFate`: age, town, partner, shares, children in care / sole carer, heirs, business
  run, job; 'Save a copy first'). `God.requestFate(w, id)` resolves a sister-town resident to that town
  (`Region.where`), refuses the dead, people abroad and a second pending request, and queues an immutable command
  `{ id, kind:'FATE', target, requestedDay, status }` in `w.intervention.pending`. `World.step` calls `God.apply`
  at the start of the day (before `refreshLiving`, never mid-loop): each target is re-checked (dead / moved away ->
  `skipped` with a reason), else `p.fate = id` and the normal `w.die(p, 'Fate (sandbox intervention)')` runs
  (job, partner, guardians, `settleEstate`, business succession; nothing is spliced or settled by hand). Commands
  move to `w.intervention.events` (last 200) and `modified` marks the world Sandbox: the report shows a banner,
  `Calibration.measure` sets `intervened` and leaves Fate deaths out of life expectancy (exposure still counted).
  The state is plain world data, so pending commands survive save/load and run once. Worlds never touched have no
  `w.intervention`: fingerprints unchanged. `fateTests` (11): owner/parent with heirs (one estate record, every
  living child an heir, family links kept), duplicate and dead-target refusals, sole carer -> guardian or welfare,
  died-before-execution skipped, save with Fate pending == unsaved twin (`stableHash`), report/statistics label,
  sister-town resident. Limits: no undo; a Fate'd person's partner inherits nothing (existing estate rule: children
  only); the intervention log is not shown as its own list (the feed and the person's life log carry it).
  The report banner is joined to the line before it so untouched reports read byte-for-byte as before.
  304/304 pass. Next: C09c (optional gift, deferred) or C07.
- C10 DONE (wording and display only; engine fingerprints unchanged). Compare (`js/ui/compare.js`): header rows
  for country, rules (`CMP.rulesName`: scenario / preset / custom) with rules version, years, adults (sample size)
  and 'Changed by you (God Mode Fate)'; `CMP.note`: a same-seed world comparison is not a matched experiment
  (draws diverge once rules differ; one pair cannot prove a cause), plus warnings for different countries
  (currencies), < 20 years, < 100 adults, sandbox. Blank results say 'insufficient data (under 10 years)'; no
  winner says 'nobody yet' while running. Report: a 'How to read this' paragraph first in 'Why it turned out this
  way' (N adults 30+, years, correlation is not cause, rules are assumptions, 'too few people' under 30, sandbox);
  softened claims (strategy groups self-select; graduates also have more ability and family money; groups under 5
  too small; 'recorded lucky break'; 'richer adults were (not much) happier' instead of what money 'bought');
  previous-run comparison notes that chance also differs. Person card: 'What shaped their wealth'
  (`Report.wealthStory`: start, strongest inherited potential with rank among adults, receipts by source,
  education and businesses, recorded luck; read-only, with a not-a-cause note). C09b follow-up:
  `w.intervention.applied` counts every Fate (the event log keeps 200). Report-text fingerprints re-recorded
  (old values in the test comment). `explainTests` (8). 312/312 pass.
- C11 DONE (release verification, Nov 2026, on the target laptop: Ryzen 5 8645HS, 16 GB, RTX 4050, Windows
  Balanced power plan, headless Edge 156 without GPU, so map drawing is NOT measured). Fix found: calibration
  runs (`tools/calibration.html`, `headless.js calib`) built `{ country: 'uk' }` worlds on Malaysia's DEFAULTS
  (mortMult 1.9, outside market, inflation range), unlike the setup screen, which applies the pack's defaults.
  New `Calibration.config(extra)` applies them in both tools (measurement only; games and fingerprints unchanged;
  Malaysia's defaults equal DEFAULTS). Earlier non-Malaysia calibration numbers taken with the browser tool
  should be read with this in mind.
  Calibration, 3 seeds x 80 years, 150 founders, realistic crime, laws fixed (in band unless listed):
  MY life expectancy 71.6 (75.3, warn), prisoners 306 (256); UK crime 3,288 (2,000, warn), prisoners 273 (142,
  off), tertiary 33% (52%, warn: UK short-cycle ISCED 5 courses are not modelled); US prisoners 995 (540, off);
  CN tertiary 34% (20%, off: a young town against the whole 25-64 stock), drug users 125 (64, warn), prisoners 194
  (120, warn), revenue ¥2,981 (¥2,000, warn: the town collects taxes of several levels of government), period TFR
  n/a (under 30 births; completed 1.06). Decisions for the owner (rule changes, not made here): (1) UK/US prison
  and UK crime were already high after C06 (fewer graduates); a per-pack `crimeTuning` retune (sentencing share or
  length) should first be confirmed at 500 founders x 5 seeds, since 273 per 100k is about one prisoner in a
  town of 300; (2) Malaysia's mortMult 1.9 now gives 71.6 years (illness at 45-64 and 'natural causes'): a retune
  towards ~1.5 changes today's-rules fingerprints, so it needs approval and a rulesRev note.
  Benchmarks (simulated days per second, step p50/p99/max in ms; heap from performance.memory is quantised in
  headless Edge and not usable): 100 founders x 30 y x 3 seeds 1,665-2,318 d/s (median 1,799), 0.3-0.5/1.6/9;
  500 x 20 y x 2 seeds 265-293 d/s, 3.1-3.4/8.7/17; 1,000 x 10 y 125 d/s, 7.6/16.9/26; 3-town region (280) x 20 y
  495 d/s; compare run of a 30-year world 12.5 s; report 10-55 ms; save 7 MB (100 founders, 30 y) to 24 MB
  (120-year archive) and 32-41 MB (1,000 founders, 20 y / 3 towns of 1,000), save+load under 0.5 s. RAM of all
  headless Edge processes over 1,000 founders x 20 y then 3 towns x 1,000 x 20 y: median 1.3 GB, peak 1.5 GB.
  Soak: 120 years (100 founders) with invariants every 5 years clean, 1,440 paper issues (cap 1,500), feed 800;
  population 119 -> 24 at the horizon with Malaysia's TFR ~1.6 and low migration (demography, not a defect).
  Same seed twice (today's rules and Classic): identical `hash()` and `stableHash()`; every save resumed
  identically 30 days later; Classic and Malaysia-pack fingerprints unchanged. Browser (in-app pane): every tab,
  newspaper, report, rename (an HTML-like name shows as text everywhere), Fate confirmation, save and load
  (day, hash, name, sandbox flag, Fate count, rulesRev 4 kept), no console errors. C07 (since done, below) and C09c were deferred: no
  correctness gap (the report's mobility uses lifetime peak wealth, not one month, and already says inherited
  stakes are not receipts; the gift is purely additive). Full suite 313/313.
- C07 DONE (research measure; the live B40/M40/T20 classes and their table unchanged; engine fingerprints
  unchanged). `Society.recordWindows` (from `World.snapshotMonth`, every world incl. Classic; reads only) keeps
  sum/count windows of real household income and wealth: the carer's household at ages 10-15 (`p.mob.o`) and the
  person's own at 30-40 (`p.mob.a`); `full` is false for a window that began before `w.mobSince` (founders, older
  saves): never back-filled. `Society.sustainedMobility(w, minN = 30)`: people past 41 with both full windows
  (>= 36 and 60 months), percentile ranks within birth decades of >= 30 people, Spearman of the ranks, quintile
  matrix, bottom fifth -> top two-fifths, top fifth staying; statuses complete / incomplete / missingOrigin /
  smallCohort. Report: a 'Sustained mobility (research measure)' paragraph, or 'Not measurable yet' with the
  reasons; the inheritance paragraph says gifts, inherited cash, inherited stakes and value gains are four things.
  Finding (not tuned; the card forbids a class penalty): 300 founders x 80 years gave n=44, rank correlation 0.05
  (real countries roughly 0.3-0.5), 56% of the bottom fifth reached the top two-fifths: mobility looks high. If it
  matters, first check education access, start-up capital and market pay-offs (blueprint 6.7). Small towns
  rarely reach 30 records per decade. Report-text fingerprints re-recorded. `mobilityTests` (5). 318/318 pass.
All work is committed and pushed. Latest (Nov 2026): countries stop at Malaysia, the UK (4.5), the United States
(4.6) and China (4.7): the owner skipped UAE, Mexico and South Africa. Phase 6 (section 4.8) step 6.1, the shared
calibration fixes, is done; next is 6.2 (report sections, the town newspaper, compare-with-normal runs), then 6.3. The full suite runs in
headless Edge: `python tools/edge.py tests.html "await LES_TESTS.runAll(), document.getElementById('out').textContent" 900`.
Multiple towns (4.2) is usable: setting, switcher, migration, commuting, shopping, shared
economy, comparison card, save/load. Next, in this order:
1. Finish 4.2: DONE since: town types (`LES.TOWN_TYPES`, settings town1Type-town3Type, district
   mix + `w.jobFreq` job mix), one monsoon for the region (`Region.monsoon`), pandemic spreading
   between towns (`Region.pandemicSpread`), region section in the report. Gang spillover is DONE
   (`Region.gangSpread`, `LES.Crime.foundChapter/wantsToExpand/chapterIn`): an established gang (4+ members,
   RM4k, 2+ years, cannot buy more turf at home) may open a chapter in the sister town with the most young
   jobless people and the thinnest police (5% a month); chapters are ordinary local gangs with the parent's
   name and colour, send 20% of their takings (`g.take` - `g.sent`) home via each ledger's ABROAD account,
   and go independent (`g.formerParent`) when the parent breaks up; members who move keep `p.cr.tie` for
   3 years and may start or join a chapter. Rare by design: in 25-year Lawless test runs, 2 of 3 regions
   saw a chapter. Also fixed: the consistency check now accepts one parent in town when the other stayed
   in a sister town (`xlinks` rel 'parent'). The region overview map is DONE: `js/data/region-map.js`
   (`LES.RegionMap`: pure layout, routes, hit test and the schematic town plan `drawTown`, testable
   without a browser) and `js/render/region-view.js` (`LES.RegionView`: cached plans and countryside,
   live commuters, moves, gang turf, floods, rain, labels placed beside each town, legend). Layout is a
   row for wide views and a staircase otherwise; roads never cross a third town. `app.view` is 'town' or
   'region'; 🗺 Region button in `#town-switch`, scrolling out at the fit limit, Esc/click to return.
   Section 4.2 is now complete apart from optional extras (tax competition between towns, real map
   thumbnails once 4.1 tiles exist). Next: 4.1 performance groundwork.
2. 4.3 terrain is DONE (basic set): varied towns get one extra column (and a row for Bandaraya and
   Metropolis) of scenery blocks: 'k' lake, 'm' hill, 'f' forest reserve (`LES.SCENERY_EXTRA`,
   `planDistricts`, painters in `art.js`). Setting `scenery` both/decor: with both they join
   `town.kinds.park` (venues) and homes next to them get `b.view` (less stress). Grid towns and
   Classic are unchanged. Country hills since done: UK moorland, China karst, US pine bluff (Nov 2026).
3. 4.4 My Cast is DONE (lean version): `js/sim/cast.js` (`LES.Cast.add`), `js/ui/cast-ui.js` (creator with
   sprite preview, roster in localStorage with export/import, "★ My cast" mode in the Leaders tab,
   ★ on leaderboards). Still open: adding cast as founders at setup, partners/families inside the cast,
   more appearance options (glasses, beard, headwear), life-event alerts, a report section.
   UPDATE (Nov 2026): founders at setup (`cfg.cast`, setup picker, `LES.Cast.founders`), households
   (`spec.partner`, `spec.parents`, `LES.Cast.households/addGroup`; a child needs a cast parent 12+ years
   older; the consistency check accepts one parent for cast children), recorded arrivals
   (`cfg.castArrivals` = [{ day, town, specs }], on the region's base cfg in a region; `LES.Cast.due` at the
   start of `World.step` replays them), and looks (`look.glasses/beard/hat/hatColour` in sprites.js;
   residents get them from `LES.Sprites.lookOf`, a fixed rule, presentation only), alerts
   (`UI.castAlerts` in cast-ui.js watches cast members' logs; level in localStorage `les-cast-alerts`:
   major/all/off; sounds via `LES.Audio.onEvent(e, app, true, true)`), the Events "★ Cast" filter, map stars
   and the report's "Your cast" section are DONE: section 4.4 is complete.
   FIXED (owner approved, Nov 2026): a household head whose affordable housing tier equalled the default
   (tier 1) never got a home (`F.reviewTiers` only moved people whose tier changed): ~38 of 100 founders
   had homeId -1 for good, since the original engine. Heads without a home now always get one. This
   changed every history, so the stored Classic fingerprints in `foundationTests` were re-recorded once
   (old values noted there). Also fixed: loading a save re-applied the laws and recalculated everyone's
   monthly costs (`GV.upgrade` -> `applyLaws(w, false)` now), so a loaded world could drift from the saved
   one.
   Calibration (tools/calibration.html, 3 seeds x 80 years) before -> after the fix: Gini 0.67 -> 0.59
   (target 0.39), public revenue per person RM2,739 -> RM1,416 a month (target RM815), median wage
   RM3,734 -> RM3,539 (RM3,000), prisoners 397 -> 305 per 100k (256), index crime 109 -> 93 (170), TFR
   1.49 -> 1.70 (1.6), life expectancy 75.0 -> 73.4 (75.3). Gini and revenue were already off before the
   fix (ROADMAP's "all targets in band" is out of date): a job for the Phase 6 calibration pass.
4. 4.1 chunked static map layer, 4.5 countries, 4.6 polish.

## 2. Done so far
Phases 0-5 are complete (see ROADMAP): foundations, art, varied layouts, society (class,
religion, ethnicity), crime and justice, government and elections, public finance and the
city council, private services, Bank Negara and GLC stocks, nine scenarios, the redesigned
setup screen and tab bar. Latest additions:
- Traffic lights (on avenues and busy routes, cycling N-S / E-W with amber) and roundabouts
  (ordinary four-way crossings) - `LES.junctions` in `js/data/town.js`, painted in
  `js/render/art.js` (`drawJunctions`), lamps per frame in `js/render/renderer.js` (`drawSignals`).
  Vehicles do not yet stop at red lights or drive round roundabouts (possible follow-up:
  make `route()` waypoints at roundabout nodes go round the island, and add a short wait at
  red lights in `posOf`).
- Volume sliders only while hovering the sound button (`js/main.js`).

## 3. Agreed decisions for the next work (from the owner)
1. Order: **multiple towns first**, then terrain, My Cast, countries, then Phase 6 polish.
   (Recommended engineering order inside that: do the performance groundwork of step 4.1 first.)
2. **One town by default**; multiple towns are switched on in settings, **maximum 3 towns** for now.
   A "Remove limits" expert setting may lift the population caps (not the 3-town limit yet).
3. Historical group starting wealth (South Africa, USA): **realistic by default**, shown and
   explained, with an "equal across groups" option. Group differences are never innate.
4. Scenic terrain: **decorative AND functional by default** (lakes/hills act as free outdoor
   venues; homes with a view have slightly higher rent); a setting in Advanced can make it
   purely decorative.

## 4. Next phases: detailed plan

### 4.1 Performance groundwork (do first)
**Map tiles: DONE** (`js/render/tiles.js`, `LES.MapTiles`). The static map is painted in 512 px tiles
on demand (LRU cache capped at 160 MB, tiles on screen never dropped), with a quarter-scale overview
painted directly at that scale a piece per frame (schematic plan from `LES.RegionMap` until done) and
used when zoom < 0.5 or for tiles not painted yet. A changed building (signature diff on
`townVersion`) repaints only the tiles it touches. Art painters take a view (`LES.Art.setView`) and
skip what lies outside; random details come from `LES.Art.prng(tag, a, b)` seeded by what and where
they are (building id, block, road piece, map cell), and window lights are chosen by position, so any
area painted alone matches the whole map (test allows only anti-aliasing noise where a big curve
crosses a tile edge). Metropolis: was 300 MB and ~1 s per rebuild; now ~19 MB overview plus about
2 MB per tile on screen, pieces of ~5-13 ms between frames.
Measured: ~60,000 person-days/s in Node for the Malaysia preset (Classic ~2x faster), so
days/s ~= 60,000 / population. Profile (400 founders): `A.candidates` 21%, `A.liveDay` 18%,
`endOfDay` 7%, `G.pickVenue` 5%, GC 4%. The static map is one canvas
(`renderer.buildStatic`): 8 MB (kampung) to 133 MB (metropolis), rebuilt whole when a
building changes.
- Split the static layer into 512 px chunks, built on demand, LRU-capped (~150 MB), plus a
  1/4-scale overview for zoomed-out views; rebuild only chunks a changed building touches.
Measured with tiles (Edge, GPU): Metropolis town switch 941 ms -> 29 ms, frame zoomed out 9.7 ->
4.9 ms, zoomed in 4.0 -> 3.4 ms, map memory 300 MB -> ~21 MB plus ~2 MB per tile on screen.
- Engine: lazy labels (`A.labelOf`), compact Why records (`WhySlot`) and fixed-shape bias rows
  are already in (commit 3c616df, ~1.5x, results identical). Reusing candidate objects was
  measured SLOWER in Chrome (old objects pointing at new ones cost the garbage collector), so
  skip it. Tried in Nov 2026 and reverted (no measurable gain, results identical): lazy plan
  labels (a PlanStep class), skipping Why records for towns not on screen, fixed-shape tier
  effect rows in endOfDay, caching system venue preferences per day. Engine speed is ~55-70k
  person-days/s in Edge and run-to-run noise on this laptop is ~15% (it slows as it heats up),
  so benchmark old vs new alternating, several rounds. The remaining cost is spread across the
  daily decision (candidates, venue choice, resolve, softmax): further gains need a structural
  change (e.g. reuse the morning's options for the evening slot where nothing changed, needs
  kept in typed arrays, or one Web Worker per town for regions).
- Time-slice stepping: done for 10 days/s and faster (MessageChannel pump in `js/main.js`).
- Nov 2026 pass (`docs/PERFORMANCE.md`): at fast speeds the integrated GPU was the bottleneck (overview repainted
  each season, ~45 ms per frame). Off-screen map canvases are now CPU canvases (`willReadFrequently`), a full
  repaint goes into a second overview swapped in when complete, Turbo view draws ~4 frames/s while the pump runs,
  and the pump continues after 50 ms if the browser holds a frame back. Results identical (hash checked).
- Later, optional: one Web Worker per town for multi-core. Workers cannot load file:// scripts,
  so this needs a generated engine bundle (`tools/bundle.js` concatenating core/data/sim into
  one function whose `toString()` feeds a Blob worker).

### 4.2 Multiple towns ("Region")
**Progress:** increment 1 is DONE (`js/sim/region.js`, tests in `regionTests`): `new LES.Region(baseCfg, [townCfg, ...])`
steps up to 3 Worlds in lockstep; the lead town runs the economy and the shared Bursa
(`w.follower` skips `Market.daily` and `macroYear`; GLC listings only in the lead); leavers may
settle in a sister town (`Region.onLeave` -> `relocate` at month end, money via each ledger's
ABROAD sector, origin record `p.away = { town, id }`, copy has `xlinks`); deaths and
inheritance follow across towns. Increment 2 is DONE: setting "Towns in the region" (Advanced > Town & map, default one town,
extra towns get ~60%/40% of the founders, `LES.makeRegion`), 1,500-founder total limit unless
"Remove population limits", `app.region` stepped by `safeStep`, `app.world` = the town shown,
town switcher in the top bar (`#town-switch`), links to family in other towns on the person
panel, region save/load (`LES.Save` handles a `Region` root). Increment 3 is DONE: commuting (`Region.commuteDay`: private openings that nobody in the town
applied for within 2 days may be re-advertised in a sister town, more often where unemployment
is higher; `p.job.commuteTo` marks commuters, who lose a little energy) and a "Towns in the
region" comparison card at the top of the Stats tab (`UI.regionCard`). Shopping is DONE too: each month every town gets `w.regionDemand`
(0.9-1.1, bigger towns draw neighbours' spending), applied to business demand in `F.bizMonth`.
**Not yet:** region overview map, spillovers (gangs, floods, pandemic via commuters),
town types (district mixes), report section for the region, chunked static map layer.
Architecture: **each town is a full `LES.World`** (own people, ledger, council, laws); a new
`LES.Region` (new file `js/sim/region.js`) owns the towns and a shared national layer and
steps them in lockstep (same day for all, fixed town order). Towns interact through fixed
channels, exchanged at **month end** in a fixed order with a region RNG, so results stay
reproducible. Reasons: no rewrite of the single-town engine, and it allows a worker per town later.
- Setup (Advanced > Town & map, or step 2): "Towns in the region: 1 / 2 / 3" (default 1),
  each with a type and founders. Town types change the district mix (`LES.districtQuota`):
  capital city, industrial, university town, coastal resort, farming kampung.
  Limits: total founders <= 1,500 (warning above 800) unless "Remove limits"; max 3 towns.
- Shared national layer: one economic regime and inflation (run `F.macroYear` once and copy),
  one Bank Negara OPR, one Bursa (share `w.mkt` between towns and run `M.daily` once per day;
  `townHold` summed), national tax rules. Each town keeps its own council, laws and elections.
- Channels:
  1. Migration between towns: households compare jobs, wages, rent, crime, schools and family
     ties (reuse `js/sim/migration.js` push/pull). Transfer = mark the person in the origin as
     moved (`p.away = { town, id }`, stopping their off-screen life there), create the copy in the
     destination (same name, look, attributes, quals, personality, money moved via each ledger's
     ABROAD sector), keep cross-town family links as `{ town, id }` for the UI; inheritance
     across towns uses the existing "heir abroad" path.
  2. Commuting: post the neighbour's real vacancies as commuter jobs (like the existing city
     jobs, `commute: true`), with a stress/time cost.
  3. Shopping: a share of each town's consumer spending lifts business demand in the bigger
     neighbour (`w.boost.biz`-style multiplier per town).
  4. Spillovers: gangs extending turf, floods on a shared river, the Pandemic spreading via
     commuters, tax competition (low assessment tax attracts businesses and migrants).
- Rendering: detailed view of the selected town only (current renderer), and a Region view
  (cached 1/4-scale thumbnails of each town on one canvas, countryside, highway and rail,
  dots for commuters). A town switcher in the top bar; the UI tabs show the selected town;
  a Region tab compares towns (population, jobs, rent, crime, taxes, flows between them).
- Save/load: `LES.Save` encodes one World; add a region wrapper that encodes each town plus
  the region state.
- Tests: region of 2-3 towns runs 20 years with each town's invariants clean, migration and
  commuting happen, same seed -> same region hash, single-town default unchanged (Classic
  fingerprint still passes).

### 4.3 Scenic terrain and bigger maps
Lakes (jetty, boats), hills/mountains (trail, viewpoint), forest reserve with waterfall,
wetland boardwalk, limestone karst (Malaysia); later country sets (moors, mesas, koppies,
dunes). Placed by seeded noise in `LES.planLayout` as non-buildable "scenery blocks":
6-10% of blocks, near edges/river, never the centre, up to 4 blocks each, never cutting road
connectivity (reuse the superblock connectivity check). Enlarge every map size by ~12%
(`LES.MAP_SIZES` cols/rows) so buildable blocks stay the same. Function (default on): free
outdoor venue (jogging, picnics, hiking) and a small rent/prestige premium for homes next to
scenery; Advanced setting "Scenery: decorative and functional / decorative only".

### 4.4 My Cast (custom individuals)
Creator modal with live sprite preview: identity, appearance (add hair styles, headwear,
glasses, beard to `P.makeLook` and `js/render/sprites.js`), abilities and potentials,
personality, strategy, life goal, qualifications, job or business, money, home, relationships
within the cast. Roster in localStorage plus JSON export/import. Add as founders at setup or
mid-run as newcomers by train (record additions in cfg/save so replays match). New "Cast" tab
(watch list incl. starred residents): live status, alerts, map star markers, report section.
Cast members follow the normal rules; flagged with a star on leaderboards.

### 4.5 Countries
**Approved plan (Nov 2026, owner accepted every recommendation):**
- Pack format: `js/data/countries/countries.js` (registry: register/get/validate/use) and one file per
  country (`my.js`, then `uk.js`). `LES.Countries.use(code)` writes the pack's values into the tables
  the engine already reads (C.JOBS, FS.PIT_BANDS, S.RELIGIONS, CO.ROLES, GV.LAWS, Cal.TARGETS,
  C.STOCKS...) when a world is created, so hot paths do not change; `w.country` plus a one-line guard
  at the start of `World.step` re-applies the pack if another world switched it. Engine-only data (ids,
  weights, difficulty, places) stays shared; packs give the national columns per id. Rules are data where
  possible (bands, reliefs, payroll contributions, retirement scheme, property-tax model, welfare model
  'flat' or 'meansTested'); new mechanics only run when a pack switches them on. `cfg.country`
  defaults to 'my'; option values like 'malaysia' become 'national' with a save upgrade.
- 4a steps: (1) Malaysia fingerprints + pre-move save fixture [DONE: `countryTests` in tests.js,
  `js/tests/fixtures.js`]; (2) registry, cfg.country, guard [DONE]; (3) people and content [DONE: content.js keeps engine data, my.js `content` and `town` hold titles, pay, prices, names, ethnic mixes, stocks, building names and descriptions]; (4) taxes, finance, government [DONE: my.js `names`, `tax`, `bank`, `retirement`, `fund`, `gov` (laws, leader titles, council, police per 1,000, service pay), `services`, `notes`; fiscal/labour/finance/government/council/services read them through appliers]; (5) society, festivals, events, calibration [DONE: my.js `society` (religions, religion by ethnicity, who celebrates what, class names, DOSM cut-offs, hardship, nisab, non-Shariah shares, `lawReligion` for the interfaith rule), `calendar` (festivals, fasting month; set up from countries.js), `crime` (reference rates, now `LES.Crime.REF`), `events` (flood, haze), `calibration` (targets; labels and formats stay in calibration.js), `gov.preferredGroups`, `tax.zakatRebate`]; (6) text and keys [DONE: money sign from the pack (`U.setCurrency`, `U.sym()`, `U.cur(amount)` for fixed figures); `LES.Countries.fill` words {cur} {currency} {adj} {country} {goal} in settings, setup cards and scenario texts; pack `settings` overrides keep Malaysia's exact setup wording; option {name} from town/gov tables; `names.lockdown`, `society.classShort/statsOffice/cutsYear`, `notes.revenue/events`, `gov.surplus` steps; 'malaysia' option and law values renamed 'national' (`LES.upgradeConfig` in World and on load, `GV.upgrade` for laws/lawLog/agenda/platforms, save content paths `.malaysia` -> `.national`); the report names the drug policy instead of its key (3 report hashes updated, engine fingerprints unchanged); benchmark: no slowdown against c0bb584 (5 years, 200 founders, 4 alternating rounds)]. Left for 4b: town-picture weather (monsoon/haze months in render/ambience.js), the 'Class (B40/M40/T20)' overlay label (ui/extras.js), the default cast member (sim/cast.js), the tudung look rule (sim/person.js), "Malaysia today" -> "Today's rules" with the country dropdown, art palette.
- 4b UK: England's rules with UK statistics; Universal Credit (taper), Child Benefit, State Pension,
  Pension Credit floor, workplace pension (5% + 3%, market returns, access at 57), student loans (Plan 5),
  council tax bands and business rates, VAT, NI, corporation tax marginal relief, dividend allowance, IHT
  40% above GBP325k, fuel duty as revenue; council posts Director of Finance (Section 151 officer),
  Chief Superintendent, Director of Communities; Mayor default, 4-year terms; Bank Rate; no GLCs, a
  council investment fund; census 2021 groups and religions; UK festivals; UK buildings, moors, canal,
  weather, daylight by latitude and bare winter trees; fictional town Rexbury and Albion Exchange
  (Fernlea Bank, Copperfield Grocers, Brackwater Utilities, Northlight Telecom, Larkspur Pharma,
  Ironvale Energy, Saltmarsh Homes, Wrenfield Tech; check none is real before use).
- Cross-country decisions: goal scaled by median wage and rounded (UK GBP100M); money display from the
  pack through the fast hand-written formatter (keys like goalRM keep their names; check the pixel font
  has the currency sign); calibration: demography and labour in band, crime within twice the band,
  Gini and revenue reported and fixed in Phase 6; measure gross and disposable Gini, compare with each
  statistics office's headline; crime compared on modelled offences from police-recorded counts, each
  country's own clearance definition; institutions (corruption, police effectiveness) as a few sourced
  pack values; UK starts with a mild realistic wealth gap by group (ONS Wealth and Assets Survey) with an
  equal-start option, Malaysia unchanged for now; Classic stays Malaysia-only (picker hidden); country
  dropdown on the main setup page, "Malaysia today" becomes "Today's rules"; one country per region,
  a cast member from another country arrives as an immigrant.
- Testing without Node: `python tools/edge.py tests.html "await LES_TESTS.countryTests(), document.getElementById('out').textContent"`
  (headless Edge via the DevTools protocol; full suite: `LES_TESTS.runAll()` with a 600 s timeout).
  The runner turns off Edge's timer throttling for hidden windows (without it, tests that pause with
  setTimeout stall for minutes after heavy work), closes Edge completely with Browser.close, dismisses
  dialogs, and on a timeout prints the page's call stack and last console lines. Full suite: 190 tests, ~170 s.
- 4b steps: (1) UK pack on the existing mechanics + country dropdown [DONE: `js/data/countries/uk.js` (loaded after
  my.js in every page); ONS/HMRC/BoE/Home Office figures with sources in the file; Census 2021 groups (white, asian,
  black, mixed, other) and religions; Rexbury, Hollinford, Wrayfield; Albion Exchange companies (names searched: no real
  matches); no GLCs. New pack parts used by the engine: `tax.estateAllowance`, `tax.salesTaxRaise`, `tax.priceBase`
  (the sales-tax and fuel laws content prices include), `gov.austerity`, `gov.emergency`, `gangNames`, `demography`
  (fertMult, mortMult for the 'national' rules), `defaults` (applied when the country is picked in setup),
  `events.haze.name`, `celebrates.x.all`; staffing quality is measured against the pack's 'national' option. Setup:
  Country field on the main page (`set-country`); changing it re-opens the form in that country's words with its
  defaults; Classic switches the country back to Malaysia; closing setup re-applies the running world's country.
  The rules preset is now called "Today's rules". Tests: a UK town runs with balanced books; running one alongside
  changes nothing in a Malaysian town; a UK save loads and continues identically.]
  (2) UK rules [DONE, all switched on by pack data so Malaysia runs the old code paths: `tax.ni` (employee 8%/2%,
  employer 15%, collected in `FS.onPay`), `tax.allowanceTaper`, `tax.councilTax` (by housing tier, single-person
  discount, support for UC households) and `tax.businessRates`; `welfare.model: 'meansTested'` runs `ukBenefits` in
  fiscal.js: Universal Credit (cashAid law = standard allowance; couples x1.57, GBP304 a child, housing up to a
  council flat, 55% taper above the work allowance for parents, savings tariff and GBP16k limit, 80% take-up via
  `p.ucTake`), Child Benefit with the GBP60-80k charge, State Pension from 66, Pension Credit floor;
  `welfare.jobLoss` (Malaysia EIS share/cap, UK flat New Style JSA); `education.loans` (Plan 5: the fee is always
  borrowed, 9% of pay above GBP25k, written off after 40 years, `debt.slStart`); `services.charges` (NHS free).
  Tests: `ukTests` (tax, NI, loan, NHS, UC, pension, council tax).]
  (3) UK look and people [DONE: pack `art` (style 'uk': brick shared houses, council blocks, Victorian terraces,
  detached houses, farmland, moorland, a canal with narrowboats, conifers instead of palms, gardens instead of
  sandy yards; trees by season via `LES.Art.setSeason` + `Ambience.season`, the renderer repaints tiles when the
  season changes; daylight `Ambience.sun` from latitude 52.5 with summer time; weather by month with snow;
  heatwave for the haze event; festival clothes, decorations, fireworks and music cues from the pack);
  `town.signs` (map sign words keyed by the Malay text); `content.startWealth` (UK: square root of the ONS Wealth
  and Assets Survey ratios, average unchanged) with the setting `groupWealth` (realistic | equal);
  `content.castDefault`; cast specs record `country`, and a person made in another country arrives as an
  immigrant (`p.bornIn`, group 'other' when needed); the class overlay names the country's classes.]
  (4) UK calibration [DONE: `crimeTuning` (opportunity 5, solve x0.45, 85% community orders, possession prison
  after 4 arrests, sentences x0.5; Malaysia's TUNE0 is all 1/0 so its numbers are unchanged), `demography`
  fertMult 0.42, mortMult 1.1; medWage target is the full-time median. 80 years, 3 seeds: TFR 1.52, life
  expectancy 80.1, median pay GBP3,416, crime 1,667 per 100k, 12% solved, prisoners 99, users 441 all in band;
  unemployment 1% (5%), household income Gini 0.51 (0.38) and revenue GBP3,038 (GBP1,480) are off, the same
  engine-wide drift as Malaysia (Phase 6). Benchmark unchanged against 2846882 (200 founders, 5 years).]
  Still shared with Malaysia (fine for now): engine constants in Year-1 money (similar size in GBP and RM), the
  Chinese temple and gopuram art for the Buddhist centre and mandir, the mosque and church art.
- Owner's new order (Nov 2026): three countries first, UK, USA, China (UAE, Mexico and South Africa later).
  Finish a whole country before pushing, then stop and report.

### 4.6 United States (step 5, approved as recommended Nov 2026: Ohio rules, money scale, $200M goal,
medium health detail, no party names, guns as lethality only, Brightwater / Harlow Junction / Cedar Bend)
- Money scale: `money.scale` (US 1.75; Malaysia/UK 1). A pack writes real money; `LES.Countries.use` activates a
  scaled copy (`K.scaled`, `K.MONEY_PATHS` lists every money field: add new ones there!) so the engine keeps its
  ringgit-sized units; `U.fmtMoney/fmtPrice/U.cur` multiply back (`U.setCurrency(sym, k)`); typed-in amounts
  (goalRM, marketOutsideRM, cast cash) and law amounts (minWage, cashAid, ubi via `GV.policyOf` and the voter
  formulas) are divided by `LES.Countries.scale()`. `{k:10}` in texts = engine thousands shown in local money.
  `K.get(code)` is the raw pack (real money), `K.pack` the active scaled copy.
- `js/data/countries/us.js`: Census groups (white, hispanic, black, asian, other), Pew religions, BLS pay, 2026
  federal brackets + $16,100 standard deduction + 401(k) relief, FICA through `tax.ni` (with `name`/`employerName`),
  `tax.stateBands`/`stateName` (Ohio 2.75% above $26,050) and `tax.localIncome` (2% city tax) in `FS.onPay`,
  sales tax 7.25%, `tax.assessmentName` 'property tax', 21% corporate tax, `tax.credits` (EITC table, CTC) paid in
  `FS.year`; `welfare.model: 'usa'` runs `usBenefits` (Social Security from `p.ssEarn` / `ssInit`, SNAP with the
  3-month rule for adults without children, TANF) and `usHealth` (cover: medicare / medicaid / employer /
  market / none, premiums, children via CHIP or the parent's plan, `p.cover`); `health` pack + `usBill` in
  services.js (deductible, coinsurance, out-of-pocket limit, self-pay discount, unpaid -> `p.debt.medical`);
  `F.debtMonth` collects medical debt (collections `p.medCollect` blocks starting a business, bankruptcy clears
  it) and runs `education.loans.model 'fixed'` (10 years at 6.4%, not cleared by bankruptcy); Pell grants in
  `L.enroll`; 401(k) `retirement.participation` (fixed per person by id hash); `crimeTuning.lethal` (guns);
  `events.tornado`; art style 'us' (trailers, apartments, clapboard houses, ranch homes, temperate trees,
  fields, pumpkins, US flags via `art.flag`), Ohio daylight at 40N with DST.
- Calibration (80 years, 3 seeds, fertMult 0.6, mortMult 1.2): TFR 1.48, life expectancy 78.0, median pay
  $5,808 ($5,420), crime 476 per 100k, 26% solved, 685 prisoners, 611 drug users all in band; Gini 0.56 (warn);
  unemployment 1% and revenue off. Revenue per person is $1,800-2,600 for the first 40 years (one seed), then
  company and dividend taxes from very successful firms push the 80-year average far up (~$11,800): the same
  wealth-concentration drift as the Gini in all three countries (Phase 6). Murders are too rare to measure in
  small towns at the Realistic scale; `lethal: 4` follows the US/Malaysia gap. Benchmark unchanged.

### 4.7 China (step 6, approved as recommended Nov 2026: a central-China city, appointed government with a
5-year review, medium hukou, wealth gap by hukou, the 2025 retirement reform, a ¥200M goal, invented names
Qiaoyun / Fengtang / Shuangmu and the Jade River Exchange; censorship and social credit left out)
- `js/data/countries/cn.js`: money scale 2.3 (ICP price levels), census groups (Han, Zhuang, Hui, Manchu, Uyghur,
  other) written family name first (`content.surnameFirst`, read by `P.name`), CGSS/Pew religions ('other' =
  Taoism & folk religion at the temple), NBS pay, IIT bands 3-45% above ¥60,000 with social insurance and the
  provident fund pre-tax (`retirementRelief`) and ¥24,000 per child; social insurance through `tax.ni` with
  `floor` (60% of the average wage), `employer.to` (300% cap) and `coverage: true`; VAT 13/9/6% inside prices;
  property tax on business premises only; company tax 5%/25%; `federalShare` empty (central-China provinces get
  back more than they send). National laws have one option (set by Beijing); the city sets the minimum wage
  class, hardship aid, police, schools, hospitals, drug policy and so on. Lunisolar festivals (`lunisolar: true`
  with `lo`, the earliest day: Spring Festival on 17 Feb 2026, 6 Feb 2027, 26 Jan 2028, ...), Golden Week.
- `js/sim/china.js` (`LES.China`, system 'china', on for `cfg.country === 'cn'`; no dice, fixed id hashes):
  hukou (`p.hukou` urban / rural / outside: founders by `hukou.mix`, newcomers outside, children a parent's;
  transfer yearly after 5 years of social insurance, a degree or a high-rise home, for the half who want it),
  starting wealth by hukou (`wealthGap`, in `World.makeAdult`), job cover `covered` (public jobs always, others
  by hukou: migrants 40%) -> `job.si`, the earnings record `siMonths/siIdx/siAcct` (`contribute`, founders
  `init`), `retireAge` (2025 reform: +1 month per 4 months, women workers per 2), `minYears` (15 -> 20 from 2030),
  `claim` (basic pension 1% x years x (1 + index) / 2 of the average wage + personal account / divisor; too few
  years: the residents' pension ¥230), `examBar` (vocational track +2.5, migrants +0.5) and the yearly zhongkao
  (`p.zk`, top 55% academic).
- Engine hooks (all gated): `FS.onPay` (coverage, floor, employer cap), `welfare.model 'china'` runs
  `cnBenefits` (pensions, the childcare subsidy ¥300 under 3, migrant school costs, dibao for local hukou) and
  `cnHealth` (employee / resident / residentAway / none, ¥33 a month residents' premium); `health.plans.*.public`
  makes the treasury pay the insured part in `usBill`; unemployment insurance needs `job.si` and lasts 12/18/24
  months (`jobLoss.needsSi`); no civil-service pension in China; labour.js retires covered jobs at `retireAge`;
  `L.enroll` adds `examBar`; `crimeTuning.drugUse` (new, default 1).
- Appointed government (`gov.appointed: { reviewYears, maxTerms }`, government.js): `startCampaign` becomes
  `review` (no campaign, no votes): the province `appoint`s on ability, responsibility, education, rank and
  public experience; at each review (growth of incomes, approval, debt, scandals) the leader is kept, moved on
  (two terms, or promoted) or removed. Records go into `g.elections` with `appointed` (votes 0) and `g.reviews`.
  The Gov't tab, the report and the setup card say "appointed". Hukou, social insurance years, pension and
  zhongkao show on the person's Community card; the Society tab has a by-hukou table.
- Art style 'cn': urban-village houses, older walk-up estates with caged balconies, gated tiled mid-rise estates,
  villas, camphor trees instead of palms, rice paddies kept, lanterns, red flags, Spring Festival fireworks.
- Calibration (80 years, 3 seeds, fertMult 0.34, mortMult 1): TFR 0.94, life expectancy 79.3, crime 226 per 100k,
  47% solved, 78 drug users all in band; median pay ¥7,886 (warn against an approximate ¥6,000: NBS publishes no
  median); prisoners 262 (off), then the final crime tuning (3 seeds x 40 years) gave index ~250, 56% solved, ~177
  prisoners, ~72 users (prisoners and index just above their bands; small towns are noisy). Gini 0.66 and revenue
  (~¥2,200-2,900 a person in the first 12 years, ¥19.7k averaged over 80) show the same wealth-concentration drift
  as the UK and US (Phase 6); unemployment 1% as everywhere. Benchmark: Malaysia 150 founders x 10 years
  2.91-3.01 s new vs 2.91-2.98 s old, identical hashes. 210 tests pass.
- Countries end here (owner, Nov 2026: skip UAE, Mexico and South Africa).

Original notes:
First move everything Malaysia-specific into a country pack (`js/data/countries/my.js`:
currency, prices, wages, taxes in `js/sim/fiscal.js`, welfare, B40/M40/T20 labels, religions and
festivals, names, ethnic mix, stocks, government posts and laws, art palette, calibration
targets) and add a Malaysia fingerprint test so the refactor changes nothing. Then packs for
the UK, USA, China, Mexico, South Africa and UAE (government posts, taxes and distinctive
mechanics are listed in the planning notes: appointed government for China and UAE, hukou,
UAE residency/visa status, Mexico's informal sector and cartels, South Africa's unemployment,
grants and load-shedding, US medical debt). Use fictional towns, exchanges and companies.
Verify current figures by web search and cite official statistics offices. Currency display via
`Intl.NumberFormat`. Pixel font is Latin-only: signs in English/pinyin/Spanish.

### 4.8 Phase 6 polish (plan approved as recommended, Nov 2026: 6.1 calibration first and pushed alone, then
6.2 report sections, a town newspaper and compare-with-normal runs, then 6.3 extras: Aristocracy vs
Meritocracy, pixel UI icons, a mini-map)
- 6.1 DONE. Cause found: business revenue came from an unlimited outside 'CUSTOMER' pool, so a lucky firm grew to
  its cap (trading up to RM22M a month) in a town of 300; its owner's household then took most income (top 10%
  ~55-60%), company tax made revenue explode, and wages were too alike (Gini ~0.22 early). New setting
  `econModel` ('calibrated' in DEFAULTS and the national preset; 'original' in Classic and, via
  `LES.upgradeConfig`, in saves from before, so Classic fingerprints and old saves are unchanged):
  - Markets: `market: [firms per 1,000 people, outside]` on each content biz type (stall 20/0, workshop 5/0,
    retail 10/0, restaurant 5/0, trading 3/3, tech 2/15, property 2/1) in units of scale0; `F.marketSize`
    (x `F.MARKET_K` x pack `labour.market`); `World.monthClose` sums `w.bizLoad`; `F.bizMonth` sells
    `mf = min(1, market / total)` (inputs fall with sales, `b.marketShare`), and no growth investment above
    saturation. Private services (staff types) are limited by `maxPer` as before.
  - Pay: offers `L.PAY_MID` 0.85 x log-normal `L.paySd()` (0.35; pack `labour.paySd`: US 0.55, China 0.55) in
    `L.dailyMarket` and for founders; people move to the better offers, hence the 0.85.
  - Unemployment: `L.award` gives an opening to an outsider with chance `labour.outsideHire` (Malaysia 0.3, UK
    0.6, US 0.45, China 0.5; `w.stats.vacOutside`). China: people past the retirement age with no job retire.
  - Country retunes for the new economy: UK fertMult 0.57 / mortMult 0.85; US 0.75 / 1.05, `labour.market` 1.6,
    sentence 1.2, drugUse 1.6; China fertMult 0.47, hukou coverage 0.65 / 0.4 / 0.3, `tax.ni.compliance` 0.7
    (pay declared below the real wage), employerCorp 0.04, fund payout 0.02, crime opportunity 0.5 / sentence 0.15 /
    drugUse 0.1. Malaysia's pack is unchanged apart from `labour`.
  - Calibration (3 seeds x 80 years): Malaysia every measure ok (TFR 1.42, e0 74.4, unemployment 2%, pay RM3,215,
    Gini 0.41, revenue RM578, crime 134, prisoners 260, 66% solved). UK all ok but prisoners (207, warn): Gini
    0.39, unemployment 5%, revenue GBP1,400, pay GBP3,053. US every measure ok: Gini 0.43, unemployment 4%,
    revenue $2,283, pay $5,473, prisoners 726. China: Gini 0.44, pay, crime, users, prisoners ok, unemployment 4%
    (warn, it swings 4-8% between runs), revenue ¥3,321 (off): in band for the first 50 years (¥1,650-2,400),
    then the city shrinks (TFR ~0.9, one seed to 101 people) while a few firms and the state fund keep paying.
  - Malaysia fingerprints re-recorded once (old values noted in `countryTests`); the pre-move save still
    continues identically; `marketTests` (6 checks). 216 tests pass. Benchmark: new 2.77-2.91 s vs old
    2.97-3.15 s (fewer businesses).
  - Not done (smaller): graduate share, class mobility; UK prisoners.
- 6.2 DONE: town newspaper (`js/sim/news.js` system 'news' files an issue a month into `w.news.issues`, saved;
  `js/ui/news-ui.js` window from Events → Newspaper; pack `names.newspaper`); comparison runs (`js/ui/compare.js`:
  same seed and length under today's rules, or Classic when already on today's rules; Stats tab and end
  dialog; also in the report); report sections: against official figures (from year 10), work and business,
  each country's own rules, a front page a decade.
- 6.3 DONE: Aristocracy vs Meritocracy scenario (`aristo`, option `aristoMode`), mini-map (`js/ui/minimap.js`),
  pixel icons for the top bar and map buttons (new paths in icons.js). 229 tests pass.
- LEFT: graduates. New calibration measure `tertiary` (adults 25-64 with a diploma or degree) is far too high:
  Malaysia 74% (29%), UK 64% (52%), US 72% (51%), China 56% (20%). Founders get VOC with 30% chance on top of
  degrees (`World.makeAdult`) and enrolment is easy (`L.enroll` bar): tune both per pack (calibrated only).
  Also class mobility, UK prisoners (207 vs 142), China revenue in old shrinking towns. Benchmark not re-run
  after 6.2/6.3 (presentation only, plus a monthly newspaper filing).

## 5. Useful resources (checked)
- pixelarticons (MIT) already vendored in `js/ui/icons.js` (licence in `docs/licenses/`).
- Faker.js locale name lists (MIT) on raw.githubusercontent.com: a reference for country name tables.
- simplex-noise.js (MIT) if a noise library is wanted for terrain (a small value-noise function works too).
- In the cloud environment only raw.githubusercontent.com was reachable; World Bank API,
  Our World in Data website and Kenney were blocked.
