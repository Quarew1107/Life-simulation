# Fix plan and results for the playtest report of Dec 24 2026

The report asked whether the game is safe to charge money for. This round makes it safer; it adds no store, no accounts and no new
simulation systems. Rules: check each fault before fixing it, no stored fingerprint moves without the owner's yes, every text in all
five languages, nothing is pushed without asking. The owner was away and asked Claude to decide questions 1 to 8; the decisions
are below and can all be changed.

Test counts: `docs/TEST_COUNTS.md`. The one command: `python tools/test.py`.

## Results per batch

### Batch 0: a test gate that can be trusted (commit f277e9c)
| Item | Before | Now |
| --- | --- | --- |
| Maps in Node | 5 of 30 loaded, 1 false fail | all 30 |
| False fails in Node | 6 (screen modules were missing) | 0; groups that need a drawn page are listed by name |
| Checks that depend on the clock | sometimes failed on a busy computer | measured relative to the same computer |
| Commands | several, by hand | `python tools/test.py`: browser, game page, Node, website copy |
| Shipped settings | no long check | `shippedTests`: 10 years, 500 founders, stored hash, same on two runs |
| Counts in documents | 974, 1,001, 1,703 ... | only in `docs/TEST_COUNTS.md` |

### Batch 1: crashes and lost data (52a683a, 012be7e)
| Item | Before | Now |
| --- | --- | --- |
| A company leaves the exchange in a region | crash; the save could not be opened again (my, uk, us, cn; also a natural seed, day 3300) | the shares go in every town, with news; old saves of this kind open |
| A fault while running | the banner came back or vanished; the clock went on | the town stops and says so: save, copy details, back to the autosave, restart |
| Starting or loading over a town | no question | a question after 30 days not saved |
| Imports | no limits | size and number limits, duplicates left out, plain messages |
| A map that does not arrive | waited for ever | 20 seconds, then a message |
| Unknown country, Download inside a downloaded report | crash | message; works |

### Batch 2: the town is kept (84ea04f)
- Autosave in the browser's own storage every minute, on pause and when the page is hidden. Continue on the first page brings back the
  same day, people and buildings, and the next 30 days are the same as without leaving (town, region of three, a life).
- Save files have a version path (`Save.MIGRATE`, `Save.MOVED`); real version-1 files are tested at every run. Newer, too old, missing
  content and damaged files are told apart, in the player's language.
- File names say mode, country, founders, seed and date. Speed, skipping nights and the last settings are remembered.

### Batch 3: fair challenges and money (ca78741)
| Item | Before | Now |
| --- | --- | --- |
| Challenge won by a one-day paper profit | yes, in month 2 to 8 | a fortune counts when held for 12 month-ends |
| Result changed later | "equal" and "lawless" could flip | read from the monthly history: it stays |
| God Mode, yearly choice, own settings | counted as a clean win | marked in the race box, dialog, result card, postcard; other settings make an ordinary town |
| Codes | id and seed, Malaysia only | country, rules version, any seed; old codes still open |
| Pay rises in a played life | without end (50 times the pay) | a ceiling of about twice the market (athletes: 1.5 times what clubs offer) |
| Selling a firm one month old | one good month counted 60 times | a firm under a year sells for its real books |
| Compare | kept 3 of a scenario's settings | keeps none |
| Scenario texts | promised more than happens | a "Good to know" line for Born Equal, Meritocracy, Great Reset, Robot Age and Eternal Life, and how long until an event |

Challenge targets, from measured towns with 500 founders: a millionaire by year 5 (won 2 of 4), small town by year 20 (3 of 7), equal at
twenty under 0.47 (3 of 4; 0.44 to 0.48), lawless under 20% in prison (1 of 3; 19% to 22.5%), 10 million by year 30 (0 of 2, hard),
50 years without a government at happiness 70 (1 town, just at the limit). The last three rest on very few towns.

