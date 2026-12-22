# Step 2: the isometric style test

**Status:** prompts ready, waiting for the owner's pictures (Dec 22 2026). Nothing here is approved art.

## The owner's brief (Dec 22 2026; every picture is judged against this)
**Wrong with the last test pictures:** people and buildings did not look like one set (simple outlined cartoons next to detailed, almost
realistic houses); too much tiny detail that disappears at game size; mostly dull brown; blank faces and stiff poses; every object stood on its
own slab, so it could not sit on a street.

**Wanted:** a bright, cosy picture-book Malaysian town: sunny, warm and welcoming. Simple, slightly chunky shapes that read at a glance on a
phone. Colourful painted walls, shutters and roofs, brown only as an accent. Friendly people with a small smile, a relaxed pose and a clear
hairstyle. The same line work, shading and level of detail on buildings, people and trees. No slab, base or patch of ground under any object.

The owner has no favourite direction: judge the results against the brief and recommend one.

## How to make the pictures
- **Model:** Nano Banana 3. **Shape:** 4:3 landscape. **Size:** 2K (native). Not upscaled 4K or 8K: upscaling can invent detail and soften edges.
- Start a **new chat for each direction** (A, B, C). Attach **no screenshot or picture**.
- In that chat, paste the scene prompt first. Then paste the people prompt in the same chat, so the people can match.
- Download the original picture, not a screenshot. **JPEG and PNG are both fine** (.jpg, .jpeg, .png): keep the ending it comes with. Do not
  convert, crop, resize or edit it.
- Make 1 picture per prompt. If one is clearly broken, try once more and keep both (`a1-scene-v2`).

**Save to:** `Idea/Art upgrade/phases/S2-iso-style-test/`

| Direction | Scene | People in mask colours |
|---|---|---|
| A. Toy Town | `a1-scene` | `a2-people` |
| B. Storybook Ink | `b1-scene` | `b2-people` |
| C. Tropical Pixel | `c1-scene` | `c2-people` |

The objects are drawn apart, not as one finished street, so that each can be measured, cut out and shrunk. We put them together into
the same street afterwards.

## The three directions

| | A. Toy Town | B. Storybook Ink | C. Tropical Pixel |
|---|---|---|---|
| Shape | Chunky, rounded | Straight buildings, softly curved people and trees | Straight, exact |
| Lines | None | Bold brown ink outside, few inside | One pixel, darker shade of the object |
| Shading | Soft, matte | 2 flat tones, hard edge | 4 hard steps, cool shadows |
| Colours | Sunny and creamy | Sunny yellow, tomato, fresh green, turquoise | Strong tropical, teal shadows |
| Detail | Low | Low to medium | Medium, in big shapes |

## Will the mask colours work?
**Exact colours: no, expect them to be off.** Image models paint colours close to the ones asked for, not exact codes. `tools/art-import.py` moves
each pixel to the nearest mask colour, so *close* is good enough. The real dangers are soft edges and mixed colours. Where red meets blue, a blurred
edge turns purple, close to the background colour. That is why the prompt asks for a dark line between parts. JPEG adds its own smudging at
every colour edge; the import tool cleans that up (see below).
Guess before testing: C most likely to work, B fair, A most likely to fail. If a style wins but its mask fails, we try one body part at a time or
simpler people drawn by code.

## How each picture will be judged
Camera angle, scale, light direction, clean background, mask colours, and how it reads at game size: close up, zoomed out, by day and with a night
tint, and the brief above. All three side by side. If none is good enough, we write better prompts instead of settling.

**Tools** (both take PNG or JPEG, and names without an ending):
- `python -I tools/art-check.py "<folder>/a1-scene"` measures slope, scale, light and background.
- `python -I tools/art-import.py tools/art/manifest-s2a.json "<folder>" "<output folder>"` cuts out the mask-colour people and reports missing
  parts (`s2b`, `s2c` for the other directions).
- JPEG pictures get their smudged edges cleaned first; PNG pictures are handled exactly as before. Checked on drawn test pictures (JPEG quality
  95, 85, 70), not yet on real ones: with dark lines between parts the sprites match the PNG exactly; without lines 96 to 98% of pixels do.

