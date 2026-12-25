# Fix plan and results for the evening playtest report of Dec 24 2026

Muse tested commit `ce576d9` for five hours. Rules as before: check each fault before fixing it, no stored fingerprint moves, every
text in five languages, no push without the owner. Test counts: `docs/TEST_COUNTS.md`. New checks: `eveningDec24Tests` and, in
`tools/game-checks.js`, `spaceChooses`, `reportWaits`, `autosaveLatest`, `codesAndMarks`, `yearlyAfford`, `phoneTour`, `plaqueStays`.

## Fixed (each one seen first, on the old version)
| No. | Fault | Now |
| --- | --- | --- |
| 1 | Space, pressed to pause, chose the first answer: it could direct the town for good | windows that open by themselves put the keyboard on the window, not on an answer; Enter takes the first answer of a question |
| 3 | A save asked for while another was being written was lost (day 10 kept, day 13 on screen) | the latest day always wins; closing the page writes at once |
| 4 | The town ran on behind the report, keys worked behind it, Tab left it | it waits; nothing behind it hears a key |
| 5 | Phone upright: a first life stood still for ever, its tour hidden behind the panel | the panel folds for the tour; the clock never waits for a card nobody can see |
| 6 | Start at Birth: 302 days at the least, in small towns often 500 to 900 | the days pass ten times faster until the birth (100 a second), without a question on the way, and the text says how long it can take |
| 7 | A challenge code with a long seed in other letters did not open; seeds over 60 letters were cut | every seed works |
| 8 | A very rich cast member: "own settings" in one place, "sandbox" in another | "sandbox" everywhere |
| 9 | The yearly choice when the town can pay for nothing | not asked; asked in the weeks when there is money |
| 10 | "Born Equal" promised equal wealth, some founders own homes | the text says so |
| 11 | The New Year card ran out behind another window | its time waits |
| 12 | After 200 interventions a clean win was marked | the log keeps the first ones |
| 13 | Esc in the stock market window; a new life got fewer choices than a first one | both fixed |
| 14 | "Year 6 of 5"; dates one day later than on the screen; "Rival" after becoming partners; a school rivalry for a 56-year-old | fixed |
| 15 | Phone on its side: buttons under the bars, the life card under the round buttons, the first line of View, decisions cut off | rearranged |
| 16 | Phone upright: no way to the report | Menu, Report |
| 17 | The Start button lost its green after a language change | stays |
| | Languages: doubled "of Malaysia" (ja, ko), "Malasio", China's prices named after the Chinese minority, "lively" crime, credits, one word for town in Spanish (120 texts), an English message when a cast member arrives | corrected |

## Not a fault, or not reproduced
- **Region Continue (2):** passes here in every run. The check gave the page 8 seconds; Muse's computer was overloaded. It now waits up to 40.
- **The stored 10-year town (Batch 0):** the same value here in Node, again and again, and also with the last digit of the maths functions
  changed on purpose. No choice of street layout gives Muse's value. Muse saw it once, on Linux; a second run there would tell more.
- **Challenges and Esc:** closes with real key presses. **No page icon:** there is one, inside `index.html`.

## Left
- Feed repetition and new temptation cards (content the owner should read), a recap when coming back, About on the first page, a short flash of English
  when another language loads, small buttons under 44 px, long-run and real-phone checks, a native reader for each language.
- Everything under "Waiting for the owner" in `docs/PLAYTEST_DEC24_PLAN.md`.
