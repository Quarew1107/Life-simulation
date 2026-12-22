# Drafts of batches D to G

**Status:** drafts only (asked for by the owner, Dec 22 2026). **The game loads none of this.** Open `tools/iso-kit/drafts/index.html` to see everything.
Style rules: `docs/STYLE_SHEET.md`. List: `docs/ART_ASSET_LIST.md`.

## How the drafts are kept apart
- Code: `tools/iso-kit/drafts/` (`base.js` = shared tools, then one file per batch). It reads the drawing kit in `js/render/`, but nothing in the game reads it.
- A drawing keeps the game's own short name (`home.bed_double`, `pub.judge`), so putting it in later is a matter of connecting names.
- Every drawing has: its size on the floor in tiles, its picture box, a day drawing and its night lights. Buildings and furniture turn both ways.

## Design choices
| Batch | Choice |
|---|---|
| D | Same plot sizes as the maps. A building part and an open part (yard, field), so people can walk in the yard. Signs come from the country's own words. Worship: correct parts, no figures of deities, no jokes. |
| E | Lights, weather and festival pieces are single things that can be placed on any street. Haze and dusk are washes over the whole picture. |
| F | A room is a floor and its two far walls, seen from the same angle as the street. 1 tile = 1 old room tile, so today's room plans can stay. |
| G | The same room box. Floors and walls are patterns, not pictures. Old doubles (for example 4 kinds of red seat rows) become one drawing with other colours. |
| Actions | The street people do them: new arm and leg positions, the thing in the hand, and a seat, mat or bed under them. |

## What is drawn (Dec 22 2026)
| Batch | Drawings | What |
|---|---|---|
| D | 36 | Public buildings, worship, industry, railway, empty land, building sites, nature |
| E | 32 | Dawn, dusk, rain, haze, clouds, birds, smoke; 9 festivals; flood; selection marks and labels |
| F | 156 | Home rooms: shared 95, Malaysian 16, modern 23, mobile home 6, people at home 10, moving things 6 |
| G | 319 | Public rooms 245 (floors, walls, furniture, sport, arts), adults doing things 52, children 22 |

Checked: every name on the approved list for F and G is there, once each; all 543 drawings draw without errors, facing both
ways, by day and by night, with nothing cut off; looked at close up and at phone size; every button of the gallery works.
Not checked: how the drawings look together in a finished room or on a real map. That needs the game, so it comes with the approval.

## Faults found in batches A, B and C (nothing changed in the game)
Seen by drawing every home, shop, vehicle, tree, street thing and outfit on its own, by day and by night, plus the real map.

| # | Batch | Fault | How bad | Fix |
|---|---|---|---|---|
| 1 | A | Condo: the coloured stripe on the side wall stops above the ground floor and looks unfinished | visible close up | take it down to the ground (`iso-homes.js`) |
| 2 | A | Water tank in the yard: its left and right edges are cut off by a few pixels | small | wider picture box (`YARD.tank`) |
| 3 | C | Goal nets on the padang and futsal court look almost black | visible | no ink behind see-through parts (as `DR.clear` in the drafts) |
| 4 | A | Glass balconies of the condo look slightly grey, for the same reason as 3 | small | same fix as 3 |
| 5 | B | Train: both ends look the same, no driver's window | small | draw a front |
| 6 | C, A | Bowling, karaoke and one bungalow: a window or the door passes the corner when the building faces right. **No map turns them that way today** (only banks and shophouses face right) | hidden | fix before a new map turns them |

Suggestion, not a fault: rows of the same flat or condo look alike; a third design or more colours would help.
