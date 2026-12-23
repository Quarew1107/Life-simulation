# New interface: three ideas and the setup warnings (Dec 23 2026)

Status: **the owner chose C1 as the default and C3 as a second design (Dec 23 2026).** Build plan: `docs/NEW_UI_BUILD_PLAN.md`. The game has not changed yet. Demo pages:
`tools/iso-kit/drafts/ui/index.html` (three side by side; a switch for the new three and the first three; language, theme, country and
time of day can be changed).

**Round 1:** A, B and C (section 1). The owner likes C's look, prefers B's page for creating a character (with a better designed
background), and wants a slightly more grown-up look, above all on the setup page. A, B and C are kept as they are: the owner may come
back to them. **Round 2:** C1, C2 and C3 (section 1b), three calmer designs made from C.

## 1. The first three ideas

| | A. Living picture book | B. Malaysian shop street | C. Map first |
|---|---|---|---|
| **Layout** | An open book: the town is the left page, a chapter is the right page | The town with a row of five shops along the bottom | The town fills the window; small stickers float on it |
| **Moving around** | Ribbons at the top of the page; the folded corner turns to the next page | Click a shop: its board hangs over the town on two ropes | Your portrait opens a fan of picture buttons; a small card opens where needed |
| **Setup** | A story sentence with words to click | A menu board, and a receipt that lists your order | The town model in the middle, questions on the left, picture answers below |
| **My life** | A diary page | An ID card and a queue ticket | The decision is a speech bubble above your character in the street |
| **Appearance** | Paper doll and sticker pages | A barber's mirror between two shelves | Your character life-size on a stage, choices in a tray |
| **Town covered** (computer / phone; today 51% / 46%) | 39% / 45% | 42% / 44% | **21% / 43%** |
| **Good** | Warm; every section always in sight; easiest for long lists | The most character; clear signs; becomes a British, American or Chinese street | Shows the art best; feels most like a game; decisions happen in the town |
| **Weak** | Still a side panel on the right, so closest to today; the story sentence needs its own wording in each language | The shops compete with the town's own colours; most drawing work; little room for long lists on a small laptop | Long lists (people, laws, report) need a bigger card; the bubble needs rules for when your character is indoors or off screen |
| **Work** | Medium | Large | Large |
| **Score** | 7.5 / 10 | 7 / 10 | **8.5 / 10** |

