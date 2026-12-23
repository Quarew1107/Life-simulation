# The rest of the evening retest suggestions: plan (Dec 18 2026)

The owner asked to fix every remaining bug first (done, see HANDOFF), then plan and do the rest. These are the remaining suggestions from report section 7, in build order: highest value first, risky restructures last.

**Same rules as always:**
- one item at a time: tests, then the full suite, then HANDOFF, then a commit;
- push after each block;
- no stored fingerprint moves without asking;
- texts in all 5 languages.

## Block A: Play a Life (the mode's biggest gaps)
| # | Idea (report §7) | What I'll build | Size |
|---|---|---|---|
| A1 | Life goal + legacy (Add 10) | At 16-18 you pick a life goal (rich, famous, big family, athlete, artist, mayor, quiet life). It appears on the life card with progress, and gets a legacy score when the life ends. | medium |
| A2 | Plan buttons grouped (Remove 1) | The 117 plan buttons sorted into about 12 intents (Work, Money, Love, Family, Health, Fun, Pursuits, Home, Town...). One row of intent buttons; each opens its own short list. | medium |
| A3 | Sport + Talent as "Pursuits" (Remove 2) | One Pursuits card that shows your sport or your talent (or both), in the same shape: rating, coach, road to pro, contests. Screen only. | small |
| A4 | Rivalry (Add 15) | One childhood rival, picked when you start school. At milestones (degree, job, house, wedding, first million) a line compares you: "Aisha just bought a house." | small |

## Block B: watching the town
| # | Idea | What I'll build | Size |
|---|---|---|---|
| B1 | Story camera (Add 4) | At fast speeds a big moment slows the game to Story pace for a few seconds: a town record, your cast's wedding or death, a festival evening. The camera flies to it, a caption shows, then the speed comes back. Can be switched off in the View menu. | medium |
| B2 | Overlays easier to find (Add 13) | The map colours (wealth, class, religion, crime) get their own button with a legend. Hovering a building shows its name and who lives or works there. | small |
| B3 | Challenge cards (Add 7) | 6 ready-made challenges in setup ("A resident reaches RM10M by year 30", "50 years with no government"...), each with a win check and a shareable code (seed + settings). | small-medium |
| B4 | What if? (Add 16) | After a run (and in the Lab): "What if?" re-runs the same seed with one setting changed and shows the differences. Compare already does the work. | small |
| B5 | Scenario trackers (Add 14) | Each scenario's own progress line on the race box (automation %, equality drift, clan standings), and "town vs country" next to the calibration figures. | small |
| B6 | First-year guide (Add 17) | Instead of a long tour: 4 small goals in the first year ("Follow a resident", "Find the richest", "Open the report", "Watch a festival"), each ticked off as you do it. | small |

## Block C: sandbox and sharing
| # | Idea | What I'll build | Size |
|---|---|---|---|
| C1 | More God Mode actions (Add 8) | A windfall or a ruin, a cure or an illness, a meeting between two people, a spark of talent. All go through the existing command queue and mark the town "sandbox" like Fate. Normal towns are unchanged. | medium |
| C2 | Your cast's story (Add 9) | A "Your cast" digest (births, marriages, fortunes of the people you made) and a simple family tree with portraits. | medium |
| C3 | Photo / postcard (Add 12) | A camera button saves the map plus the town's headline numbers as a PNG postcard. | small |
| C4 | Director's yearly card (Add 11) | Once a year pick 1 of 3 (fund the festival / repair roads / a scholarship / a tax break) through the existing budget. **This changes the town's history, so such a town is marked "directed"** (like Fate); normal towns and stored fingerprints don't change. | medium |

## Block D: simplifying the screens (restructures, done last)
| # | Idea | What I'll build |
|---|---|---|
| D1 | Speeds (Remove 8) | The speed control shows 4 named paces + MAX: Slow, Normal, Story, Fast, MAX. Keys 1-8 still work. |
| D2 | One Sandbox menu (Remove 5) | God Mode and My Cast under one "Sandbox" menu entry, with one "you are changing the town" notice. |
| D3 | Almanac (Remove 7) | The Stats, Society, Government and Crime charts under one Town page with a short list of sections. The tabs stay as shortcuts. |
| D4 | News filters (Remove 7) | On phones the 10 news chips become All / Cast / Money / Life + "More". |
| D5 | Groups of towns later (Remove 10) | The "3 towns" option moves under Advanced in setup (still one click away), so a first-time player sees one town. |
| D6 | Setup (Remove 4) | Check that every rarely used setting is under Advanced; the absurd-value dials get honest "sandbox what-if" labels with their ranges. |

**Not planned:** the prison calibration (it moves stored fingerprints; waiting for the owner's yes).

**Rough size:** Block A about 2 sessions, Block B 2, Block C 2, Block D 1. I'll push after each block and stop if something needs the owner's decision.
