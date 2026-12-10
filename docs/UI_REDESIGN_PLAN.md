# UI redesign plan (Dec 11 2026; approved by the owner and built the same day: see HANDOFF section 0)

The owner asked for a simpler UI. A new player should understand what they see and find tabs and buttons easily.
The look should match the game's pixel art, and the layout must fit all five languages. The owner leaves the
design and the coding to Claude. This plan comes first; nothing is built until it is approved.

## 1. What is wrong now (audit, 1366x768, English and Spanish)
1. **The top bar holds about 25 things.** These are:
   - the title and the town;
   - the date and time;
   - the economy badge and the weather;
   - 9 speed buttons plus 2 toggles (🌙 nights, ⚡ turbo);
   - "+1 day" and "+ Person";
   - 5 numbers (people, employed, firms, millionaires, inflation) and the goal bar;
   - Report, Save and New world.

   In Play a Life it wraps onto two uneven rows: Save and New world drop below, and Report sits alone on the right.
2. **There are 9 side tabs, with no grouping.** Their purposes are mixed:
   - what you clicked: Person, Place;
   - lists: Leaders, Events;
   - town data: Stats, Society, Crime, Gov't;
   - your life: My life.

   They wrap onto a second row (Gov't alone). In Spanish the labels are cut off: "Perso…", "Socie…", "Estadí…", "Gobie…".
3. **The speed labels are cryptic:** 1×, 10×, 60×, 1d/s, Story, 10d/s, 100d/s, MAX, 🌙, ⚡.
4. **The map tools are 7 icons with no labels.** These are zoom in, zoom out, fit, sound, the map colours
   drop-down, Director and Inside view. Director and Inside view can't be guessed.
5. **Event pop-ups cover the top-left of the map.** Up to 3 cards at once.
6. **The style looks like a generic dark web app, not the game.** The town art is warm and pixelated (kampung
   houses, wooden rooms), but the panels are flat dark cards. The pixel font appears only in a few headings, next to
   a plain sans font.
7. **The setup screen is one long scroll.** Play a Life, now the main way to play, is a small switch at the top.
   Then come 11 world cards, the town settings, My cast, Advanced, a warning and Start.
8. **The Person page has 15 sections stacked in one long scroll** (net worth, goals, attributes, personality, family ...).

## 2. Design direction: "Pixel town at dusk"
- **Keep a dark base** (easy on the eyes for long sessions; the map stays the brightest thing on screen), but warmer:
  deep night blue with wood-brown and lamp-gold accents taken from the town art.
- **Pixel-style frames:** panels and buttons get stepped, pixel-cut corners, a 2 px light edge on top and a dark edge
  below (like the sprites), and buttons that press down 2 px when clicked. Done in CSS, so no new image files are needed.
- **Type:**
  - the pixel font (Silkscreen) only for big titles, numbers and the clock;
  - one clean font (Inter) for everything you read;
  - Chinese, Japanese and Korean use their system fonts, as now;
  - fewer sizes (4 in all).
- **Colour has a meaning.** Each area of life and each town topic keeps one colour everywhere: tab, chip and chart.
  Gold means "do something" (the main button on a screen), and red only means trouble.
- **Icons with words:** every icon button gets a visible label (or a label that slides out on hover for the small
  map controls). No unlabelled icons.

## 3. New layout
### Top bar: 3 calm zones, one row
| Left | Middle | Right |
|---|---|---|
| Town name + date (big, pixel clock) and weather | ⏯ Play/Pause, a speed stepper "◀ 1 day a second ▶", and "+1 day" | 📊 Report and a ☰ Menu |

- The speed stepper shows the speed in words. A click opens a list of all 8 speeds with a line each ("Story: an
  80-year life in about 2 hours"). The night skip and turbo move into that list. The keys 1-8, Space and S still work.
- The ☰ Menu holds New world, Save, Load, Add a person, Sound and music, Language and Help.
- The 5 numbers and the goal bar move to the **Town → Overview** page and a slim strip at the bottom of the map.

### The side panel: 5 sections instead of 9 tabs
A column of large icon buttons with a short label under each (labels may wrap to 2 lines, so long words fit):
1. **🎮 My life** (only in Play a Life; first and highlighted).
2. **🔍 Selected:** whatever you clicked, a person or a building (today's Person and Place).
3. **👥 People:** leaderboards, search and ★ My cast (today's Leaders).
4. **🏘 Town:** sub-tabs Overview · Economy · Society · Crime · Government (today's Stats, Society, Crime and Gov't,
   plus the numbers and the goal bar from the top bar).
5. **📰 News:** the event feed with its filters, and the newspaper (today's Events).

Sub-tabs are a row of pills that wraps when a language needs more room; they are never cut off.

### The map
- Bottom-right: a zoom cluster (+, −, fit).
- Top-right: a "🗺 View" button with labelled choices (map colours, camera follows the action, inside view).
- Event pop-ups become **one** line at the bottom of the map (the newest event, click it for News), plus a badge on
  News. Big Play a Life moments keep their own cards.

### The Person page (Selected)
- A header card: portrait, name, age, job, net worth and buttons (Follow, Family on map, ★ Cast).
- Then sub-tabs: **Overview** (condition, goal, why they did that) · **Money** · **Life story** · **Family & ties** ·
  **Details** (attributes, personality, politics, community).

### The setup screen: 3 short steps, one screen each
1. **How do you want to play?** Two big picture cards: "👀 Watch a town" and "🎮 Play a Life". Play a Life asks for
   the life stage and character on the same card.
2. **Pick a world:** the scenario cards, "Today's rules" chosen already; Classic folded under "More".
3. **Your town:** the six common settings, with Advanced folded away. Then **Start**.

Back/Next buttons, and "Start now with the defaults" on step 1 for people in a hurry.

### Play a Life hub
- The same parts as today (who you are, decisions, tomorrow's plan, the 8 area tiles, the story), restyled with the
  new frames.
- Clearer state: a decision waiting glows gold, and each tile shows its area colour.

### Help for new players
- A short first-run tour (4 bubbles: the map, time controls, the side panel, the menu). It can be skipped and
  replayed from Menu → Help.
- Every section has a "?" that explains it in one or two plain sentences.

### Phones and narrow windows
- The side panel becomes a bottom sheet with the 5 section buttons along the bottom edge.
- The top bar keeps Play, the speed and Menu.

## 4. Fitting every language
- No fixed-width text buttons: labels may wrap to two lines, and pill rows wrap.
- `overflow-wrap: anywhere` for CJK.
- The pixel font is never used for long text or for Chinese, Japanese and Korean.
- Every design screen is checked in English and Spanish (the longest) and in Japanese (the CJK fonts).
- **A new automatic check** (`docs/playtest/scripts/ui-fit.js`, run by `tools/edge.py` on `index.html`):
  - it switches through all five languages and opens every section and sub-tab;
  - it reports any button, tab or label whose text is cut off or overflows (scrollWidth > clientWidth);
  - it runs at 1366x768 and at phone width.
- All new labels get texts in all five languages.

## 5. How it will be built
**Phase 0, the design** (a Claude design artifact for the owner to review, before any code):
- the style (colours, frames, buttons, type);
- mock-ups of:
  - the setup steps;
  - the main screen in watch mode and in Play a Life;
  - Selected → Person;
  - Town → Overview;
  - News;
  - a phone screen;
- key screens shown again in Spanish and Japanese.

Then the code, one phase at a time. Each phase is tested, checked in the browser, written in HANDOFF, committed and
pushed:
1. **Style foundation:** new colours, frames, buttons and type in `css/style.css`; nothing moves yet.
2. **Top bar:** time controls, the menu, the numbers moved.
3. **Side panel:** 5 sections with sub-tabs. The existing pages are reused, so the panel code mostly stays.
4. **Map:** the controls and the event line.
5. **Setup:** the 3-step screen.
6. **Selected:** the Person and Place pages with sub-tabs; Play a Life hub restyle.
7. **Phones, the language check, the first-run tour and help.**

**What does not change:** the simulation, saves, keyboard shortcuts and the report's content. The UI only reads the
town, so the fingerprints and the 974 tests are not affected. The full suite still runs after every phase.
