# Life Evolution Simulator — 2.5D Interactive Diorama & Curated World Upgrade Plan

**Document Status:** Draft v2.0 (Updated with Visual Inspiration, Full Mechanics Impact Matrix & Nano Banana 3 Prompt Pack) — Awaiting Owner Approval  
**Date:** December 18, 2026  
**Target Architecture:** Plain JavaScript + HTML5 Canvas / Lightweight Zero-Dependency 2.5D (zero build step, `file://` compatible, 5 languages)  
**Target Devices:** Desktop browsers + Mobile phones ≤ 5 years old (2021–2026+, 4 GB+ RAM, mid-tier GPU)

---

## 1. Visual Direction & Original Identity (Inspired by *Lepak City*)

### What We Take as Visual Inspiration (from *Lepak City*)
After inspecting `mylepakcity.com` and gameplay footage, the visual appeal comes from four clear qualities—and our upgrade will aim for a **more polished, higher-craft version** of this feel:
1. **Elevated ~35°–40° Diorama Follow Camera:** An angled overhead third-person camera behind the player outdoors (showing pedestrian scale alongside wide curbed sidewalks, traffic lights, and streetlamps) and an angled dollhouse view indoors, giving real depth, skyline height, and grounded contact shadows rather than a flat grid.
2. **Approachable Chibi Proportions (~1:2.2 head-to-body ratio):** Expressive oversized heads, clear hairstyles/hijab/songkok/caps, and distinct outfits (baju kurung, baju melayu, school uniforms, workwear, casual clothes) that read clearly at mobile screen sizes.
3. **Lived-In Local Architecture & Street Life:** Recognisable landmarks, colourful local signage (*Mamak*, *Hawker*, *Clinic*, *Suria*-style malls, *Universiti*), central green park courtyards inside urban blocks, lakefront/coastal boardwalks, optional elevated transit/monorail spines in large cities, crosswalks, streetlamps, trees, and warm interior spaces (ceiling fans, menu boards, TVs, plastic chairs, cosy bedrooms).
4. **Atmospheric Lighting & Clean Context Prompts:** Golden-hour dusk gradients, cool twilight nights with warm glowing windows and streetlamp pools, plus crisp on-screen interaction pills (`[E] Enter`, `Talk`, `Sit`) near doors and people.

### What Makes *Life Evolution Simulator* Original & Distinct
Unlike *Lepak City* (a real-time multiplayer hangout/PvP/job-grinding sandbox), *Life Evolution Simulator* keeps its **own distinctive identity as a deep, single-player, multi-generational life and town simulator**:
- **Living Autonomous Town:** Every resident you pass on the street has their own finances (`w.ledger`), job, family tree, social ties, rival, ambitions, and life history—not scripted MMO NPCs.
- **Generational Legacy (`Pl.bestHeir` & `w.player.chain`):** You live a character's whole life from birth/youth to old age, pass down wealth, homes, keepsakes, and family reputation, and seamlessly continue playing as your child or grandchild.
- **Macro + Micro Time Control:** You can stroll down a street in real time to chat with a neighbour or visit a *mamak*, *and* zoom out at `Story` (`5d/s`) or `100d/s` to watch decades of town history, elections, economic booms, and town records unfold.
- **4 Countries, 6 Town Styles, 5 Map Sizes:** Curated Malaysian, UK, US, and Chinese towns with culturally distinct architecture, laws, festivals, and careers.

---

## 2. Executive Rendering & Architecture Decisions

| Decision | Chosen Approach | Why (vs. Heavy 3D & Pure Flat 2D) |
|---|---|---|
| **2.5D Projection Engine** | **2.5D Elevated Diorama** (Primary: **Zero-dependency WebGL2 Sprite-Card Diorama** or **Enhanced Elevated 3/4 Canvas 2D** fallback) | **Full 3D polygon meshes (Three.js)** risk thermal throttling, slow downloads, and `file://` asset complexity on 2021–2023 mid-range phones when 500–5,000+ residents exist. By rendering **high-craft 2.5D sprite/building cards from Nano Banana 3** on a ~38° tilted diorama plane (or elevated 3/4 oblique layers with Y-sorting), we achieve the exact *Lepak City / Animal Crossing* depth feel at **a fraction of the GPU/RAM cost**, while keeping `tools/art-import.py` and `.js` embedded atlases (`file://` safe). |
| **Dual-Pace Time Bridge** | **Explore Mode (`1×`–`10×`) + Life-Sim Fast-Forward (`1d/s`–`MAX`)** | Prevents an 80-year life from taking 100 hours at walking speed. Walking/acting happens in Explore Mode; shifts, sleep, and multi-year pacing smoothly hand movement back to `posOf()`. |
| **Curated Maps** | **30 Master Maps (6 Styles × 5 Sizes) + Automatic Country Skinning** | Replaces repetitive 14×11 random grids with iconic landmarks, plazas, curved rivers, and neighbourhoods while automatically adapting sprites/signs/trees across MY, UK, US, and CN. |
| **Determinism & Fingerprints** | **Strict Watch-a-Town Isolation** | When `cfg.play === 'off'` (or legacy layouts), `World.step()`, `Actions`, and all stored fingerprints (`foundationTests`, `countryTests`) stay 100% untouched. |

