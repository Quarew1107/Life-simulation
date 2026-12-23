# New interface: build plan (Dec 23 2026)

Status: **approved by the owner on Dec 23 2026, with three colour looks (Heritage house, Evening, High contrast). All 9 steps are built; the final playtest is in docs/playtest/report-2026-12-23-new-ui.md.**

The owner's decisions:
- **C1 (Heritage house) is the default design; C3 (Evening) is a choice the player can switch to.**
- A new game starts with a **random seed**.
- The **hand-designed map is the only street layout**; the player cannot change it.
- When the new look is completely in the game, the **old 2D map and the other designs are removed**.

Designs: `tools/iso-kit/drafts/ui/c1.html` and `c3.html`. Warnings and help texts: section 2 of `docs/NEW_UI_IDEAS.md`.

## Steps

Each step ends with: targeted tests, full suite (0 failed), a look at the real screens, a HANDOFF entry, a local commit. No push without
asking. The game stays playable after every step; screens that are not done yet keep today's look.

| # | Step | Done when |
|---|---|---|
| 1 | **Setup page in C1**, all three pages. Random seed. Short warnings and help lines. Hand-designed map for Mixed towns, and "Street layout" gone from the page. Two fixes: trees abroad drawn five in a row; China's half-English town size | A new player can start all four countries by mouse, keyboard and phone, in five languages |
| 2 | **Setup page in C3**, and the switch: Menu -> Appearance -> Design (Heritage house / Evening). The choice is remembered | Switching changes the page at once and loses nothing that was typed |
| 3 | **Town screen**, both designs: main buttons, date and speed, all sections (People, Town, News, Selected), menus and pop-ups. Long lists open as one tall card | Every button of today is found again (checked against a written list); the town is not covered more than today |
| 4 | **My life**, both designs: areas, plans, decisions, and what happens when your character is indoors or off screen | A whole life can be played in each design |
| 5 | **Character page**: B's mirror between two shelves; barber's shop in C1, dressing room in C3 | A person made on the old page opens and saves unchanged |
| 6 | **Hand-designed maps for the other five town types** (capital, industrial, university, resort, farming; five sizes each = 25 maps), one type at a time | Every type and size has its map and passes `designedMapTests` |
| 7 | **Move the last users of the old pictures** to the new drawings: album, records, people lists, cast creator, the map of several towns | Nothing on screen uses an old picture |
| 8 | **Remove the old 2D map and old pictures** (see below), in a commit of its own | Full suite passes; old saves open; `index.html` still opens directly |
| 9 | **Final playtest** of both designs in the real game: long run, phone size, small laptop, keyboard, old saves | Report in `docs/playtest/` |

## How each decision works

**Random seed.** The setup page fills in a new seed each time it opens, also after a finished game. The player can still type one to play
the same town again. Challenges, share codes and "Compare" keep their fixed seeds. `LES.DEFAULTS.seed` stays as it is, because tests use it.

**One street layout.** Two towns of the same size and type now always have the same streets. The seed still changes the people, their
money, their homes and everything that happens. The "Classic" rules also get the hand-designed map; their rules do not change.
Until step 6 is done, a town type without a map gets the old Varied streets without asking, so no town type is lost meanwhile.
New games will play out differently from old ones with the same seed, because the streets differ.

**What is removed in step 8.**
- The flat 2D town, its rooms and portraits, its button in the View menu, and the old imported pictures (`assets/art`, 3.8 MB).
- The old interface frames.
- Not simply deletable: the 2.5D view uses parts of the old code (`renderer.js`, `room.js`, `sprites.js`, `portrait.js`: camera, clicks,
  who sits where, hair and clothes of each person). Those parts are kept and moved; only the old drawing goes.
- Tests that only check the old drawing are removed with it, each one listed in HANDOFF. Tests of the simulation all stay.

**What stays, hidden.** The old street generators stay in the code, without any button: the stored fingerprints are recorded on their
towns. Old saves carry their own streets inside the file; they open and show in 2.5D with the streets they had.

**No stored fingerprint changes** are expected in any step. If one moves, the work stops and the owner is asked.

**The demo pages** A, B, C and C2 stay in `tools/` (never part of the game), as the owner may come back to them.

## Colour looks (the owner's answer, Dec 23 2026)

Exactly three: **Heritage house** (C1, the default), **Evening** (C3) and **High contrast**. Storybook, Dusk, Daylight, Kampung and Pasar
stay in the Appearance menu until the last screen is rebuilt, and go in step 8 together with the old setup styles in `css/skin.css`,
`css/style.css` and `css/storybook.css` (`.set-*`, `.scn-*`, `.play-card`, `.mode-card`), which nothing uses since step 1.