## A. Toy Town

Everything looks like a smooth, chunky wooden or clay toy: rounded corners, thick roofs, no outlines. Few details, bright sunny colours and soft shading. It feels like a tabletop model you want to pick up.

- **Strengths:** Cosy, instantly 2.5D, and warm lamps at night should suit it well.
- **Risks:** It can look like a common mobile game or "AI 3D". Soft shading is also the hardest to recolour person by person.
- **Small on a phone:** Very good for buildings and trees. People need strong clothes colours, because no outline separates them from the ground.

### Prompt A1 -> `a1-scene`
```text
Create one picture: a sheet of 7 separate isometric game assets for a life-simulation game, all in one matching style.

MOOD: a bright, cosy picture-book Malaysian town: sunny, warm and welcoming. Simple, slightly chunky shapes that read at a glance on a phone. Colourful painted walls, shutters and roofs. Brown is only an accent. (This is the mood. HOW it is drawn is set under STYLE.)

CAMERA (most important): isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. Every ground-level edge of every object slopes exactly 1 step up for 2 steps across (about 26.5 degrees). Parallel edges stay parallel and nothing gets smaller with distance. Vertical edges are perfectly vertical. Each building is seen from one corner: its front wall faces the lower left, one side wall faces the lower right, and the roof is seen from above.

LIGHT: sunlight from the top left. The front wall (lower left) is bright, the side wall (lower right) is clearly darker. On each roof, the slope facing the light is brighter than the other slope. The objects cast no shadows on the background.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Seven objects in two rows, with wide empty magenta gaps. Nothing touches, overlaps or is cut off.
NO BASE: no object stands on a slab, platform, plinth, tile, pavement, grass, soil or patch of ground. Walls, stilts, columns, the trunk, the lamp post and feet end directly on the plain magenta. The only ground in the picture is object 7, the road piece.
Top row, left to right:
1. A Malaysian kampung house: one storey raised on short stilts, a square plan, light warm timber walls and a steep terracotta roof. Walls and roof must be clearly different colours: light honey-coloured walls, strong red-orange roof. Two windows on each visible wall, with brightly painted turquoise shutters, open, and cream frames. Wooden steps lead up to a turquoise front door. Plain magenta shows between the stilts.
2. A Malaysian two-storey shophouse: sunny yellow painted walls with cream trim and a coral clay tile roof. Upstairs, the front wall has three windows with deep green shutters, open. Downstairs, a covered five-foot walkway with two cream columns, level with the street, and an open shop front with a plain shaded inside and no goods. The front wall is a little longer than the side wall. Its signboard is completely blank.
Bottom row, left to right:
3. A tropical rain tree: a wide umbrella-shaped crown in leaf green and deep green, and a short strong warm timber trunk.
4. A street lamp: one slim deep green post with one cream lantern.
5. An adult man: short, neatly side-parted dark cocoa hair, plain turquoise shirt, deep green trousers, dark cocoa shoes, facing the lower left.
6. A girl of about seven: dark cocoa hair in two short bunches, plain sunny yellow T-shirt, turquoise shorts, dark cocoa shoes, facing the lower left.
7. One flat diamond-shaped piece of road, exactly twice as wide as it is tall: mid-grey asphalt, a pale cream kerb and pavement along two opposite edges, and a dashed cream centre line parallel to them. It has no thickness and no visible sides.

CONSISTENT SCALE: all seven share one scale. Heights: the adult is 1 unit, the girl 0.7, the doors 1.2, the lamp 2.2, the kampung house about 3, the rain tree about 3.5 and the shophouse about 4. The road piece is 4 units wide.
PEOPLE: charming, friendly chibi figures. The head is about 40 percent of the height, with a clear hairstyle, two simple dark eyes and a small friendly smile. The pose is relaxed: weight on one leg, arms loose, head slightly tilted. Never stiff, never a blank face.
ONE SET: buildings, people, tree, lamp and road share exactly the same line work, shading and level of detail, as if one artist drew them on one day. Houses are not more realistic or more detailed than people.

STYLE:
A handmade toy town of smooth, matte, brightly painted toys. Chunky, simplified, slightly squat shapes with generously rounded corners and thick roof edges. NO outlines at all: shapes are separated only by colour and light. Soft matte shading with one gentle step from the light side to the shadow side, and a little soft darkening under the eaves. Low detail: large plain surfaces, a few big roof tiles, windows as simple inset shapes. Matte, never shiny, plastic or photo-real.

LIMITED COLOUR PALETTE: use only these colours and their light and shadow versions: cream #FFF1D6, sunny yellow #FFC94D, coral #FF7F5C, terracotta #D9603B, leaf green #6CC24A, deep green #2F8F5B, turquoise #2EC4B6, warm timber #D9A05F, mid grey #6B7279, dark cocoa #4A3428. Skin is warm tan #E3AE82. Window glass is always pale blue #A9D6E4. Warm timber appears only on the kampung house and the tree trunk. No pink, purple or magenta anywhere in the objects.

Clean silhouette for every object, easy to recognise when shrunk very small. Shapes are deliberate and tidy: no random clutter and no tiny decoration. No text, no letters, no numbers, no logos, no watermark, no labels, no frame, no grid lines.
Picture shape 4:3, landscape.
```

