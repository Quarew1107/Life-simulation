# Step 2: the isometric style test

**Status:** prompts ready, waiting for the owner's pictures (Dec 22 2026). Nothing here is approved art.
The owner's notes on the last pictures arrived as unfilled examples, so the examples are used as a working brief: cleaner shapes, brighter
tropical colours, cosy, more charming people, one matching set, not AI-looking. Correct this if it is wrong.

## How to make the pictures
- **Model:** Nano Banana 3. **Shape:** 4:3 landscape. **Size:** 2K (native). Not upscaled 4K or 8K: upscaling can invent detail and soften edges.
- Start a **new chat for each direction** (A, B, C). Attach **no screenshot or picture**.
- In that chat, paste the scene prompt first. Then paste the people prompt in the same chat, so the people can match.
- Download the original PNG, not a screenshot. Do not crop, resize or edit it.
- Make 1 picture per prompt. If one is clearly broken, try once more and keep both (`a1-scene-v2.png`).

**Save to:** `Idea/Art upgrade/phases/S2-iso-style-test/`

| Direction | Scene | People in mask colours |
|---|---|---|
| A. Toy Town | `a1-scene.png` | `a2-people.png` |
| B. Storybook Ink | `b1-scene.png` | `b2-people.png` |
| C. Tropical Pixel | `c1-scene.png` | `c2-people.png` |

The objects are drawn apart, not as one finished street, so that each can be measured, cut out and shrunk. We put them together into
the same street afterwards.

