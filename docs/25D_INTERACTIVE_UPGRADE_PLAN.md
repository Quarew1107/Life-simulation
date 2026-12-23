# 2.5D look and hand-made maps: the plan

**Status:** step 1 approved (Dec 22 2026). Step 2 changed the same day: **all art is drawn by Claude with code** (no Nano Banana, no Gemini, no pictures
from the owner). The owner approved the drawn sample. Style sheet: `docs/STYLE_SHEET.md`. Asset list, approved: `docs/ART_ASSET_LIST.md`. **Step 2 is complete;** step 3 (pilot) starts only when the owner says so. Branch `feature/25d-maps`, made from `playtest`.
**The job:** (1) an angled 2.5D look; (2) 30 designed maps instead of random ones. Walking the character around is Phase 2,
not in this job. The first draft of this file (by another AI) is in this branch's first commit; what was wrong in it is in section 8.

## Decided by the owner (Dec 22 2026)
- Isometric camera, turned 45 degrees, 2:1, no perspective, for ground, buildings, furniture and people.
- Plain canvas. WebGL only if the pilot cannot hold 30 frames a second on a mid-range phone.
- **All art is drawn with code, in the Storybook Ink style** (one drawing kit, one palette, one ink line, one light, one scale). No external pictures.
- Map sizes, automatic checks and limits as below.
- Classic rules use a designed map; Grid only for tests and old saves. The Lab uses the same map on both sides.
- Challenges use the new maps; re-check that each one can be won. The 3-town setup shows a note when two towns would get the same map.
- Portraits stay. No stored fingerprint changes. Nothing leaves the menus yet.

## 1. Camera (decided: isometric, turned 45 degrees)

| | Isometric, turned 45 degrees (recommended) | Raised front view |
|---|---|---|
| Depth | Two walls and the roof of every building: clearly 2.5D | One wall and the roof. **Today's art is already drawn like this**, and it looks flat |
| Streets | Both street directions get shop fronts | Streets running up the screen only show blank side walls |
| Getting good art | Drawn by code, so the angle is exact every time | Also exact, but looks flat |
| People | 2 drawn views (front, back), mirrored for the other 2 | 3 drawn views (front, back, side), mirrored for the fourth |
| Inside view | The classic cutaway room with two back walls; furniture mirrors to face both ways | Room code stays closer to today's |
| Cost | Inside view needs new room positions; the whole town looks like a diamond, so on a phone it is smaller when fully zoomed out | Less code, better fit on a tall phone |

- **Angle:** 2:1 isometric: ground lines rise 1 for every 2 across (about 26.5 degrees), no perspective. The drawing kit works it out by formula,
  so it cannot drift.
- **Phone:** the game opens on the town centre, not on the whole diamond. Countryside, hills or sea fill the corners.
- **Tall buildings hiding people:** a building fades when the person you follow or select is behind it.
- **Never a simple mirror.** The kit turns the building plan itself for each street direction; walls take the right light and signs still read
  left to right.

## 2. How it is drawn

- **Plain canvas, as now. Not WebGL** (the draft wanted WebGL). Signs in 5 languages, festivals, floods and map colours are all canvas
  drawing; WebGL would mean building all that twice. Today's drawing takes about 1 to 5 ms a frame (headless Edge on this laptop, 756x386
  view, 200 and 500 founders, zoom 1 and 2). We look at WebGL again only if a mid-range phone cannot hold 30 frames a second in step 3.
- **The simulation keeps its flat map and coordinates.** One small module turns map positions into screen positions and back. Clicking,
  hovering, following, zoom, the mini-map, map colours, night, weather and festivals all go through it.
- **Two layers:** the ground (roads, grass, water) is painted once into tiles, as now. Everything with height (buildings, trees, lamps,
  vehicles, people) is drawn from back to front every frame, so people can walk behind houses.
- **Old look stays** behind a switch until the new one is finished, so the game is playable at every step.
- Phones: map memory capped at about 64 MB (160 MB now) and screen sharpness at 2x.
- Existing building plots (tile sizes) stay, so new pictures also fit the old maps in old saves.

## 3. How the maps are made

- **One text file per map**, `js/data/maps/<style>-<size>.js`, listing by position: river and coast, main road, high street, side streets,
  districts, landmarks, trees and the plots kept free for growth, in the order they get built. No dice.