**Recommendation: C.** It is the biggest change from today, gives the town the most room, and works best on a phone. To solve its weak
point, long lists open as one tall card on the right (about as wide as today's panel), closed again with one click.

Checked in three rounds: all five languages, all six themes (Daylight on My life only) and all four countries, though not every
combination; 1280x800 and phone 390x844 (setup and My life also at 1280x660). All measured texts have a contrast of at least 4.5:1.
Not checked yet: keyboard use, a real phone, and phone sizes of screens 1, 3 and 4 (not asked for, not laid out for a phone yet).

Found on the way, to fix while building the setup page: with China chosen, the Chinese text for the middle town size reads
"County小镇" (half English). This is in the game today.

## 1b. Three calmer designs made from C (Dec 23 2026, round 2)

What all three share: the town fills the window (from C); the character page is B's mirror between two shelves, now in a fully drawn
room; thin line icons, quiet colours and grown-up lettering. Gone: thick wobbly outlines, white sticker edges, bright yellow, round
speech bubbles, bouncy letters. The town and the people keep their own drawing style.

| | C1. Heritage house | C2. Town plan | C3. Evening |
|---|---|---|---|
| **Look** | Ivory plaques with a brass line, bottle green, book lettering | An architect's drawing: ruled lines, square corners, dark blue, a little red | Dark glass, lamp light, large thin lettering |
| **Setup** | The model town on a timber table, on old cement tiles; daylight through shutters. Questions left, answers below | A drawing sheet: the model with its measures, contour lines, a north arrow; answers in a column on the right, the name and numbers in the strip along the bottom | The model at dusk with lit windows, hills behind; the town's name in large letters; questions as a row of tabs, answers below |
| **Moving around** | Your portrait opens a fan of buttons (as in C); a card on the right | A strip on the left edge; its panel slides out beside it | A bar in the middle of the bottom edge with your portrait in it; a card on the right |
| **My life** | The decision is a plaque above your character | A note on the plan with a line to your character | A story panel with a large portrait, answers side by side |
| **Character room** | A Straits barber's shop | A tailor's workroom with windows onto the town | A dressing room at night with a lit mirror |
| **Town covered** (town / My life / phone; today 51% / - / 46%) | 21% / 21% / 42% | 25% / 31% / 46% | **20%** / 28% / 43% |
| **Good** | Closest to C; the most Malaysian; tiles and light change with the country | The clearest to read; best for long lists; least work | The most grown-up; the setup makes the strongest first impression; the bottom bar is the easiest to reach on a phone |
| **Weak** | The tile floor is the busiest background; light plaques are bright at night; the fan takes a moment to learn | The coolest mood, least local character; covers the most town, and its side panel is closest to today | Dark panels look heavier over a sunny town; the small evening pictures are harder to tell apart; eight areas in one bar is tight for long words |
| **Work** | Large | Medium | Large |
| **Score** | 8.5 / 10 | 8 / 10 | **9 / 10** |

**Recommendation: C3**, with the small town pictures on the setup page shown by daylight so they are easy to tell apart. The three
character rooms can be swapped between the designs.

Checked in two rounds of look-and-fix per design: English on 1280x800, plus one language, one theme and one country together: Spanish +
Dusk + Malaysia, Japanese + High contrast + UK, Korean + Pasar + US, Chinese + Kampung + China (all four screens and the town on a
phone, 390x844); Daylight on some screens; 1280x660 in Spanish; the town by day, evening and night; the main buttons clicked through. No
cut-off text, contrast at least 4.5:1. Not checked: keyboard use, a real phone, phone sizes of the other screens, long lists.

Found on the way, to fix while building the setup page (both are in the game today, only in the setup pictures and names):
- With the UK, US or China chosen, every tree in the setup pictures is drawn as a row of five (one for each season), some beside the
  ground. `SA.town` in `js/render/setup-art.js` uses the art sheet `uk.tree_oak` etc. instead of a single tree.
- The middle town size for China is half English in Japanese too ("County：町"), as in Chinese ("County小镇").

### New UI and the colour themes together
The new layout replaces the old one for every theme; a theme only changes colours, as today. Storybook stays the theme that comes
with the 2.5D view. In dark themes frames get a light line. The choice in Menu -> Appearance and in saved settings stays as it is.


## 2. Setup warnings

Rules of the new system:
- A **problem** (the game cannot start) always shows, beside its field, in red with an icon. If it is on another page, a line beside
  the Start button names it and jumps there.
- A **heads-up** (kept warnings only) shows beside its setting, only on the page where that setting is. One short sentence. If several
  apply: the most important one and "1 more".
- Everything else is a **help line** under its field, always the same, never yellow.
- Order of importance: map can't be used, map too small, win doesn't count, runs slowly.

### Every warning today (17)

| # | When it shows today | Today's text (shortened) | Decision | New wording and place |
|---|---|---|---|---|
| 1 | Goal over 1 billion | "...will very likely never be reached" | **Move to help** | Covered by the goal's help line (2) |
| 2 | Goal over 3 times the usual top fortune: **on by default in all four countries** | "In test towns of a few hundred people the richest fortune after 40 years was about RM12 million..." | **Move to help** | Under Wealth goal: "In test towns, the richest person had about RM12 million after 40 years." |
| 3 | Several towns, over 800 founders in all | "...will run noticeably slower" | **Remove** (joined with 4) | |
| 4 | Over 1,500 founders | "Very large populations run slower (120 years can take 10-15 minutes...)" | **Keep** | Beside Founding population: "Over 1,500 people: the game will run slowly." (all towns together) |
| 5 | Over 800 founders | "Large populations can grow past 1,000 people and slow down..." | **Move to help** | Under Founding population: "The map grows with it. Over 800 people, the game slows down a little." |
| 6 | High birth rate and over 150 years | "...may produce a very large population" | **Move to help** | Under Birth rate: "High makes the town grow fast." |
| 7 | Under 1.3 children per woman | "...very low: the town will age and shrink..." | **Move to help** | Under Children per woman: "About 2.1 keeps the town steady. Lower shrinks it, higher grows it." |
| 8 | Over 3 children per woman | "...very high: the population will grow fast..." | **Move to help** | Same line as 7 |
| 9 | Safety net off | "Harsh rules: abandoned children and people who cannot afford food can die" | **Move to help** | Under Social safety net: "Off: people who can't afford food can die." |
| 10 | Over 200 years | "Very long runs use more memory..." | **Remove** | Nothing is lost and the player chose it |
| 11 | A cast member starts with a tenth of the goal | "...this town is a sandbox start, and a win here is not counted as a normal one" | **Keep** | Beside My people: "{name} starts very rich, so a win won't count in this town." |
| 12 | Over 100 cast members | "A cast of 104 people is large..." | **Remove** | The page already says "104 chosen" |
| 13 | Hand-designed map chosen for a town type without one | "The designed maps are only ready for Mixed towns..." | **Keep** | Beside Street layout: "This town type has no hand-designed map yet. You'll get Varied streets." |
| 14 | Map too small for the founders | "Pekan map is small for 900 founders; homes will be crowded and rents high" | **Keep** | Beside Map size: "This map is too small for 900 people: homes will be crowded." Button: "Choose a size for me" |
| 15 | Inflation over 10% | "...erodes savings fast; wages only partly keep up" | **Move to help** | Under Inflation max: "Above 10%, savings quickly lose value." |
| 16 | Goal in that year's money, with inflation | "...the goal gets much easier in later generations" | **Move to help** | Under Goal measured in: "Year-1 money keeps the goal equally hard. Otherwise prices make it easier over time." |
| 17 | High migration | "...founders may be outnumbered by newcomers" | **Move to help** | Under Migration: "Jobs bring people in, high rents push them out. High: newcomers can outnumber founders." |

Result: 4 kept, 10 moved to help, 3 removed. Default settings show none, in all four countries.

### Errors that stop the start (all stay, clearer words)

| Error today | New wording, beside the field |
|---|---|
| "Founding population: must be between 20 and 6,000." | "Use a number from 20 to 6,000." |
| "...must be a whole number." | "Use a whole number." |
| "World seed: cannot be empty." | "Type a seed, or roll the dice." |
| "Town name: 1-40 characters, no control characters." | "Use 1 to 40 letters." |
| "...invalid choice." / "unknown country pack" | "Choose one of these." |
| "All towns together would start with 2,400 people; the limit is 1,500..." | "All towns together: 2,400 people. The limit is 1,500." Button: "Remove the limit" |
| "Inflation min must be <= inflation max." | "The lowest must be below the highest." |
| "Children per woman must be a number from 0.3 to 6." | "Use a number from 0.3 to 6." |
| Checks on hidden engine numbers (success chance, hiring weights, founder ages...) | Unchanged: they cannot be reached from the setup, only from a damaged file |

### Long texts to cut on the setup pages

13 help texts are longer than 20 words (the longest has 55). New limit: one sentence, about 15 words.

| Field | Words now | New text |
|---|---|---|
| Town name | 33 | "Optional. You can rename the town later." |
| Festivals & seasons | 55 | "School holidays, weather and festival jobs change daily life." |
| Home buying | 52 | "People with a steady job and a deposit can buy a home with a loan." |
| Feuds & alliances | 51 | "Townspeople fall out, make up, and help their allies." |
| Talent careers | 46 | "People practise music, art, acting or e-sports. A few turn professional." |
| Sport careers | 44 | "Children take up a sport and train. A few turn professional." |
| Founders' ages | 31 | "All ages: families, children and elderly people, as in the country today." |
| Business and job markets | 28 | "Calibrated: businesses share a market as big as the town." |
| Lakes, hills and forests | 27 | "People jog, picnic and hike there, and nearby homes are calmer." |
| Children per woman | 26 | See warning 7 |
| Climate trend | 26 | "Floods and heatwaves slowly become more common, up to twice as likely after 50 years." |
| Towns in the region | 23 | "The towns share one economy, and people move between them." |
| Starting wealth by group | 21 | "Uses official figures where the country has them. Groups never differ in ability." |

Also: the long line of settings under each scenario ("Sets: ...") folds behind "What this changes"; the intro on page 1 and the note
under My people become one sentence each.