**Direction B was revised on Dec 22 2026** (owner's yes): straight walls, brighter colours, fewer inner lines. Claude's guess before any picture
exists: B fits best, then A, then C.

## The three directions

| | A. Toy Town | B. Storybook Ink | C. Tropical Pixel |
|---|---|---|---|
| Shape | Chunky, rounded | Straight buildings, hand-drawn people and trees | Straight, exact |
| Lines | None | Bold brown ink outside, few inside | One pixel, darker shade of the object |
| Shading | Soft, matte | 2 flat tones, hard edge | 4 hard steps, cool shadows |
| Colours | Sunny and creamy | Sunny yellow, tomato, fresh green, turquoise | Strong tropical, teal shadows |
| Detail | Low | Low to medium | High |

## Will the mask colours work?
**Exact colours: no, expect them to be off.** Image models paint colours close to the ones asked for, not exact codes. `tools/art-import.py` moves
each pixel to the nearest mask colour, so *close* is good enough. The real dangers are soft edges and mixed colours. Where red meets blue, a blurred
edge turns purple, and the tool removes purple as background. That is why the prompt asks for a dark line between parts.
Guess before testing: C most likely to work, B fair, A most likely to fail. If a style wins but its mask fails, we try one body part at a time or
simpler people drawn by code.

## How each picture will be judged
Camera angle, scale, light direction, clean background, mask colours, and how it reads at game size: close up, zoomed out, by day and with a night
tint. All three side by side. If none is good enough, we write better prompts instead of settling.

## A. Toy Town

Everything looks like a smooth, chunky wooden or clay toy: rounded corners, thick roofs, no outlines. Few details, bright sunny colours and soft shading. It feels like a tabletop model you want to pick up.

- **Strengths:** Cosy, instantly 2.5D, and warm lamps at night should suit it well.
- **Risks:** It can look like a common mobile game or "AI 3D". Soft shading is also the hardest to recolour person by person.
- **Small on a phone:** Very good for buildings and trees. People need strong clothes colours, because no outline separates them from the ground.

### Prompt A1 -> `a1-scene.png`
```text
Create one picture: a sheet of 7 separate isometric game assets for a cosy tropical life-simulation game, all in one matching style.

CAMERA (most important): isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. Every ground-level edge of every object slopes exactly 1 step up for 2 steps across (about 26.5 degrees). Parallel edges stay parallel and nothing gets smaller with distance. Vertical edges are perfectly vertical. Each building is seen from one corner: its front wall faces the lower left, one side wall faces the lower right, and the roof is seen from above.

LIGHT: sunlight from the top left. The front wall (lower left) is bright, the side wall (lower right) is clearly darker, and roofs are lightest. The objects cast no shadows on the background.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Seven objects in two rows, with wide empty magenta gaps. Nothing touches, overlaps or is cut off.
Top row, left to right:
1. A Malaysian kampung house: one storey of warm timber raised on short stilts, a square plan, a steep terracotta roof, wooden steps up to the front door, two shuttered windows on each visible wall.
2. A Malaysian two-storey shophouse: painted plaster upstairs with three shuttered windows, a covered five-foot walkway with two columns and an open shop front downstairs, a clay tile roof. The front wall is a little longer than the side wall. Its signboard is completely blank.
Bottom row, left to right:
3. A tropical rain tree with a wide umbrella-shaped crown and a short strong trunk.
4. A street lamp: one slim post with one warm cream lantern.
5. An adult man standing: short dark hair, plain teal shirt, dark trousers, facing the lower left.
6. A girl of about seven standing: black hair in two short bunches, plain yellow T-shirt, blue shorts, facing the lower left.
7. One flat diamond-shaped piece of road, exactly twice as wide as it is tall: grey asphalt with a pale kerb and pavement along two opposite edges and a dashed centre line parallel to them. It has no thickness.

CONSISTENT SCALE: all seven share one scale. If the adult is 1 unit tall, the girl is 0.7, the doors 1.2, the lamp 2.2, the kampung house about 3, the rain tree about 3.5 and the shophouse about 4. The road piece is 4 units wide.
PEOPLE: charming, friendly chibi figures. The head is about 40 percent of the height, with a clear hairstyle, two simple dark eyes and a small smile.

STYLE:
A handmade toy town of smooth matte painted wood and clay. Chunky, simplified, slightly squat shapes with generously rounded corners and thick roof edges. NO outlines at all: shapes are separated only by colour and light. Soft matte shading with one gentle step from the light side to the shadow side, and a little soft darkening under the eaves. Low detail: large plain surfaces, a few big roof tiles, windows as simple inset shapes. Matte, never shiny, plastic or photo-real.

LIMITED COLOUR PALETTE: use only these colours and their light and shadow versions: cream #FFF1D6, sunny yellow #FFC94D, coral #FF7F5C, terracotta #D9603B, leaf green #6CC24A, deep green #2F8F5B, turquoise #2EC4B6, warm wood #B9793F, soft grey #8E959C, dark cocoa #4A3428. Window glass is always pale blue #A9D6E4. No pink, purple or magenta anywhere in the objects.

Clean silhouette for every object, easy to recognise when shrunk very small. Shapes are deliberate and tidy: no random clutter and no tiny decoration. No text, no letters, no numbers, no logos, no watermark, no labels, no frame, no grid lines.
Picture shape 4:3, landscape.
```

### Prompt A2 -> `a2-people.png`
```text
Create one picture: a character colour-mask sheet for a game. A program will replace each flat colour later, so exact flat colours matter more than beauty.

CAMERA: isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. The figures are seen from slightly above, as in an isometric town. Sunlight from the top left.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Four separate figures in one row, all standing on the same line, with wide empty magenta gaps. Nothing touches or is cut off. No shadows on the background.
Left to right:
1. Adult, FRONT view: facing the lower left, face visible.
2. The same adult, BACK view: facing the upper left, away from us, no face visible.
3. Child, FRONT view: facing the lower left, face visible.
4. The same child, BACK view: facing the upper left, away from us, no face visible.

FIGURES: charming, friendly chibi people. The head is about 40 percent of the height. Short simple hair, plain short-sleeved top, plain long trousers, simple shoes. Bare head, empty hands, arms slightly away from the body, feet slightly apart. The child is 0.7 times the adult's height. Front and back views have the same size, body shape and clothes.

EXACT COLOURS: these are not natural colours, and that is intended. Colour each part only with its own flat colours (light side, main colour, shadow side):
- skin (face, neck, arms, hands): #FF8080, #FF0000, #990000
- hair: #80FF80, #00CC00, #006600
- top: #8080FF, #0000FF, #000099
- trousers: #FFFF80, #E0E000, #808000
- shoes: #00FFFF, #008080
- eyes, mouth and all lines: #3B2A1D
Skin is pure red, not pink, orange or natural skin. Each colour is a solid flat area with a hard edge. No gradients, no blended edges, no texture, no glow, no other colours.
Draw a thin #3B2A1D line wherever two parts meet and all the way round each figure, so that red never touches blue and no part touches the magenta.

SHAPE STYLE: smooth, rounded, toy-like bodies with simple chunky limbs. No small folds or details; each part has one large light area and one large shadow area.

Clean silhouette, consistent scale, limited colour palette (only the colours above). No text, no numbers, no logos, no watermark, no labels.
Picture shape 4:3, landscape.
```

## B. Storybook Ink

A hand-drawn picture book: bold dark brown ink outlines, straight walls, loosely drawn people and trees, and flat bright paint with one shadow tone. Few inner lines; detail only where it matters, such as shutters and roof tiles. It is the most personal of the three.

- **Strengths:** Most character and charm, least like other games, and outlines keep people clear against any ground.
- **Risks:** Lines can turn heavy or broken when shrunk. The hand-drawn look may also make it harder to keep a true angle across many batches.
- **Small on a phone:** Good if the outer line stays bold. Thin inner lines will vanish at small sizes.

### Prompt B1 -> `b1-scene.png`
```text
Create one picture: a sheet of 7 separate isometric game assets for a cosy tropical life-simulation game, all in one matching style.

CAMERA (most important): isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. Every ground-level edge of every object slopes exactly 1 step up for 2 steps across (about 26.5 degrees). Parallel edges stay parallel and nothing gets smaller with distance. Vertical edges are perfectly vertical. Each building is seen from one corner: its front wall faces the lower left, one side wall faces the lower right, and the roof is seen from above.

LIGHT: sunlight from the top left. The front wall (lower left) is bright, the side wall (lower right) is clearly darker, and roofs are lightest. The objects cast no shadows on the background.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Seven objects in two rows, with wide empty magenta gaps. Nothing touches, overlaps or is cut off.
Top row, left to right:
1. A Malaysian kampung house: one storey of warm timber raised on short stilts, a square plan, a steep terracotta roof, wooden steps up to the front door, two shuttered windows on each visible wall.
2. A Malaysian two-storey shophouse: painted plaster upstairs with three shuttered windows, a covered five-foot walkway with two columns and an open shop front downstairs, a clay tile roof. The front wall is a little longer than the side wall. Its signboard is completely blank.
Bottom row, left to right:
3. A tropical rain tree with a wide umbrella-shaped crown and a short strong trunk.
4. A street lamp: one slim post with one warm cream lantern.
5. An adult man standing: short dark hair, plain teal shirt, dark trousers, facing the lower left.
6. A girl of about seven standing: black hair in two short bunches, plain yellow T-shirt, blue shorts, facing the lower left.
7. One flat diamond-shaped piece of road, exactly twice as wide as it is tall: grey asphalt with a pale kerb and pavement along two opposite edges and a dashed centre line parallel to them. It has no thickness.

CONSISTENT SCALE: all seven share one scale. If the adult is 1 unit tall, the girl is 0.7, the doors 1.2, the lamp 2.2, the kampung house about 3, the rain tree about 3.5 and the shophouse about 4. The road piece is 4 units wide.
PEOPLE: charming, friendly chibi figures. The head is about 40 percent of the height, with a clear hairstyle, two simple dark eyes and a small smile.

STYLE:
A hand-drawn picture-book illustration in ink and flat gouache paint. Confident dark brown ink outlines (#3B2A1D): one bold line round the outside of each object, and only a few thinner lines inside, where two surfaces meet. Buildings, the lamp and the road have straight, accurate edges that follow the isometric angle exactly. Only people, leaves and tree trunks have loose, hand-drawn contours. Flat opaque paint with exactly two tones per material: one light tone and one hard-edged shadow tone. Little detail, placed on purpose: simple shutters, three or four rows of roof tiles, a few big leaf clumps. Large areas stay plain. The mood is bright, sunny and cosy. No gradients, no soft shading, no paper texture.

LIMITED COLOUR PALETTE: use only these colours and their light and shadow versions: warm ivory #FFF3DC, sunny yellow #FFC94D, tomato red #E8503A, terracotta #C9573A, mango orange #FF9440, fresh leaf green #6CC24A, forest green #2E7D4F, turquoise #2EC4B6, stone grey #9A9488, ink brown #3B2A1D. Window glass is always pale blue #A9D6E4. No pink, purple or magenta anywhere in the objects.

Clean silhouette for every object, easy to recognise when shrunk very small. Shapes are deliberate and tidy: no random clutter and no tiny decoration. No text, no letters, no numbers, no logos, no watermark, no labels, no frame, no grid lines.
Picture shape 4:3, landscape.
```

### Prompt B2 -> `b2-people.png`
```text
Create one picture: a character colour-mask sheet for a game. A program will replace each flat colour later, so exact flat colours matter more than beauty.

CAMERA: isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. The figures are seen from slightly above, as in an isometric town. Sunlight from the top left.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Four separate figures in one row, all standing on the same line, with wide empty magenta gaps. Nothing touches or is cut off. No shadows on the background.
Left to right:
1. Adult, FRONT view: facing the lower left, face visible.
2. The same adult, BACK view: facing the upper left, away from us, no face visible.
3. Child, FRONT view: facing the lower left, face visible.
4. The same child, BACK view: facing the upper left, away from us, no face visible.

FIGURES: charming, friendly chibi people. The head is about 40 percent of the height. Short simple hair, plain short-sleeved top, plain long trousers, simple shoes. Bare head, empty hands, arms slightly away from the body, feet slightly apart. The child is 0.7 times the adult's height. Front and back views have the same size, body shape and clothes.

EXACT COLOURS: these are not natural colours, and that is intended. Colour each part only with its own flat colours (light side, main colour, shadow side):
- skin (face, neck, arms, hands): #FF8080, #FF0000, #990000
- hair: #80FF80, #00CC00, #006600
- top: #8080FF, #0000FF, #000099
- trousers: #FFFF80, #E0E000, #808000
- shoes: #00FFFF, #008080
- eyes, mouth and all lines: #3B2A1D
Skin is pure red, not pink, orange or natural skin. Each colour is a solid flat area with a hard edge. No gradients, no blended edges, no texture, no glow, no other colours.
Draw a thin #3B2A1D line wherever two parts meet and all the way round each figure, so that red never touches blue and no part touches the magenta.

SHAPE STYLE: hand-drawn picture-book people with a confident hand-drawn dark outline, bold on the outside. Inside, draw lines only where two parts meet: no folds, pockets or stray strokes. Flat fills with one hard-edged shadow shape per part.

Clean silhouette, consistent scale, limited colour palette (only the colours above). No text, no numbers, no logos, no watermark, no labels.
Picture shape 4:3, landscape.
```

## C. Tropical Pixel

Crisp modern pixel art with straight, exact edges and clearly visible square pixels. Strong tropical colours with cool blue-green shadows, and the richest detail of the three. It is a fresh isometric version, not the old look.

- **Strengths:** It fits the pixel-style interface and portraits you are keeping, and our import tool was built for pixel art.
- **Risks:** Image tools often draw fake pixel art, with uneven or blurry squares. It is also the closest to the old look, so it may feel less new.
- **Small on a phone:** Sharp at the right zoom, but fine detail can shimmer when zoomed out. It needs its own small versions.

### Prompt C1 -> `c1-scene.png`
```text
Create one picture: a sheet of 7 separate isometric game assets for a cosy tropical life-simulation game, all in one matching style.

CAMERA (most important): isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. Every ground-level edge of every object slopes exactly 1 step up for 2 steps across (about 26.5 degrees). Parallel edges stay parallel and nothing gets smaller with distance. Vertical edges are perfectly vertical. Each building is seen from one corner: its front wall faces the lower left, one side wall faces the lower right, and the roof is seen from above.

LIGHT: sunlight from the top left. The front wall (lower left) is bright, the side wall (lower right) is clearly darker, and roofs are lightest. The objects cast no shadows on the background.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Seven objects in two rows, with wide empty magenta gaps. Nothing touches, overlaps or is cut off.
Top row, left to right:
1. A Malaysian kampung house: one storey of warm timber raised on short stilts, a square plan, a steep terracotta roof, wooden steps up to the front door, two shuttered windows on each visible wall.
2. A Malaysian two-storey shophouse: painted plaster upstairs with three shuttered windows, a covered five-foot walkway with two columns and an open shop front downstairs, a clay tile roof. The front wall is a little longer than the side wall. Its signboard is completely blank.
Bottom row, left to right:
3. A tropical rain tree with a wide umbrella-shaped crown and a short strong trunk.
4. A street lamp: one slim post with one warm cream lantern.
5. An adult man standing: short dark hair, plain teal shirt, dark trousers, facing the lower left.
6. A girl of about seven standing: black hair in two short bunches, plain yellow T-shirt, blue shorts, facing the lower left.
7. One flat diamond-shaped piece of road, exactly twice as wide as it is tall: grey asphalt with a pale kerb and pavement along two opposite edges and a dashed centre line parallel to them. It has no thickness.

CONSISTENT SCALE: all seven share one scale. If the adult is 1 unit tall, the girl is 0.7, the doors 1.2, the lamp 2.2, the kampung house about 3, the rain tree about 3.5 and the shophouse about 4. The road piece is 4 units wide.
PEOPLE: charming, friendly chibi figures. The head is about 40 percent of the height, with a clear hairstyle, two simple dark eyes and a small smile.

STYLE:
Crisp modern isometric pixel art, made of clearly visible square pixels that all have the same size and sit on one grid. The adult is exactly 48 pixels tall and everything else is in proportion. Straight, precise edges; isometric edges are clean 2-across-1-up pixel steps. Thin one-pixel outlines in a darker shade of each object's own colour, not black. Hard stepped shading with 4 tones per material; shadows shift towards cool blue-green. Rich but organised detail: roof tile rows, timber planks, window frames, leaf clusters. No blur, no smooth gradients, no half-pixels, no dithering noise.

LIMITED COLOUR PALETTE: use only these colours and their light and shadow versions: sun white #FFF4D9, golden yellow #FFBE3D, hot coral #F9603F, deep terracotta #B8412D, lime green #8FD14F, jungle green #1F8A53, lagoon teal #12A5A0, teak #96592E, slate #5F6F7A, shadow teal #1E3F4F. Window glass is always pale blue #A9D6E4. No pink, purple or magenta anywhere in the objects.

Clean silhouette for every object, easy to recognise when shrunk very small. Shapes are deliberate and tidy: no random clutter and no tiny decoration. No text, no letters, no numbers, no logos, no watermark, no labels, no frame, no grid lines.
Picture shape 4:3, landscape.
```

### Prompt C2 -> `c2-people.png`
```text
Create one picture: a character colour-mask sheet for a game. A program will replace each flat colour later, so exact flat colours matter more than beauty.

CAMERA: isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. The figures are seen from slightly above, as in an isometric town. Sunlight from the top left.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Four separate figures in one row, all standing on the same line, with wide empty magenta gaps. Nothing touches or is cut off. No shadows on the background.
Left to right:
1. Adult, FRONT view: facing the lower left, face visible.
2. The same adult, BACK view: facing the upper left, away from us, no face visible.
3. Child, FRONT view: facing the lower left, face visible.
4. The same child, BACK view: facing the upper left, away from us, no face visible.

FIGURES: charming, friendly chibi people. The head is about 40 percent of the height. Short simple hair, plain short-sleeved top, plain long trousers, simple shoes. Bare head, empty hands, arms slightly away from the body, feet slightly apart. The child is 0.7 times the adult's height. Front and back views have the same size, body shape and clothes.

EXACT COLOURS: these are not natural colours, and that is intended. Colour each part only with its own flat colours (light side, main colour, shadow side):
- skin (face, neck, arms, hands): #FF8080, #FF0000, #990000
- hair: #80FF80, #00CC00, #006600
- top: #8080FF, #0000FF, #000099
- trousers: #FFFF80, #E0E000, #808000
- shoes: #00FFFF, #008080
- eyes, mouth and all lines: #3B2A1D
Skin is pure red, not pink, orange or natural skin. Each colour is a solid flat area with a hard edge. No gradients, no blended edges, no texture, no glow, no other colours.
Draw a thin #3B2A1D line wherever two parts meet and all the way round each figure, so that red never touches blue and no part touches the magenta.

SHAPE STYLE: crisp pixel art made of clearly visible square pixels on one grid. The adult is exactly 48 pixels tall and the child 34. Lines are one pixel thick. Each part uses hard stepped blocks of its own three colours.

Clean silhouette, consistent scale, limited colour palette (only the colours above). No text, no numbers, no logos, no watermark, no labels.
Picture shape 4:3, landscape.
```
