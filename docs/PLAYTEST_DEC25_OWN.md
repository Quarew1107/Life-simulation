# Own playtest of Dec 25 2026: what I found and what changed

One hour, on `feature/25d-maps` from `53c7f7b`, by scripts that press the real buttons in a headless browser and by reading the
pictures: first minutes, whole lives (all ages, four countries), towns watched for up to 49 years, about 3,500 random presses in five
languages, the Planner, an own character, a challenge, a region, save and reload; desktop, phone upright and sideways, tablet; all three
looks. Not a person's hands, and not a real phone.

## Fixed (each seen first)
| | Fault | Now |
| --- | --- | --- |
| 1 | **Start at Birth: the clock stopped for good when the baby was born.** `esc is not defined`; since `0cad62e`, on GitHub in this branch, not in `main`. Our check missed it: it did not look for errors on the page | fixed; one failed frame no longer stops the clock; every page check fails on any page error |
| 2 | **A decision held the clock and nothing on the screen said so:** Hub and Story on phones (below the fold), Planner on every wide screen (hidden by an old rule, in `main` too), everything on a phone held sideways | the decision comes first and can be seen in all three views, on every size, in all three looks |
| 3 | Captions, the New Year card and old "big moment" cards lay over the answers; a moment card could stand for years | decisions win; a moment card goes after 30 days |
| 4 | A town record took the camera to its holder and never came back: players lost their own character, readers their page | it returns; nobody who reads or has paused is interrupted; moments older than a year are dropped |
| 5 | At the top speeds the end of a challenge was never announced | always told |
| 6 | The yearly choice opened over the report | waits |
| 7 | A tick in the photo album failed after "Add a person" had been open | fixed |
| 8 | The plan's date was one day late; "1 years earlier"; "Sunny" in English in four languages; "18 Dec Y-64" as a birthday; an unreadable number beside "Decisions" | corrected |

New page checks (`tools/game-checks.js`): `decisionSeen`, `storyDecision`, `shotReturns`, `castThenAlbum`, `choiceBehindReport`,
`challengeEndTold`; `newborn` now sees page errors.

## Looked at and fine
Every important decision has at least one possible answer (304 stops). About 100 plans all gave an outcome. Four family lines over about 260 town years: eight deaths or departures, each with a way on, no freeze. Save and reload in the
middle of a life: the same town, also 60 days later. 500 people: 107 to 120 pictures a second up to the Story speed, 42 to 48 at the fastest.

## Left for the owner
- "N people could not keep up their spending" is one news line in seven in small towns (UK, China): content, and it is written by the engine.
- Small things: Spanish "Adolescencia" breaks in the middle on the first page (Evening); a note on the map can touch the small map.