### Prompt A2 -> `a2-people`
```text
Create one picture: a character colour-mask sheet for a game. A program will replace each flat colour later, so exact flat colours matter more than beauty. This is a new picture, not an edit. Keep the body shapes and drawing style of the people in the previous picture, but none of its colours.

CAMERA: isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. The figures are seen from slightly above, as in an isometric town. Sunlight from the top left.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Four separate figures in one row, all standing on the same line, with wide empty magenta gaps. Nothing touches or is cut off. No shadows on the background. No slab, base, disc or patch of ground: the shoes end directly on the plain magenta.
Left to right:
1. Adult, FRONT view: facing the lower left, face visible.
2. The same adult, BACK view: facing the upper left, away from us, no face visible.
3. Child, FRONT view: facing the lower left, face visible.
4. The same child, BACK view: facing the upper left, away from us, no face visible.

FIGURES: charming, friendly chibi people. The head is about 40 percent of the height. Each has a clear, simple hairstyle: the adult short and side-parted, the child a short bob with a fringe. Faces have two simple dark eyes and a small friendly smile. Plain short-sleeved top, plain long trousers, simple shoes. Bare head, empty hands. Relaxed pose, not stiff: weight on one leg, arms loose with a small gap to the body. The child is 0.7 times the adult's height. Front and back views have the same size, body shape and clothes.

EXACT COLOURS: these are not natural colours, and that is intended. Colour each part only with its own flat colours, listed as light, main, shadow. The main colour fills most of the part, with one shadow area on the lower right and at most one small light patch on the upper left:
- skin (face, neck, arms, hands): #FF8080, #FF0000, #990000
- hair: #80FF80, #00CC00, #006600
- top: #8080FF, #0000FF, #000099
- trousers: #FFFF80, #E0E000, #808000
- shoes: #00FFFF (light and main), #008080 (shadow)
- eyes, mouth and all lines: #3B2A1D
Skin is pure red, not pink, orange or natural skin. Each colour is a solid flat area with a hard edge. No gradients, no blended edges, no texture, no glow, no other colours.
Draw a thin, even #3B2A1D line wherever two parts meet and all the way round each figure, so that red never touches blue and no part touches the magenta. The lines are only for the program: use them here even though the scene has no outlines.

SHAPE STYLE: smooth, rounded, toy-like bodies with simple chunky limbs. No small folds or details; colour areas are broad and simple, with hard edges.

Clean silhouette, consistent scale, limited colour palette (only the colours above). No text, no numbers, no logos, no watermark, no labels.
Picture shape 4:3, landscape.
```

## B. Storybook Ink

A hand-drawn picture book: bold dark brown ink outlines, straight walls, loosely drawn people and trees, and flat bright paint with one shadow tone. Few inner lines; detail only where it matters, such as shutters and roof tiles. It is the most personal of the three.

