# Colour themes: plan (Dec 11 2026, waiting for the owner's approval; nothing built yet)

The owner's idea: let players choose the interface's colours and theme. This refines it into something simple to
use and safe to build.

## What the player gets
- **Menu → Appearance**: a small page with picture cards of each theme. One click changes the colours at once.
  The choice is remembered on this computer. It is not in the setup screen (setup stays simple).
- **Five themes** (recommended):
  | Theme | Feel | For |
  |---|---|---|
  | **Dusk** (today's look, the default) | warm night blue, lamp gold, wood | long evening sessions |
  | **Daylight** | cream paper panels, dark ink text, gold and teal accents | bright rooms, daytime, laptops in the sun |
  | **Kampung** | wood browns, padi green and atap-roof red | a cosy, Malaysian village feel |
  | **Pasar Malam** (night market) | deep purple-black with lantern pink and teal | a lively, colourful night |
  | **High contrast** | black, white and bright yellow, thicker focus rings | people who find low contrast hard to read |
- **Two small switches on the same page:**
  - **Text size**: Normal or Large (about 15% bigger everywhere).
  - **Colour-blind friendly**: the colours that carry meaning (the eight areas of life, good and bad labels,
    chart lines) switch to an orange and blue palette that colour-blind players can tell apart. The labels and
    icons stay, so nothing depends on colour alone.

## What stays the same in every theme
- The town map, people, buildings, rooms and portraits: the pixel art is the game's identity, so it does not change.
- Meanings: gold always means "do this", red always means trouble, and each area of life keeps its own colour
  (unless colour-blind mode is on).
- The simulation, saves, keys and tests: a theme only changes colours. The fingerprints are not affected.
- The report keeps its own print-friendly look. It can follow the theme later if the owner wants.

## How it would be built
1. **Colour tokens first (no visible change).** About 230 colours are still written straight into the style sheets
   (166 in `style.css`, 65 in `skin.css`) and about 110 in the interface code (mostly the charts). The interface's
   own colours become named tokens (background, panel, raised, text, muted, accent...). Data colours (a chart's
   series, a strategy's colour) keep their meaning. The charts read the tokens for their background, grid and text.
2. **The themes.** A new file `css/themes.css` with one block of token values per theme (`html[data-theme=...]`).
   A tiny script in the page's head applies the saved theme before the first paint, so there is no flash.
3. **The Appearance page** in the Menu (picture cards, text size, colour-blind switch), in all five languages.
4. **Checks.**
   - A contrast check script: every text colour on every panel colour in every theme meets the readability
     standard (4.5:1).
   - Screenshots of the main screens in every theme (`tools/shot.py`).
   - The language fit check (`ui-fit.js`) in each theme with Large text.

## Demo first
Before any code, a new board on the design canvas: the same Town and Play a Life screens in all five themes side by
side, plus the Appearance page. The owner picks which themes to keep (and can rename or recolour them) before
building.

## Size of the work
About the size of the interface redesign's style phase. Step 1 is the longest (tidying old colours). Steps 2 and
3 are quick once the tokens exist.

## Questions for the owner
1. Are these five themes right, or would you like others (for example a Merdeka red-and-blue, or a festive one)?
2. Large text and colour-blind mode: include them (recommended), or themes only?
