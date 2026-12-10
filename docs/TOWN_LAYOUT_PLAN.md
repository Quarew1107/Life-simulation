# A real town layout: plan (Dec 11 2026, waiting for the owner's approval; nothing built yet)

The owner finds the town too basic: "blocks of buildings separated by roads". The goal is a town that looks and
feels like a real place, still different for every seed.

## Why it looks like blocks today
- The map is a grid of equal 14×11-tile blocks, and every road is a straight 2-tile road between them.
- "Varied" towns only widen some gaps (avenues), drop a few road pieces, and add a river, a coast and empty land.
  The grid still shows: every crossing is a crossroads, every block the same shape, every road the same width.
- Districts are placed by good rules (centre, rich corner, kampung far side), but a district is always one
  identical square.

## What makes a town feel real (the ideas)
1. **Streets of different kinds.**
   - a trunk road coming in from the station;
   - a **main street** (Jalan Besar) through the old centre, lined with shophouses and their five-foot ways;
   - collector roads; quiet residential lanes;
   - **cul-de-sacs** in housing estates;
   - back lanes behind shop rows.
   Widths vary: 4, 3, 2 and 1 tiles.
2. **A town that grew from a centre.**
   - an **old core** of small, uneven blocks by the river and the station;
   - **taman** (housing estates) around it, each with its own lane pattern: loops, cul-de-sacs, rows of terraces
     facing the lane;
   - an **industrial park** on the trunk road at the edge;
   - **kampung** clusters along a winding lane by the river or at the edge, with fruit trees;
   - bungalows on a hill road.
3. **Uneven blocks.** Blocks of different sizes and shapes (long strips, L shapes, big superblocks). Roads that
   jog at a junction. Many more **T-junctions** than crossroads, as in real towns.
4. **Nature shapes the town.**
   - the river bends through it, with a few bridges that roads must use;
   - roads go around a lake or hill rather than through it;
   - the coast or forest edge stops the town naturally.
5. **Landmarks.**
   - a **town square or padang** with the town hall and the main mosque;
   - a **roundabout with a monument** at the main crossing;
   - the bus station by the market, school fields, a cemetery;
   - petrol stations on the trunk road.
6. **Still random.** Each seed first picks a town shape:
   - river town, crossroads town, coastal town, hill town or railway town;
   - then where the river runs, the main street's direction, the estates' patterns, which corner is rich, and so on.
   Same seed, same town; a new seed, a new town.
7. **Each country its own flavour** (later step):
   - the UK: a high street with closes;
   - the US: a looser grid with a strip mall;
   - China: big superblocks with gated compounds.

## How it fits the game (the careful part)
- **Pixel art keeps straight roads.** The road, pavement and crossing pictures are drawn for north-south and
  east-west roads. Roads stay straight but jog, vary in width and end in cul-de-sacs. Rivers and coasts can wind
  freely, because they are drawn as terrain. Diagonal or curved roads would need a whole new set of road art, so
  they are not part of this plan.
- **Buildings keep their pictures.** Districts still use the same building sizes (so every picture, room and the
  inside view keep working). What changes is where the plots sit and how the streets run between them. Plots
  come in a few sizes instead of one.
- **The road network becomes a general map of streets** instead of a grid. Several things learn to use it:
  - walking and driving routes;
  - doors finding their street;
  - traffic lights and roundabouts;
  - bus routes on the main roads;
  - nearest-place lookups;
  - the town growing on empty plots;
  - the minimap and the region map.
- **Fingerprints.**
  - Classic (grid) and today's "Varied" layout stay exactly as they are, so their stored fingerprints do not move.
  - The new layout arrives as a new street-layout choice, **"Real town"**.
  - Making it the default for Today's rules would change the Malaysia and report fingerprints, so that needs
    the owner's approval (or the default stays Varied until the owner decides).

## How it would be built
0. **Design and a working demo first, on the Claude design canvas:**
   - a key of the street kinds;
   - three example towns from different seeds (a river town, a coastal town, a crossroads town);
   - pixel-style close-ups of the old centre, a taman with cul-de-sacs, a kampung lane and the industrial edge;
   - **a small working generator on the canvas**: click "New seed" and a new town plan appears, so the owner can
     see the randomness before the game is touched.
1. **The generator** (`js/data/town.js`, a new `planRealTown`): terrain, then trunk and main roads, then
   collectors, then plots, then lanes; every plot reachable. Built behind the new option.
2. **The game's hooks**: routes, doors, junctions, buses, nearest places, growth, minimap and region map, on the
   new street map.
3. **Drawing**: roads of four widths, lanes, cul-de-sac ends, T-junctions, back lanes, shophouse five-foot ways,
   the town square and roundabout monument. The few new pictures needed would come as one ChatGPT art batch, the
   way the art upgrade was done, or be drawn in code.
4. **Checks**: a new test group (every door reachable, nothing overlaps, every district placed, the network
   connected, the same seed gives the same town, different seeds differ, all five map sizes), screenshots of
   5 seeds × 5 sizes, and the full suite.
5. **The default**: the owner decides whether new worlds start as "Real town".

## Size of the work
Large: about the size of the art upgrade. It goes in phases, each one tested, committed and pushed, with a
demo at step 0 before anything changes in the game.

## Questions for the owner
1. Should "Real town" become the default for new worlds once it is ready (this moves the Malaysia fingerprints),
   or stay an option?
2. Straight roads that jog and vary (recommended), or do you want diagonal or curved roads too (much more art)?
3. Start with Malaysia only (recommended) and give the UK, US and China their own street styles later?