- **Strengths:** Most character and charm, least like other games, and outlines keep people clear against any ground.
- **Risks:** Lines can turn heavy or broken when shrunk. The hand-drawn look may also make it harder to keep a true angle across many batches.
- **Small on a phone:** Good if the outer line stays bold. Thin inner lines will vanish at small sizes.

### Prompt B1 -> `b1-scene`
```text
Create one picture: a sheet of 7 separate isometric game assets for a life-simulation game, all in one matching style.

MOOD: a bright, cosy picture-book Malaysian town: sunny, warm and welcoming. Simple, slightly chunky shapes that read at a glance on a phone. Colourful painted walls, shutters and roofs. Brown is only an accent. (This is the mood. HOW it is drawn is set under STYLE.)

CAMERA (most important): isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. Every ground-level edge of every object slopes exactly 1 step up for 2 steps across (about 26.5 degrees). Parallel edges stay parallel and nothing gets smaller with distance. Vertical edges are perfectly vertical. Each building is seen from one corner: its front wall faces the lower left, one side wall faces the lower right, and the roof is seen from above.

LIGHT: sunlight from the top left. The front wall (lower left) is bright, the side wall (lower right) is clearly darker. On each roof, the slope facing the light is brighter than the other slope. The objects cast no shadows on the background.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Seven objects in two rows, with wide empty magenta gaps. Nothing touches, overlaps or is cut off.
NO BASE: no object stands on a slab, platform, plinth, tile, pavement, grass, soil or patch of ground. Walls, stilts, columns, the trunk, the lamp post and feet end directly on the plain magenta. The only ground in the picture is object 7, the road piece.
Top row, left to right:
1. A Malaysian kampung house: one storey raised on short stilts, a square plan, light warm timber brown walls and a steep terracotta roof. Walls and roof must be clearly different colours: light honey-coloured walls, strong red-orange roof. Two windows on each visible wall, with brightly painted turquoise shutters, open, and warm ivory frames. Wooden steps lead up to a turquoise front door. Plain magenta shows between the stilts.
2. A Malaysian two-storey shophouse: sunny yellow painted walls with warm ivory trim and a tomato red clay tile roof. Upstairs, the front wall has three windows with forest green shutters, open. Downstairs, a covered five-foot walkway with two warm ivory columns, level with the street, and an open shop front with a plain shaded inside and no goods. The front wall is a little longer than the side wall. Its signboard is completely blank.
Bottom row, left to right:
3. A tropical rain tree: a wide umbrella-shaped crown in fresh leaf green and forest green, and a short strong warm timber brown trunk.
4. A street lamp: one slim forest green post with one warm ivory lantern.
5. An adult man: short, neatly side-parted ink brown hair, plain turquoise shirt, forest green trousers, ink brown shoes, facing the lower left.
6. A girl of about seven: ink brown hair in two short bunches, plain sunny yellow T-shirt, turquoise shorts, ink brown shoes, facing the lower left.
7. One flat diamond-shaped piece of road, exactly twice as wide as it is tall: dark grey asphalt, a pale warm ivory kerb and pavement along two opposite edges, and a dashed warm ivory centre line parallel to them. It has no thickness and no visible sides.

CONSISTENT SCALE: all seven share one scale. Heights: the adult is 1 unit, the girl 0.7, the doors 1.2, the lamp 2.2, the kampung house about 3, the rain tree about 3.5 and the shophouse about 4. The road piece is 4 units wide.
PEOPLE: charming, friendly chibi figures. The head is about 40 percent of the height, with a clear hairstyle, two simple dark eyes and a small friendly smile. The pose is relaxed: weight on one leg, arms loose, head slightly tilted. Never stiff, never a blank face.
ONE SET: buildings, people, tree, lamp and road share exactly the same line work, shading and level of detail, as if one artist drew them on one day. Houses are not more realistic or more detailed than people.

STYLE:
A hand-drawn picture-book illustration in ink and flat gouache paint. Confident dark brown ink outlines (#3B2A1D): one bold line round the outside of each object, and only a few thinner lines inside, where two surfaces meet. Buildings, the lamp and the road have straight, accurate edges that follow the isometric angle exactly. People, leaves and the trunk have softly curved contours, drawn with the same ink line at the same thickness. Flat opaque paint with exactly two tones per material: one light tone and one hard-edged shadow tone. Little detail, placed on purpose: simple shutters, three or four rows of roof tiles, a few big leaf clumps. Large areas stay plain. No gradients, no soft shading, no paper texture.

LIMITED COLOUR PALETTE: use only these colours and their light and shadow versions: warm ivory #FFF3DC, sunny yellow #FFC94D, tomato red #E8503A, terracotta #C9573A, fresh leaf green #6CC24A, forest green #2E7D4F, turquoise #2EC4B6, warm timber brown #D09A5C, dark asphalt grey #565C63, ink brown #3B2A1D. Skin is warm tan #E3AE82. Window glass is always pale blue #A9D6E4. Warm timber brown appears only on the kampung house and the tree trunk. No pink, purple or magenta anywhere in the objects.

Clean silhouette for every object, easy to recognise when shrunk very small. Shapes are deliberate and tidy: no random clutter and no tiny decoration. No text, no letters, no numbers, no logos, no watermark, no labels, no frame, no grid lines.
Picture shape 4:3, landscape.
```

