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
