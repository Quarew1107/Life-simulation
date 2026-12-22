# Plan: turning the 2.5D view, and the roads of the computer-made towns (Dec 23 2026)

Status: **built the same day** (the owner asked Claude to go on and decide the open points; see HANDOFF). Decided: backs of buildings = B, with
automatic backs first (section 4, question 1), and Real town streets move for new games only (question 2).

## 1. What the owner asked for
- Turn the view by 90 degrees to see the town from its other sides.
- No two junctions or roundabouts too close to each other.
- A proper end for every dead-end road (done, see HANDOFF).

## 2. Turning the view

**How it looks for the player**
- Two round buttons beside the zoom buttons, "turn left" and "turn right", and the keys `Q` and `E` (only in the 2.5D view).
- One press turns the town a quarter. The place in the middle of the screen stays in the middle.
- A small compass shows where north is. The game remembers the chosen side.
- Following someone, clicking, name signs, map colours, weather, night and festivals work from all four sides.
- The inside view of a building does not turn (each room is drawn from one side).

**How it is built**
1. *One place that turns.* Before drawing, every position goes through one small "turn" step (x, y becomes y, -x and so on).
   The town itself is never changed, so people, money, routes and saved games stay the same.
2. *Streets, grass, water, fences, trees, vehicles and people* already have a drawing for every direction, or need none. They
   only need the turned position and direction.
3. *Buildings.* This is the real work. Today every building has its door on one of the two sides the camera sees. After a
   turn, some doors are on the far side, so we see the back of the building. There are about 45 kinds.

**The backs of the buildings: two ways**

| | A. The front always turns to the camera | B. Real backs (recommended) |
|---|---|---|
| What you see | Every building keeps showing its sign and door from every side | From behind you see a back wall: windows, a back door, pipes, bins, no big sign |
| Good | Quick; nothing new to draw | Correct: the door stays at its street, and people walk in where the door is |
| Bad | From two sides, people walk into a wall without a door, and the garden path leads to the back | About 45 back walls to draw and check |

With B, the name signs above the buildings still show from every side, so you never lose your way.

**Order of work for B**
1. The turn step, the buttons, the keys and the compass, with simple back walls made automatically from each building's own
   colours, windows and roof. *Stop here for the owner to try it.*
2. Backs drawn by hand for the special buildings (town hall, schools, hospital, places of worship, mall, station, prison...).
3. Backs for homes, shops and offices.

**Checks**: a position turned four times is the same place; every building can be clicked from all four sides; nothing is drawn in the
wrong order; the speed stays as it is now; the town's history is identical with and without turning.

## 3. Roads in the computer-made towns
- **Hand-designed map:** done. Crossings on the same street are at least 10 tiles apart, and an automatic check keeps it so.
  All future hand-designed maps must pass the same check.
- **Classic and Varied:** nothing to do. Measured on 120 towns (3 sizes, 20 seeds each): the closest two crossings are 11 tiles apart.
- **Real town:** this is where they are too close. Measured on 60 towns: a pekan has about 55 crossings and 19 pairs closer than 10 tiles;
  in about 6 of them the two side streets almost touch. The reason: the town is built from strips side by side, each with its own
  streets, so the streets on the left and right of a north-south road do not line up. Way to fix it: streets that would miss each
  other by less than 10 tiles are lined up into one normal crossroads.

Moving streets in a computer-made town gives a different town for the same seed. The stored check values ("fingerprints") would
change, and a saved game would open on other streets unless the old rule is kept for old saves.

## 4. Questions for the owner
1. Backs of buildings: A or B? (Recommended: **B**, in the three steps above.)
2. Real town: leave the streets as they are, or move them? (Recommended: **move them for new games only**; a saved
   game on a Real town keeps the streets it has. Real is not the default layout.)
