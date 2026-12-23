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

See the HANDOFF entry for the result of each item.

## Batch 3: the 13 design decisions

On Dec 24 2026 the owner asked Claude to research and decide these alone ("do your own research and analysis then decide yourself").
