# Fix plan for the playtest report of Dec 23 2026

The report looked at the new town art and the new interface. The work is split into three batches. Rules for all of them: check each
fault before fixing it, no stored fingerprint moves, every text in all five languages, no new simulation systems.

## Batch 1: faults (done Dec 24 2026)

| Fault in the report | Result |
| --- | --- |
| Town names of another country in a region | Fixed: a region loads its country before it names its towns |
| Colour-blind colours did nothing in Heritage house | Fixed on every panel |
| Report, Menu and View buttons had no name for a screen reader | Fixed |
| Focus lost after a keyboard start, after Esc and when a panel redraws | Fixed (this redraw was also the extra stop with Tab) |
| People rows only worked with a mouse | Fixed: Tab, Enter, Space and the arrow keys |
| Tour card: late, over menus, took the space bar, cut off on a small screen | Fixed |
| Report and headless test errors without a screen | Fixed; `tools/headless.js` runs each group on its own and says what needs a browser |
| `Cast.arrive` crashed on bad data | Fixed; bad entries are ignored |
| Selected setup button unreadable | Fixed. The cause was the hover colour, in all looks |
| Map hint and news pop-ups cut off, race box in one long line | Fixed |
| The same news twice; three similar stories in one newspaper | Fixed on screen only. The plain list is still stored, because the report's check values read it |
| Empty screens that looked broken (0%, RM0, "Bursa 94") | Fixed |
| Small text faults, English shown for a moment before another language | Fixed |

Could not be reproduced: "All news" without its news line (50 looks in 12 seconds); high-contrast setup tab in white on yellow without
the mouse over it; the raw error text of a damaged save in the game (the game already shows a friendly message).

## Batch 2: signs of life, phones, speed

| Item in the report | What was done |
| --- | --- |
| "To let" signs everywhere | One empty shop in six has the board. The others are shops closed for the day (five shutter colours). Always the same shops. China's board is in Chinese |
| Nobody in the streets | People inside step out at lunch and in the evening and walk along the pavement. People are drawn up to 1.7 times bigger from afar; far dots have a pale and a dark ring. Not in rain or haze, and never the person you look at |
| Follow camera | Rides along on the bus (it used to stay on an empty spot) |
| People list without faces | Portraits, with the strategy colour as a small mark |
| Phone wording | Texts with `.touch` at the end of the key are used on a device without a mouse (tap, pinch, no keys) |
| Notch, small buttons, 800 x 600, phone on its side, tablet | Safe areas, 44 px targets, the panel starts closed below 900 px, race box beside the date, words under Report, Menu and View, a message when a postcard is saved, dialog buttons always in view |
| Opening view | Looks at the town centre and the nearest fields, factories, campus or resort; big towns open farther out. "Fit" pressed twice shows the whole town |
| Town ends like a cut slab, river like a canal | Fields and small woods outside; grass, stones and reeds on the banks |
| Mini-map unreadable | Pale districts, no single buildings, a clear white frame. The key was already there |
| Labels of several towns collide | More places to stand, never under the news line |
| Report in the old style | Colours and letters of the chosen look, no online fonts, people who came and left are counted |
| Speed | The top speed always uses the turbo view. A paused town draws twice a second instead of 60 times. 25 of 30 maps load only when a town needs them |

Could not be reproduced: smaller towns drawn with less detail in the map of several towns (all are drawn at the same scale).

## Batch 3: the 13 design decisions

On Dec 24 2026 the owner asked Claude to research and decide these alone ("do your own research and analysis then decide yourself").
Claude kept two limits: no stored fingerprint moves, and no new simulation systems. Every choice can be changed later.

| # | Question | Decision | Why |
| --- | --- | --- | --- |
| 1 | Zakat abroad | Keep the word | It is a religious word, not a Malaysian one: Muslim charities abroad use it in their names (Zakat Foundation of America). The Malaysian part, the tax rebate, is already off abroad. Chinese already says 天课 |
| 2 | RM100M goal cannot be reached | Keep it as the "legend"; the milestone race stays the headline | Already built that way. Easier money would change every town |
| 3 | Too many prisoners, crime rates above 100,000 | Display only: rates stop at "over 10,000", and the Crime page says how many real cases stand behind the rate | In a town of 61 people one case is 1,639 per 100,000. Health statistics offices do not publish rates from fewer than 16 to 20 cases for this reason. Recalibrating prison moves fingerprints and still needs the owner's yes |
| 4 | Debt without consequences | Show the consequences | The engine already has them: interest, a hiring slow-down above half a year of income, cuts and higher taxes above one year. Nobody could see them. They now stand under the town's money |
| 5 | Several towns multiply the founders | Keep, and say it in the setup ("500 + 300 + 200 = 1,000") | It is intended: later towns are 60% and 40% of the first |
| 6 | A kampung with a hospital, prison and golf club | Keep | The rules need these places (treatment, courts, jobs), and the maps are drawn with them |
| 7 | The same map for every seed | Keep | The owner chose hand-designed maps only. The people, homes and shops still differ by seed |
| 8 | Masculine words in Spanish and Chinese | Neutral wording where a sentence is about one unknown person | 19 Spanish and 7 Chinese texts changed. Moments that quote one certain person stay |
| 9 | Important questions come 9 to 14 times | At most 6 stops per question in a life, then the character decides | Everyday questions already stop at 4 |
| 10 | Evening moves the date and buttons | Keep, and say it in Appearance | The owner approved both layouts |
| 11 | High contrast leaves the town as it is | Say it in Appearance | Repainting the whole town for one look costs a lot and does not make it clearer; the marks on the map are already in high contrast |
| 12 | Tiny towns, starting as a baby, small goals | Heads-up lines in the setup (under 40 founders; newborn start under 60; goal under 500,000) | Measured over 8 years, 4 seeds each: 20 founders had 2-4 births and 1-2 businesses, 60 founders 4-6 births and 7-10 businesses |
| 13 | A teenager's family leaves unasked | It stays when the "important decisions" switch is off | With the switch on the teenager is asked, as before |

Tidying: 42 unused texts in each language and 15 unused style rules removed; one `LES.iconOnly` instead of three; error texts in the
cast pop-up are plain text; Chinese says 小镇 and Spanish pueblo for the town.

Not done: money and numbers keep the format of the town's country (RM1,500) in every language, because the same figures appear on
drawn signs and in saved news. The drafts in `tools/iso-kit/drafts/` that load removed files are old demo pages and were left alone.
