# Drafts: batch H, portraits and appearance, and the interface (Dec 23 2026)

**Status: in the game since Dec 23 2026 (2.5D view and the Storybook theme; the owner has not reviewed it yet).** Below is the plan as written for the drafts. The owner asked on Dec 23 2026: "Plan, design and draw batch H. Then also
plan, design and draw the UI and character's portrait and appearance." Style rules: `docs/STYLE_SHEET.md`.

How to look: `tools/iso-kit/drafts/index.html` (batch H) and `tools/iso-kit/drafts/ui-demo.html` (the real game wearing the draft
interface and portraits; made by `python tools/iso-kit/drafts/make-ui-demo.py`). Both open directly from the folder.

## 1. Batch H (24 drawings, `h-more.js`)
| Group | Drawings |
|---|---|
| Kinds of place that are still plain blocks in the 2.5D view (11) | law court (missed in batch D), company headquarters, private school, private hospital, research centre, arena, swimming centre, tennis, basketball court, arts centre, gaming cafe |
| University town and capital (6) | campus gate, boulevard with palms and flags, roundabout with a monument, two modern sculptures, street musician |
| Resort (7+) | sea, beach, promenade, jetty, parasols, night market, chalet, fishing boat |

Going into the game: the 11 buildings replace the plain blocks at once, in every layout. The other 13 are for the three step 4 maps
(university pekan, capital bandar, resort pekan), so they wait for those maps. Signs come from the country's own words.

## 2. Portraits and appearance (`p-portraits.js`)
- A portrait is drawn from the **same options as the person on the street** (skin, hair, clothes, scarf, hat, glasses, beard, face
  shape), so one person looks the same in the town, in a room and on the card. No new data in saved games.
- 5 ages (baby, child, teenager, adult, elder), 8 moods with their own background, 17 hairstyles, 10 kinds of headwear, 5 face shapes,
  freckles, wrinkles, 3 kinds of glasses, 4 kinds of beard, and the work and festival clothes.
- **Appearance page** (in the cast creator, "Create a person"): pictures to click instead of lists, a big portrait, all moods, and the
  street figure beside it. It sets the same fields as today.

## 3. The interface (`ui-storybook.css`, `ui-storybook.js`)
- The same screens, buttons and places as now; only the look changes: cream paper, one brown ink line, rounded corners, a wooden top
  bar, coloured ink icons (one drawing per icon, same names as now) and the new portraits.
- Going into the game as **one more colour theme, "Storybook"**, in Menu -> Theme, next to the present themes. The present themes stay.
- Text contrast stays at 4.5:1 or better.

## 4. Questions for the owner (Claude decided them for now: the theme comes with the 2.5D view unless another was chosen; hairstyles not added)
1. Batch H, portraits, interface: approve, or what should change?
2. Should the Storybook interface switch on by itself together with the 2.5D view, or only when chosen in the menu?
   (Recommended: a separate choice, offered once when the 2.5D view is first switched on.)
3. New hairstyles that the game cannot store today (bob, pixie, undercut, afro, bunches): add them to the cast creator?
   (Recommended: yes, as extra choices; a town's own people keep the hair they have, so no stored value moves.)
