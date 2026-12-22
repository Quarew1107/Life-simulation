# Style sheet: Storybook Ink

The owner approved the style on Dec 22 2026. Pictures: `docs/iso-sample/8-style-rules.png` and `9-style-people.png`. Both are drawn by the kit itself
(`tools/iso-kit/style-sheet.js`, open `tools/iso-kit/sample.html`), so they always match the art.

## Rules
1. **Colours:** 14 named colours, each with a light, a main and a shade tone. The shade is worked out, never picked by hand, and keeps its colour (no grey).
   Brown is only an accent.
2. **Light:** from the top left. Tops light, walls facing down-left main, walls facing down-right shade. Shadows fall to the right on the ground.
3. **Angle:** 2 across, 1 down. No perspective. Upright edges stay upright.
4. **Ink line:** `#3B2A1D`, one width for edges, a thinner one for a few details. No extra line round the whole shape (see the open choice).
5. **Round things:** two flat tones with one hard edge between them. No gradients, no glow by day.
6. **Scale:** 1 = one map tile edge. An adult is 1.5 tall. Doors fit an adult.
7. **Detail:** a few marks per surface, never a full pattern. It must still read at phone size.
8. **Ground:** nothing stands on a slab.
9. **People:** big head (about 40% of the height), two dark eyes, soft cheeks, weight on one leg. Mix head shape, eyes, nose, brows, hair, build and skin, so
   neighbours differ. A smile unless the mood says otherwise.
10. **Street directions:** buildings are turned, never mirrored. People may face the other way, but the light stays on the left.
11. **Signs:** one or two short words, readable left to right, in the game's language.
12. **Respect:** places of worship, religious dress and festivals are drawn accurately and never as jokes. No real brands or logos.

## Check for every new drawing
Look at it close up, at normal zoom and at phone size; by day and by night; in both directions; next to the approved street. List the faults, fix, look again.

## Open choice for the owner: the outline
In the approved pictures the extra line round the whole shape was missing. A comment in the last round had switched it off by mistake, and the notes said it was
there. The kit now has it as one setting (`OUT` in `iso-kit.js`), set to 0 so it matches what was approved. Compare in
`docs/iso-sample/10-outline-choice.png`: A none (approved), B thin (0.02), C bold (0.04).

## Still weak
Hands are simple mittens; clothes have little cloth movement; no side view of people (two views, by plan).