### Note on the Two 2.5D Rendering Implementations (Checked in Phase 1 Prototype)
1. **Option 1 — Zero-Dependency WebGL2 2.5D Billboard Diorama (~300 lines, no Three.js):**
   - Ground tiles (`tiles.js`) render onto a tilted perspective ground plane; buildings, trees, streetlamps, vehicles, and chibi characters render as upright alpha-tested/blended 2.5D billboard quads in depth order with angled sun shadows and additive lamp glow.
   - Gives *true* ~38° perspective tilt and smooth zoom/orbit-lite feel (like *Octopath Traveler* / *Don't Starve* / *Lepak City* diorama) while drawing 1,000+ sprites in 1–2 GPU draw calls at 60 fps on any phone from 2021+.
2. **Option 2 — Pure Canvas 2D Split-Layer Elevated 3/4 (Fallback if WebGL2 unavailable):**
   - Uses standard 2D `<canvas>` with split ground vs. Y-sorted building fronts/roofs (`eaves`), parallax overhang, and cutaway interiors.
   - **Recommendation:** Build the renderer behind a clean `LES.Render25D` interface with **WebGL2 Diorama** as primary (when supported—nearly 100% of 2021+ phones and desktops) and **Canvas 2D Split-Layer** as automatic fallback (and for `tests.html` headless verification).

---

## 3. Impact Matrix: How This Upgrade Affects Every Existing Game Mechanic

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

---

## 4. Curated Hand-Crafted Maps (6 Styles × 5 Sizes = 30 Maps)

Instead of random rectangular grids, each `(style, size)` combination gets **1 thoughtfully designed master map** (`js/data/maps/<style>-<size>.js`) that skins automatically across **Malaysia, UK, US, and China**.

### The 5 Map Sizes
- **`kampung`** (~70×55 tiles, ≤60 founders): Cohesive village heart, winding riverbend or coast, single main street, surrounding *padi*/fields/forest.
- **`pekan`** (~100×75 tiles, 60–250 founders): Civic square, rail station plaza, 3–4 distinct neighbourhoods connected by a bridge, local high street.
- **`bandar`** (~140×105 tiles, 250–700 founders): Multi-district city with downtown spine, waterfront/parkland, distinct suburban estates, industrial zone.
- **`bandaraya`** (~200×140 tiles, 700–2,000 founders): Grand boulevard + ring road, river island/bay, university/civic campus, gated condos, outer villages.
- **`metropolis`** (~270×195 tiles, 2,000–5,000+ founders): Multi-corridor skyline core, expressway/rail spine, port/industrial docklands, resort coast, satellite quarters.

### The 6 Town Styles
1. **`mixed`:** Balanced heartland — town square (*padang*/green) + town hall + shophouse high street, river bridge to housing estates, school/hospital campus, edge industry.
2. **`capital`:** Business city — grand central roundabout monument, dense CBD/Bursa/Tech Hub tower boulevard, upscale hillside bungalows/condos, modern transit hub.
3. **`industrial`:** Industry town — freight rail & depot spine, waterfront/edge factories and warehouses buffered by greenery from dense worker flats/terraces and lively hawker streets.
4. **`university`:** University town — iconic central university quad, research centre, library, student cafés/bookshops, sports complex, wooded trails.
5. **`resort`:** Resort town — sweeping coastline & boardwalk beach, lake/marina promenade, golf & country club hill, spa/fine dining strip, night market.
6. **`farming`:** Farming town — broad river valley, patchwork *padi*/agricultural fields, winding rural lanes linking stilt kampung/village clusters and a central produce market.

### Curated Map Format & Editor (`tools/map-editor.html`)
- **Unified `town` Data Contract:** Every curated map compiles into the exact fields read by the engine (`buildings`, `byKind`, `kinds`, `homesByTier`, `lots`, `blocks`, `busLines`, `gateway`, plus new `roadGraph` and `nav` walkgrid).
- **Curated Infill Growth (`LES.growTown`):** Empty `lot` slots carry intended district hints (e.g., `terrace`, `shoplot`, `condo`) so town expansion fills in naturally without ruining the composition.
- **Developer Map Editor (`tools/map-editor.html`):** Visual HTML tool to paint curved rivers/coasts/roads, place rotated/tiered buildings, preview in MY/UK/US/CN skins, and validate **0 overlaps, 100% road connectivity, and target founder capacity** before exporting `js/data/maps/<style>-<size>.js`.
- **Legacy Preservation:** Keep `Curated (Recommended)`, `Real town`, `Varied`, and `Classic grid` selectable in Setup → Advanced so all existing seeds and fingerprints stay intact.

---

## 5. Mobile Performance Budget (Phones ≤ 5 Years Old)

To guarantee smooth 30–60 fps play on a 2021–2026 mid-range phone (4–6 GB RAM) even in large towns:
1. **Dynamic VRAM / Tile Cache Cap:** Detect touch/mobile or `navigator.deviceMemory <= 4` → cap `MapTiles` at **48–64 MB** (vs. 160 MB desktop) and clamp `devicePixelRatio` to **`<= 2`**.
2. **Viewport Spatial Grid (`128 px` cells):** In `frame()`, only sort and submit buildings, trees, props, and `w.living` inside the visible camera frustum + margin.
3. **3-Tier NPC Level of Detail (LOD):**
   - *Close (`z >= 1.4`):* Full 2.5D chibi 16×24 (or 24×32) animated sprites with shadows & outfit masks.
   - *Mid (`0.8 <= z < 1.4`):* Cached 8×12 sprites.
   - *Far (`z < 0.8` or >1,500 visible):* Fast 3 px crisp dots (no alpha sprite overhead).
4. **Zero Runtime Pixel Operations:** All palette snapping and mask repainting (`ArtPack.person()`) remain pre-cached offscreen; zero `getImageData()` calls inside the frame loop.
5. **Ergonomic Touch Layout:** Virtual joystick (bottom-left) + context action pill (bottom-right) ≥48×48 px touch targets, dynamically positioned above the lowered 92 px mobile bottom sheet (`js/ui/sheet.js`).

---

## 6. Phased Implementation Roadmap

1. **Phase 0 — Nano Banana 3 Style Lock (Prompts Provided Below):**
   - Generate the **Style Test** (3 images) and **Style Reference Sheet** (1 image) via your copy-paste prompts in Nano Banana 3; inspect & tune import pipeline (`tools/art-import.py`).
2. **Phase 1 — 2.5D Renderer Core & Mobile Prototype:**
   - Build `LES.Render25D` (WebGL2 Diorama primary + Canvas 2D Split-Layer fallback), adaptive mobile memory cap, spatial culling, cutaway interior zoom, and import the **2.5D Pilot Art Batch** (kampung home outside/inside + 6 directional chibi people). Benchmark FPS/RAM on mobile viewport (`390×844`) and desktop (`1366×768`).
3. **Phase 2 — Direct Character Control & Simulation Bridge:**
   - Implement `LES.NavMap` collision/doors, `w.player.pos`, desktop + mobile touch controls, **Dual-Pace Time Bridge**, `Pl.actNow()` immediate ledger-safe actions, proximity NPC/building prompts, and spatial life-moment triggers. Verify all Watch-a-Town fingerprints stay green.
4. **Phase 3 — Curated Map Engine, Editor & 4-Map Pilot:**
   - Implement `LES.CURATED_MAPS`, `roadGraph` A* routing, and `tools/map-editor.html`. Author and test 4 pilot maps (`mixed-kampung`, `university-pekan`, `capital-bandar`, `resort-pekan`) across MY/UK/US/CN.
5. **Phase 4 — Full 30-Map Rollout & Complete 2.5D Art Replacement:**
   - Roll out remaining 26 maps in size waves (`kampung`/`pekan` → `bandar` → `bandaraya` → `metropolis`) alongside the full Nano Banana 3 art packs (buildings, landmarks, interiors, portraits, vehicles, festivals).
6. **Phase 5 — 5-Language i18n, Mobile Stress QA & Release:**
   - Complete translations (`en`, `zh-Hans`, `ja`, `ko`, `es`), run `tools/i18n-check.py`, `tools/shot.py` UI-fit checks, and full `LES_TESTS.runAll()` (must report `0 failed`).

---

## 7. Phase 0 Copy-Paste Prompts for Nano Banana 3 (Manual Generation)

Save all downloaded PNGs from Phase 0 into:  
`Idea/Art upgrade/phases/P0-style-test/`

> **Why these rules are in the prompts:** Per our Dec 16 findings, we describe scenes purely in words (no screenshot attachments), lock an elevated ~40° 2.5D diorama angle with chibi proportions, and enforce clean flat `#FF00FF` magenta backgrounds (or true transparent PNGs) + exact mask colours for characters so `tools/art-import.py` and `js/render/artpack.js` can downscale and repaint every resident automatically.

### Prompt 1 — Style Test: 2.5D Malaysian Kampung Home + Props (`p0-kampung-exterior.png`)
```text
Create a crisp stylized 2.5D diorama game asset sheet on a completely flat solid #FF00FF magenta background (no shadows on the magenta, no text, no labels, no grid lines).
Style: Warm polished 2.5D pixel-influenced diorama art viewed from an elevated 40-degree overhead front-three-quarter angle (showing both the roof and full front wall with real vertical depth), soft warm top-left sunlight, clean dark warm brown 1px outer outline, crisp cel-shaded flat colour blocks (3 shades per surface, no noisy gradients or blur).
Arrange 4 separate items cleanly with generous empty magenta space between them, left to right:
1. A traditional Malaysian wooden kampung stilt house with a steep warm terracotta-brown pitched roof, wooden stairs at the front door, louvre windows with pale blue glass, and potted plants on the porch.
2. A cosy Malaysian roadside mamak stall canopy with folded wooden tables, red/blue plastic stools, and a glowing warm menu board (no readable text, just clean icon shapes).
3. A lush tropical rain tree with a layered rounded green canopy and warm brown trunk.
4. A Malaysian streetlamp post with a warm cream lantern head and a dark green metal mailbox beside a small tropical hibiscus bush.
```

### Prompt 2 — Style Test: 2.5D Chibi Character Mask Template (`p0-chibi-person-mask.png`)
```text
Create a clean game character sprite sheet on a completely flat solid #FF00FF magenta background (no shadows on background, no text, no numbers, generous empty space between sprites).
Style: Cute chibi proportions (~1:2.2 head-to-body ratio, oversized rounded head, short torso and limbs, crisp 1px dark warm brown #3B2A1D outline, clean flat shading with 3 tones per part, viewed from an elevated 40-degree top-down angle matching a 2.5D diorama game).
IMPORTANT — Use EXACT solid mask colours so the game engine can recolour each resident dynamically:
- Skin: pure reds (#FF8080 highlight, #FF0000 mid, #990000 shadow)
- Hair: pure greens (#80FF80 highlight, #00CC00 mid, #006600 shadow)
- Shirt / Top: pure blues (#8080FF highlight, #0000FF mid, #000099 shadow)
- Pants / Skirt: pure yellows (#FFFF80 highlight, #E0E000 mid, #808000 shadow)
- Shoes: pure cyans (#00FFFF mid, #008080 shadow)
- Eyes: simple dark brown dots (#3B2A1D)

Draw 2 rows of sprites in strict reading order:
Row 1 (Adult, 4 poses): Front idle standing, Front walking step, Back idle standing, Side-right walking step.
Row 2 (Headwear & Hair overlays, 4 heads matching the exact head size above, face in pure red skin mask): Short hair, Long hair, Malaysian tudung headscarf in pure orange mask (#FFC080 / #FF8000 / #994C00), and Songkok cap in pure orange mask (#FFC080 / #FF8000 / #994C00).
```

### Prompt 3 — Style Test: 2.5D Cutaway Home Interior (`p0-kampung-interior.png`)
```text
Create a game interior prop sheet on a completely flat solid #FF00FF magenta background (no background shadows, no text, no labels, wide gaps between items).
Style: Warm polished 2.5D elevated 40-degree diorama art matching a cosy Southeast Asian home, crisp dark warm brown outline, warm top-left sunlight, clean flat shading (3 tones per material).
Arrange 6 separate furniture pieces left to right:
1. Double bed with a warm wooden headboard and cosy floral quilt.
2. Wooden dining table with a red-and-white checkered cloth.
3. Traditional rattan 3-seater sofa with bright patterned cushions.
4. Kitchen stove counter with wok, kettle, and tiled backsplash.
5. Modern retro-styled fridge with small magnets (no text).
6. Standing oscillating electric fan and a small wooden bookshelf with colourful books and a potted plant.
```

### Prompt 4 — Master Style Reference Sheet (Run AFTER you approve Prompts 1–3)
*(We will generate or lock this once you inspect Prompts 1–3 so the exact line weight, saturation, and camera tilt of the chosen winners become the permanent style anchor for all 30 curated maps and all art batches.)*