### Prompt B2 -> `b2-people`
```text
Create one picture: a character colour-mask sheet for a game. A program will replace each flat colour later, so exact flat colours matter more than beauty. This is a new picture, not an edit. Keep the body shapes and drawing style of the people in the previous picture, but none of its colours.

CAMERA: isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. The figures are seen from slightly above, as in an isometric town. Sunlight from the top left.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Four separate figures in one row, all standing on the same line, with wide empty magenta gaps. Nothing touches or is cut off. No shadows on the background. No slab, base, disc or patch of ground: the shoes end directly on the plain magenta.
Left to right:
1. Adult, FRONT view: facing the lower left, face visible.
2. The same adult, BACK view: facing the upper left, away from us, no face visible.
3. Child, FRONT view: facing the lower left, face visible.
4. The same child, BACK view: facing the upper left, away from us, no face visible.

FIGURES: charming, friendly chibi people. The head is about 40 percent of the height. Each has a clear, simple hairstyle: the adult short and side-parted, the child a short bob with a fringe. Faces have two simple dark eyes and a small friendly smile. Plain short-sleeved top, plain long trousers, simple shoes. Bare head, empty hands. Relaxed pose, not stiff: weight on one leg, arms loose with a small gap to the body. The child is 0.7 times the adult's height. Front and back views have the same size, body shape and clothes.

EXACT COLOURS: these are not natural colours, and that is intended. Colour each part only with its own flat colours, listed as light, main, shadow. The main colour fills most of the part, with one shadow area on the lower right and at most one small light patch on the upper left:
- skin (face, neck, arms, hands): #FF8080, #FF0000, #990000
- hair: #80FF80, #00CC00, #006600
- top: #8080FF, #0000FF, #000099
- trousers: #FFFF80, #E0E000, #808000
- shoes: #00FFFF (light and main), #008080 (shadow)
- eyes, mouth and all lines: #3B2A1D
Skin is pure red, not pink, orange or natural skin. Each colour is a solid flat area with a hard edge. No gradients, no blended edges, no texture, no glow, no other colours.
Draw a clear #3B2A1D ink line wherever two parts meet and all the way round each figure, so that red never touches blue and no part touches the magenta.

SHAPE STYLE: hand-drawn picture-book people with a confident hand-drawn dark outline, bold on the outside. Inside, draw lines only where two parts meet: no folds, pockets or stray strokes. Flat fills with hard-edged shapes.

Clean silhouette, consistent scale, limited colour palette (only the colours above). No text, no numbers, no logos, no watermark, no labels.
Picture shape 4:3, landscape.
```

## C. Tropical Pixel

Crisp modern pixel art with straight, exact edges and clearly visible square pixels. Strong tropical colours with cool blue-green shadows, and a little more detail than the other two. It is a fresh isometric version, not the old look.

