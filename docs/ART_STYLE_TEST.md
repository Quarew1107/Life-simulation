# Step 2: the isometric art style

**Status:** approved by the owner (Dec 22 2026). The rules are now in `docs/STYLE_SHEET.md`, the work list in `docs/ART_ASSET_LIST.md`. Not in the game yet.

**Change of plan (owner, Dec 22 2026):** no Nano Banana, no Gemini, no pictures from the owner. Claude draws all the art with code, in direction B,
**Storybook Ink**. The earlier three directions and their prompts are cancelled (they are in git history: commit 303fbf3). The prompt files in `Idea/`,
`tools/art-check.py` and `tools/art/manifest-s2?.json` are no longer needed for this job.

## The owner's brief
**Wrong with the last test pictures:** people and buildings did not look like one set (simple outlined cartoons next to detailed, almost
realistic houses); too much tiny detail that disappears at game size; mostly dull brown; blank faces and stiff poses; every object stood on its
own slab, so it could not sit on a street.

**Wanted:** a bright, cosy picture-book Malaysian town: sunny, warm and welcoming. Simple, slightly chunky shapes that read at a glance on a
phone. Colourful painted walls, shutters and roofs, brown only as an accent. Friendly people with a small smile, a relaxed pose and a clear
hairstyle. The same line work, shading and level of detail on buildings, people and trees. No slab, base or patch of ground under any object.

## The kit (`tools/iso-kit/`)
- `iso-kit.js` (since batch A in `js/render/`): the drawing kit. `sample.js`: the sample street. Open `sample.html` in a browser to see it. The game loads only the kit.
- **One hand:** every object gets the same finishing step: one ink line on its edges, thinner lines inside (correction: the extra bold line round
  the outer shape was off in round 6's pictures; the owner then chose a thin one, see `STYLE_SHEET.md`), one main tone and one shadow tone. Shade keeps its colour: yellow turns orange, never grey.
- **One light:** from the top left. Walls facing down-left are sunny, walls facing down-right are in shade, shadows fall to the right.
- **One scale:** 1 unit = one map tile; an adult is 1.5 units tall.
- **Both street directions** come from turning the plan, not mirroring the picture.
- **Night** is a separate light layer; anything in front of a lit window hides it properly.
- **People:** body sizes (adult, child, elder, baby), front and back views, a 4-step walk, hair styles, tudung, songkok, outfits, any colours.

## The sample (pictures in `docs/iso-sample/`)
Kampung house, shophouse, mamak stall with a table, rain tree, palm, lamp, car, motorbike, road with pavement, and 6 people. Six rounds of render, look and
fix. Main faults fixed: ink line too heavy, muddy shade, spiky palm, patchy roof tiles, blank shop front, stiff walk, smug faces, lights shining through roofs.

| Claude's score | /10 | Why not higher |
|---|---|---|
| Charm | 8 | Faces share one recipe; hands are simple balls |
| Clarity | 8.5 | At phone size faces are dots with a smile, and signs cannot be read |
| Matching | 9 | The car is a little plainer than the rest |
| Depth | 8 | Shadows fall on the ground only, not on neighbouring walls; open grass is flat |

**Speed** (headless Edge on this laptop; phones not measured): a house takes about 9 ms to draw once at normal zoom, a person 1 to 2 ms. After that it is an
ordinary image. One set of the 10 main things takes about 0.8 MB at normal zoom and 3 MB close up (about double with the night lights).

**Not drawn yet:** seasons, festivals, the UK, US and China, uniforms, body types beyond the sample, a sitting or working pose, back views of the elder and baby,
the back of vehicles, the inside of buildings.