### Batch 4: the first minutes (0cad62e)
- "Start Bandar Rezeki" is the main button, "Customise the town" the second one, and Play a Life is one press away.
- One question ("... just won the election. Follow?") instead of four tour bubbles; three people to follow; what the race is about.
- A day a second to watch, Story for a life. Waiting for a birth (up to about 300 days) runs fast.
- The town waits while a window is open; Space pauses with the New Year card open.
- The school question: asked once, but "public school" for a child already in one was refused and it stayed open 30 days. Fixed.
- Every year has a headline; people before weather; no story two years running. The report says that it needs a year.

### Batches 5 and 6: the most useful parts (2f8894f)
- Newspaper leads name somebody in at least nine months of ten; alerts for bookmarked people; big moments of a long life are kept; one
  rival a life, who may become the partner; the legacy counts the goal as it stood on the last day.
- Older Safari and Firefox: rounded rectangles, no pattern that stops a file. About this game: version, privacy, credits, delete my data.
  Page icon, preview texts, licences and a README in the website copy. Five life cards without Malaysian words abroad.

### After Batch 6: two gaps closed
- A cast member who moves in before a challenge is won now marks the win, and a very rich one makes it a sandbox town (before: no mark).
- Two questions in the same moment ("Replace this town?" and "Follow ...?"): one was lost and never answered. The later one now
  takes the place and the earlier one is answered. Found by the check of the website copy.
- Keepsake of a life: `js/ui/keepsake.js`, on the page of a life that ended; a file on a computer, the share sheet on a phone.

## Decisions 1 to 8 (made by Claude, Dec 24 2026)
| # | Decision | Why |
| --- | --- | --- |
| 1 | Autosave and Continue first, two towns kept (the latest and the one before); stored so that slots can be added | an accident with "New world" is as likely as a closed tab; saving takes 0.07 to 0.15 s, so once a minute is not felt |
| 2 | Copy details and download, no e-mail; a question only when 30 or more days are unsaved | nothing leaves the computer; no nagging in the first minute |
| 3 | RM100 million stays the legend, the texts say "chases, almost nobody gets there"; the money records are the promise. Exploits closed in the played life | the measured towns reach a few percent of the goal |
| 4 | Marked in challenges first, then on by default for a watched town at up to Story speed; first choice free, cost by town size | a say in the first minutes; a challenge or a played life is not touched |
| 5 | No new limit on pop-ups | measured: about 6 big news a year and 9 for a cast, inside the 12 to 20 the report asks for |
| 6 | No new cards this round; five cards corrected | replacing cards needs the owner to read them |
| 7 | The rival ends with the life (or by becoming the partner); the page at the end of a life names the partner of the last day, and "Save a keepsake" makes a picture of the life. No archive of past lives yet | an heir had a dead stranger as a rival; a partner who was not married was forgotten at death |
| 8 | "Old families" as the default start is NOT done | it changes every new town and moves the stored hash of the shipped settings |

## Waiting for the owner
**These would change ordinary towns and move the stored hash of the shipped settings (golden-2026, 10 years), so nothing was changed:**
1. Young firms valued on one month's profit, for the townspeople too. Tried without keeping it: 563 people become 593, the highest
   fortune ever goes from RM6.1M to RM7.8M; second seed RM9.3M to RM13.0M. So the simple fix does not lower the peaks, and it needs calibration first.
2. A new leader can be charged with money the one before took (`skimNow` is not reset; seen in the code).
3. Old families at the start (decision 8). 4. Debt of towns under about 200 people. 5. Endless gig income, dividends of state
   companies, walking away from a mortgage. 6. Dengue in countries that have none.

**The owner's own (report section 12):** music licence for a paid game (the tracks stay; nothing in the game claims a soundtrack; one
line in `CLAUDE.md` said the music was cleared and is corrected), licence of the code, name, price, wrapper, statistics, demo.

## Not reproduced, or not a fault
- The tour "eating" the speed key 3: the town was already at speed 3. Clipped fan labels: the whole word is visible in all looks
  (the measured box is the round button, not the label).

## Checked and left for later
- If the first town of a region dies out, the region's calendar stops at that day (reproduced by force; needs all its people to die).
- Not started: the third town of a region appearing late, cast arrivals on replay, past-lives archive, session quests, replacing cards,
  Spanish "localidad" (needs a native reader), Malaysian moon calendar, patronymics, minimap and chart descriptions for screen
  readers, a store of slots.