- **Built from hand-designed neighbourhoods** (a shophouse row round a square, a riverside kampung, a flats estate with a playground...).
  Small maps are placed building by building. A metropolis has about 1,450 buildings, so big maps combine neighbourhoods by hand. The check
  refuses the same neighbourhood twice side by side.
- **Reuse:** the Real town code already handles streets at any position, routes, junctions and buses. New: doors on side
  streets too, always on one of the two walls the camera sees. (On today's maps 57 to 69% of doors face away from it.)
- **Limits, honestly:** rivers and coasts can curve; roads run in two directions with bends and staggered junctions, not true curves.
  The station stays on the west edge (trains and the 3-town map need it).
- **Balance stays the same:** homes per price level within about 10% of today's map of the same size and style, and the same number of
  schools, clinics, shops and growth plots. One fix: every map gets homes at every price level (today some kampung-sized styles have none
  at one or two levels).
- **Countries:** one layout, four sets of pictures and signs.

| Size | Founders | Today's map (tiles, sample) | Buildings | Homes for | Growth plots |
|---|---|---|---|---|---|
| Kampung | up to 60 | 125 x 87 | 95 | 336 | 1 |
| Pekan | 60 to 250 | 202 x 90 | 164 | 1,128 | 4 |
| Bandar | 250 to 700 | 256 x 146 | 333 | 2,532 | 9 |
| Bandaraya | 700 to 2,000 | 376 x 185 | 687 | 5,476 | 18 |
| Metropolis | 2,000 to 5,000+ | 489 x 280 | 1,457 | 12,396 | 43 |

(Mixed style, one Varied sample each.)

**Automatic checks for every map:** no overlaps; nothing off the map or in water; every door reachable by road from the station; every
building type and price level present; enough homes; doors on visible sides; no repeated neighbours; and a two-year run, save, load and
continue. **Then the owner looks at it.**

**The six styles, one idea each:** *mixed* - river town, padang and shophouse street at the bridge; *capital* - boulevard and monument
roundabout; *industrial* - rail yard and docks, a green belt, workers' flats; *university* - campus green in the middle, cafe street;
*resort* - curved bay, promenade, night market; *farming* - wide padi valley, market crossroads, small villages.

## 4. What removing random maps does (all approved Dec 22 2026; built in later steps)

| Part | What happens | Recommendation |
|---|---|---|
| Stored fingerprints | Safe: the tests ask for the old layouts by name, and that code stays, hidden | No change. One ordinary test ("Varied is the default") gets new wording |
| Old saves | Safe: a save carries its own map | Keep the old map; give it the new look when that is finished |
| Same seed, new game | A seed used before gives a different town, because homes and distances differ | Accept; one line in the news |
| **Classic rules** | They ask for the Grid map today, and the game recognises "Classic" partly by that setting | Classic rules on a designed map; Grid only for tests and old saves. Cost: a player's Classic game no longer repeats the original engine's history exactly |
| Lab | It re-runs your seed under other rules, today often on a *different* map too | Use the same map on both sides, a fairer comparison. For an old save, use that save's layout |
| Challenges | Five of six use the 500-founder default (bandar), one uses 40 founders (kampung). Old codes still work, but on the new map | Accept; re-check that each challenge can be won |
| 3-town region | Two towns with the same style and size would be identical. The defaults (mixed, industrial, resort) are fine | Setup shows a note and suggests another style |

## 5. How the art is made (changed Dec 22 2026)

- One kit draws everything: `tools/iso-kit/iso-kit.js` for the sample; it moves into the game only when the pilot starts.
- **Recommended: draw while the game loads and as things come into view, and keep the results as ready-made images in memory.** Not baked into
  the art packs: baked pictures are fixed at one size (blurry or heavy at other zooms) and would need every resident's colours, seasons and
  countries stored. The kit is one small script, so opening `index.html` directly keeps working.
- Each zoom level gets its own sharp copy. Copies that are not on screen are thrown away first when memory runs short.
- Residents are drawn straight in their own colours. The exact mask colours also work (`mask: true`), but soft edges blend, so repainting a
  finished picture is worse than drawing it in the right colours.
- The full asset list, in build order: `docs/ART_ASSET_LIST.md`.
- Faces in the side panel and photo album are portraits, not map art. They stay.

## 6. Risks

| Risk | What we do |
|---|---|
| Code-drawn things start to look alike or stiff over hundreds of assets (the biggest risk) | Style sheet first; small batches; every batch rendered, looked at and fixed before it is accepted |
| Many residents need many drawn copies in memory | Draw on demand, keep only what is near the screen, share walk frames |
| Slow on phones | Measure in step 3, before 29 more maps depend on it |
| 30 maps is a lot of design work | Four maps approved first; small sizes next; random maps stay until all 30 are ready |
| Clicking the wrong thing where buildings overlap | Click by the picture's shape, front-most first; tests for it |
| Town life feels different on new maps | Same homes and services as today; compare a few seeds, old map against new |

## 7. Order (stop for the owner after each)

1. This plan.
2. A drawn sample street in Storybook Ink; the owner approves it; then the style sheet and the full asset list.
3. Pilot: mixed pekan, Malaysia. Camera, map and simple blocks first (show the owner, with speed), then art batches A to E, then F (inside homes). Screenshots by day, night, close, far and
   on a phone, plus speed.
4. University pekan, capital bandar, resort pekan (batch H). Then G (inside public places).
5. The other 26 maps, smallest first, with the art batches.
6. Take random maps out of the menus; make designed maps the default.

Every step: targeted tests, the full suite, a HANDOFF entry, a commit. No push without asking. Phase 2 is not blocked: map files hold
doors, streets and water, which walking will need.

## 8. What was wrong in the first draft

- **Map sizes were far too small:** its maps have about 40% of today's area (pekan 100 x 75 tiles; today 202 x 90). At the present plot sizes, today's number of homes would not fit.
- It kept random maps in the menu; the owner wants them gone.
- "60 frames a second on any phone" with WebGL was never measured.
- It described an angled "front-three-quarter" view, which mixes two cameras. That may be one reason the test pictures did not work.
- It started with a kampung; the pilot is now a pekan.

---

## Appendix (Phase 2, NOT in this job): the original draft's impact matrix for walking the character around

Adding 2.5D, direct character control, and curated maps touches almost every system in the game. Below is the exact integration plan for every existing module so nothing breaks or feels disconnected.

| Existing System & Files | Current Behaviour | How It Changes & Integrates |
|---|---|---|
| **1. Time Loop & Speeds**<br>`js/main.js` (`SPEEDS`, `skipNights`, `turbo`) | `1×`–`MAX` step whole days (`World.step()`); `skipNights` jumps 30× at night; `Turbo` throttles draws. | Add an **Explore Mode** lock at `1×`–`10×` where `dayFrac` advances continuously (`~1 sim min/sec` at `1×`) while the player moves freely. Performing a long task (*Work shift*, *Sleep*) offers a quick fast-forward to its end. Switching to `1d/s`, `Story`, `10d/s`, `100d/s`, or `MAX` puts the player in **Auto-Pilot** (`posOf()`). |
| **2. Play a Life Flow & Commands**<br>`player.js`, `player-flow.js` (`Pl.pending`, `Pl.DAY_HOURS`, `Pl.check`) | Requests queue in `w.player.pending` and run at the start of the *next* day (`runCommands`). | Keep `Pl.plan()` in the Planner for tomorrow, and add **`Pl.actNow(w, kind, args)`** for immediate map interactions (chatting, eating, buying, clinic visits, applying at a door). Runs the exact same `Pl.check()`, `Pl.HANDLERS`, `s.hours` (8h/day budget), `LES.Ledger`, and `Player.rng(w)` immediately today! |
| **3. 320 Life Moments**<br>`player-moments*.js`, `player-catalog.js`, `player-moments-more.js` | Checked once a month in `offerEvents(w)` (weekly for festivals) via age/condition dice rolls. | Split into **two trigger channels**: (a) **Spatial/Proximity Triggers** in Explore Mode (walking near `clinic`, `hawker`/`mamak`, `bursa`, `park`, or your `s.rival` can surface matching moments organically on-screen); (b) **Scheduled/Milestone Moments** (birthdays, promotions, crises) remain in `offerEvents(w)` so fast-forward players never miss them. |
| **4. Life Stages (Baby → Senior)**<br>`player-teen.js`, `player-senior.js`, `Pl.STAGES`, `Pl.bestHeir` | Played character can be baby (0–2), child (3–11), teen (12–17), adult (18–59), or senior (60+). | **Stage-appropriate movement:** Babies crawl inside the home room (following carer); Children walk around home/yard/school/park; Teens & Adults roam the whole town and ride vehicles; Seniors walk at a gentler pace (unless fit/riding). On death, **Continue as your child (`Pl.bestHeir`)** transfers control directly to the heir's physical position in town! |
| **5. Transport & Vehicles**<br>`renderer.js` (`TRAVEL_SPEED`), `finance.js` (`p.tiers.transport`), `busLines` | `p.tiers.transport` (0 Walk, 1 Motorbike/Scooter, 2 Car, 3 Luxury Car) only speeds up `posOf()` trips. | **Real gameplay value for vehicles:** Owning a scooter/car lets the player toggle **Mount / Drive** on streets (faster travel speed + vehicle sprite + engine/horn SFX in `audio.js`, without *Lepak City* carjacking); bus stops let players board `town.busLines` between districts for small fare (`LES.Ledger`). |
| **6. Jobs, Businesses & Economy**<br>`labour.js`, `finance.js`, `bizstaff.js`, `market.js`, `ledger.js` | Autonomous daily job/investment decisions + Planner buttons (`APPLY_JOB`, `START_BIZ`, `BUY_STOCK`). | Players can walk to any business/office/shop/tech hub door to inspect **Open Vacancies** or **Rent/Start a Business** right on site, or visit Bursa/Bank to trade stocks. All money continues moving strictly through `w.ledger` in integer sen. |
| **7. Relationships, Family & Rivals**<br>`family.js`, `ties.js`, `player-ties.js`, `player-couple.js`, `player-rival.js` | Friends, partners, affairs, feuds, and childhood rival tracked in data; interactions via side-panel lists. | Walking near any resident displays a subtle floating name/relationship tag; pressing **Interact** opens a quick **Social Wheel** (*Chat*, *Hang Out*, *Ask on Date*, *Propose*, *Gift*, *Confront Rival*). Family members indoors sit/eat/sleep/chat visibly inside the cutaway room. |
| **8. Crime, Police, Prison & Rehab**<br>`crime.js`, `player-inside.js` (`IN-001..009`, `RH-001..004`) | Inmates held at `prison`/`rehab`; `offerEvents` limits to inside moments; hub offers *Skip to release*. | Walking into police/court works for legal visits; if arrested/sentenced (`p.inst`), the player is **physically confined inside the cutaway prison/rehab interior** where yard/workshop/cell interactions and `IN-*`/`RH-*` moments play out—while keeping the *Skip to release* fast-forward button. |
| **9. Sport & Talent Careers**<br>`sport*.js`, `talent*.js`, `player-sport*.js`, `player-talent*.js` | Road-to-pro cards, training, coaching, and try-outs via side panel. | Players can physically walk to the **Arena / Futsal / Aquatic / Arts Centre / Gaming Café** to train, talk to coaches, or enter try-outs/auditions on-site (with Hub shortcuts kept intact for fast-forward play). |
| **10. Seasons, Weather, Festivals & Disasters**<br>`seasons.js`, `festivals.js`, `floods.js`, `ambience.js` | Rain, snow, seasonal trees, Raya/CNY/Deepavali/Christmas/Gawai/Merdeka decorations, floods/tornadoes. | 2.5D lighting & particles enhance monsoon rain, festival lantern glow, and street market stalls; seasonal snow/foliage tints the 2.5D diorama tiles; flooded roads create visible water puddles/detours during disasters. |
| **11. Regions (3 Towns), Challenges, Lab & Save/Load**<br>`region.js`, `challenges-ui.js`, `compare.js`, `save.js` | 3 connected towns; 6 challenge presets; Lab comparison; full object-graph JSON/gzip save. | Walking to the **Train Station / Gateway** lets the player travel to Town 2 / Town 3 (`app.selectTown`). `Save.encode/decode` preserves `w.player.pos` and `town.curatedId`. **Challenges, Lab, and Watch-a-Town** keep exact legacy math and stored fingerprints (`foundationTests`, `countryTests`). |
| **12. UI Panels, Bottom Sheet, Audio & 5 Languages**<br>`shell.js`, `panels.js`, `sheet.js`, `album.js`, `audio.js`, `i18n/` | Right-hand side panel (desktop) / collapsible bottom sheet (mobile); 13 SFX + music; 5 languages. | HUD overlays (top-left player vitals/time, bottom-left mobile joystick, bottom-right context action button) sit cleanly over the canvas without colliding with `sheet.js`. Add footstep/door/horn SFX to `audio.js` and translate all new keys across `en`, `zh-Hans`, `ja`, `ko`, `es`. |