- **Strengths:** It fits the pixel-style interface and portraits you are keeping, and our import tool was built for pixel art.
- **Risks:** Image tools often draw fake pixel art, with uneven or blurry squares. It is also the closest to the old look, so it may feel less new.
- **Small on a phone:** Sharp at the right zoom, but pixel edges can shimmer when zoomed out. It needs its own small versions.

### Prompt C1 -> `c1-scene`
```text
Create one picture: a sheet of 7 separate isometric game assets for a life-simulation game, all in one matching style.

MOOD: a bright, cosy picture-book Malaysian town: sunny, warm and welcoming. Simple, slightly chunky shapes that read at a glance on a phone. Colourful painted walls, shutters and roofs. Brown is only an accent. (This is the mood. HOW it is drawn is set under STYLE.)

CAMERA (most important): isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. Every ground-level edge of every object slopes exactly 1 step up for 2 steps across (about 26.5 degrees). Parallel edges stay parallel and nothing gets smaller with distance. Vertical edges are perfectly vertical. Each building is seen from one corner: its front wall faces the lower left, one side wall faces the lower right, and the roof is seen from above.

LIGHT: sunlight from the top left. The front wall (lower left) is bright, the side wall (lower right) is clearly darker. On each roof, the slope facing the light is brighter than the other slope. The objects cast no shadows on the background.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Seven objects in two rows, with wide empty magenta gaps. Nothing touches, overlaps or is cut off.
NO BASE: no object stands on a slab, platform, plinth, tile, pavement, grass, soil or patch of ground. Walls, stilts, columns, the trunk, the lamp post and feet end directly on the plain magenta. The only ground in the picture is object 7, the road piece.
Top row, left to right:
1. A Malaysian kampung house: one storey raised on short stilts, a square plan, light honey teak walls and a steep deep terracotta roof. Walls and roof must be clearly different colours: light honey-coloured walls, strong red-orange roof. Two windows on each visible wall, with brightly painted lagoon teal shutters, open, and sun white frames. Wooden steps lead up to a lagoon teal front door. Plain magenta shows between the stilts.
2. A Malaysian two-storey shophouse: golden yellow painted walls with sun white trim and a hot coral clay tile roof. Upstairs, the front wall has three windows with jungle green shutters, open. Downstairs, a covered five-foot walkway with two sun white columns, level with the street, and an open shop front with a plain shaded inside and no goods. The front wall is a little longer than the side wall. Its signboard is completely blank.
Bottom row, left to right:
3. A tropical rain tree: a wide umbrella-shaped crown in lime green and jungle green, and a short strong honey teak trunk.
4. A street lamp: one slim jungle green post with one sun white lantern.
5. An adult man: short, neatly side-parted dark cocoa hair, plain lagoon teal shirt, jungle green trousers, dark cocoa shoes, facing the lower left.
6. A girl of about seven: dark cocoa hair in two short bunches, plain golden yellow T-shirt, lagoon teal shorts, dark cocoa shoes, facing the lower left.
7. One flat diamond-shaped piece of road, exactly twice as wide as it is tall: slate-grey asphalt, a pale sun white kerb and pavement along two opposite edges, and a dashed sun white centre line parallel to them. It has no thickness and no visible sides.

CONSISTENT SCALE: all seven share one scale. Heights: the adult is 1 unit, the girl 0.7, the doors 1.2, the lamp 2.2, the kampung house about 3, the rain tree about 3.5 and the shophouse about 4. The road piece is 4 units wide.
PEOPLE: charming, friendly chibi figures. The head is about 40 percent of the height, with a clear hairstyle, two simple dark eyes and a small friendly smile. The pose is relaxed: weight on one leg, arms loose, head slightly tilted. Never stiff, never a blank face.
ONE SET: buildings, people, tree, lamp and road share exactly the same line work, shading and level of detail, as if one artist drew them on one day. Houses are not more realistic or more detailed than people.

STYLE:
Crisp modern isometric pixel art, made of clearly visible square pixels that all have the same size and sit on one grid. The adult is exactly 48 pixels tall and everything else is in proportion. Straight, precise edges; isometric edges are clean 2-across-1-up pixel steps. Thin one-pixel outlines in a darker shade of each object's own colour, not black. Hard stepped shading with 4 tones per material; shadows shift towards cool blue-green. Medium, organised detail in big shapes: broad roof tile rows, wide timber planks, large leaf clusters. No detail is smaller than 2 pixels, except outlines, eyes and mouths. No blur, no smooth gradients, no half-pixels, no dithering noise.

LIMITED COLOUR PALETTE: use only these colours and their light and shadow versions: sun white #FFF4D9, golden yellow #FFBE3D, hot coral #F9603F, deep terracotta #B8412D, lime green #8FD14F, jungle green #1F8A53, lagoon teal #12A5A0, honey teak #C68B4A, slate #5F6F7A, shadow teal #1E3F4F, dark cocoa #3A2A24. Skin is warm tan #E3AE82. Window glass is always pale blue #A9D6E4. Honey teak appears only on the kampung house and the tree trunk. No pink, purple or magenta anywhere in the objects.

Clean silhouette for every object, easy to recognise when shrunk very small. Shapes are deliberate and tidy: no random clutter and no tiny decoration. No text, no letters, no numbers, no logos, no watermark, no labels, no frame, no grid lines.
Picture shape 4:3, landscape.
```

### Prompt C2 -> `c2-people`
```text
Create one picture: a character colour-mask sheet for a game. A program will replace each flat colour later, so exact flat colours matter more than beauty. This is a new picture, not an edit. Keep the body shapes and drawing style of the people in the previous picture, but none of its colours.

CAMERA: isometric game asset, 2:1 isometric projection, orthographic camera, no perspective. The figures are seen from slightly above, as in an isometric town. Sunlight from the top left.

LAYOUT: plain, completely flat background in pure magenta #FF00FF. Four separate figures in one row, all standing on the same line, with wide empty magenta gaps. Nothing touches or is cut off. No shadows on the background. No slab, base, disc or patch of ground: the shoes end directly on the plain magenta.
Left to right:
1. Adult, FRONT view: facing the lower left, face visible.
2. The same adult, BACK view: facing the upper left, away from us, no face visible.
3. Child, FRONT view: facing the lower left, face visible.
4. The same child, BACK view: facing the upper left, away from us, no face visible.

FIGURES: charming, friendly chibi people. The head is about 40 percent of the height. Each has a clear, simple hairstyle: the adult short and side-parted, the child a short bob with a fringe. Faces have two simple dark eyes and a small friendly smile. Plain short-sleeved top, plain long trousers, simple shoes. Bare head, empty hands. Relaxed pose, not stiff: weight on one leg, arms loose with a small gap to the body. The child is 0.7 times the adult's height. Front and back views have the same size, body shape and clothes.

EXACT COLOURS: these are not natural colours, and that is intended. Colour each part only with its own flat colours, listed as light, main, shadow. The main colour fills most of the part, with one shadow area on the lower right and at most one small light patch on the upper left:
- skin (face, neck, arms, hands): #FF8080, #FF0000, #990000
- hair: #80FF80, #00CC00, #006600
- top: #8080FF, #0000FF, #000099
- trousers: #FFFF80, #E0E000, #808000
- shoes: #00FFFF (light and main), #008080 (shadow)
- eyes, mouth and all lines: #3B2A1D
Skin is pure red, not pink, orange or natural skin. Each colour is a solid flat area with a hard edge. No gradients, no blended edges, no texture, no glow, no other colours.
Draw a one-pixel #3B2A1D line wherever two parts meet and all the way round each figure, so that red never touches blue and no part touches the magenta.

SHAPE STYLE: crisp pixel art made of clearly visible square pixels on one grid. The adult is exactly 48 pixels tall and the child 34. Colour areas are hard-edged blocks of whole pixels.

Clean silhouette, consistent scale, limited colour palette (only the colours above). No text, no numbers, no logos, no watermark, no labels.
Picture shape 4:3, landscape.
```
