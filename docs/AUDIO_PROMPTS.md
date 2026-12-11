# New game audio, step 1: the Gemini prompt sheet (Dec 2026)

The goal is to replace every sound in `Sound effects/` with ones the owner may use commercially:

| Kind | How it is made |
|---|---|
| The 10 music tracks | Gemini (Lyria), by the owner, with the prompts below |
| The short effects (click, chime, fanfare, bells, jingle, cha-ching) | `tools/make-sfx.py`: built from pure tones, owned outright |
| Real-world noises (train horn, car honk, fireworks) | CC0 sound libraries (free for any use, no credit needed), or the script |

Keep the same file names and the game plays the new sounds with no code change.

## How to generate (owner)

1. Open Gemini and paste one prompt at a time. Generate 2 or 3 versions of each and keep the best.
2. Download the best version (the highest quality offered) into a new folder, `Sound effects new/` in the project.
   Name it with the **file name** from the table (for example `calm daytime.mp3`).
3. Fill in the record below for every track you keep (date, tool, which version). Google's commercial terms for
   generated music are not fully settled yet, so this record is your proof of where each track came from.
4. Don't worry about the exact length, a clean ending or the loudness. Step 3 trims, loops and levels every track.

### Rules for every prompt (already written into each one)
- **Instrumental only, no singing.** Words would be in one language, and the game has four countries and two
  languages.
- **No artist, band, song or game names.** Gemini refuses those, and they are a copyright risk.
- **One shared style:** a warm, modern, "cozy life simulation" sound that suits a small pixel-art town. The tracks
  should feel like one game.
- Loop tracks should **end the way they began**, so the joins can't be heard.

## The 10 tracks

The length is the current track's length. Anything close is fine.

| # | File name (keep it exactly) | When it plays | Length | Loops? |
|---|---|---|---|---|
| 1 | `setup-screen theme.mp3` | The setup screen, before a town starts | ~2 min | yes |
| 2 | `calm daytime.mp3` | Normal days in town (the track heard most) | ~3-4 min | yes |
| 3 | `Night city.mp3` | Normal nights in town | ~2 min | yes |
| 4 | `upbeat “boom” track.mp3` | The economy is booming | ~1.5-2 min | yes |
| 5 | `melancholy “recession” track.mp3` | A recession | ~3 min | yes |
| 6 | `end-of-run report theme.mp3` | The end-of-run report | ~3 min | yes |
| 7 | `Hari Raya festival cue.mp3` | Hari Raya begins (Malaysia) | ~1-2 min | once |
| 8 | `Chinese New Year festival cue.mp3` | Chinese New Year begins | ~1-1.5 min | once |
| 9 | `Deepavali festival cue.mp3` | Deepavali begins | ~1-2 min | once |
| 10 | `christmas festival cue.mp3` | Christmas begins | ~1-2 min | once |

### 1. Setup screen theme
> Instrumental background music for the title and setup screen of a cozy life simulation game about a small town.
> Hopeful and curious, like the moment before a story begins. Soft piano melody over warm synth pads, light
> plucked strings and gentle mallet percussion, about 90 BPM. Simple and memorable, not busy, so players can read
> and make choices. No vocals. Seamless loop: the ending flows back into the opening.

### 2. Calm daytime
> Instrumental background music for a peaceful daytime in a small town in a cozy life simulation game. Relaxed,
> warm and content: people walking to work, children at school, shops opening. Acoustic guitar and soft piano,
> light marimba, brushed drums, a gentle bass, about 85 BPM, major key. Even, steady energy with no big climax, so
> it can play for a long time without becoming tiring. No vocals. Seamless loop: the ending flows back into the
> opening.

### 3. Night city
> Instrumental background music for night time in a small town in a cozy life simulation game. Quiet, dreamy and
> a little lonely, with street lights and a few lit windows. Soft electric piano, warm pads, a slow lo-fi beat and
> a mellow bass, about 70 BPM. Calm and smooth with no sudden changes. No vocals. Seamless loop: the ending flows
> back into the opening.

### 4. Boom
> Instrumental background music for an economic boom in a cozy life simulation game: new shops opening,
> everyone has work, the town is busy and optimistic. Upbeat and bright but not frantic: funky clean electric
> guitar, piano chords, bass, claps and light drums, about 115 BPM, major key. Confident and cheerful, still
> background music. No vocals. Seamless loop: the ending flows back into the opening.

### 5. Recession
> Instrumental background music for an economic recession in a cozy life simulation game: shops closing, people
> worried about money and jobs. Melancholy and thoughtful but not hopeless: slow solo piano with soft cello and
> sustained strings, minor key, about 65 BPM, plenty of space between the notes. Gentle enough to play for a long
> time. No vocals. Seamless loop: the ending flows back into the opening.

### 6. End-of-run report theme
> Instrumental music for the end of a life simulation game, while the player reads the story of their town over
> many years. Reflective and warm, bittersweet and proud, like looking through an old photo album. Piano and
> strings with a soft acoustic guitar, building gently in the middle and settling again, about 75 BPM. No vocals.
> Seamless loop: the ending flows back into the opening.

### 7. Hari Raya festival cue
> A short, joyful instrumental piece celebrating Hari Raya Aidilfitri in a Malaysian town in a cozy life
> simulation game. Festive Malay-style music in a modern, family-friendly style: kompang hand drums, rebana,
> accordion and gambus or plucked lute, a bright happy melody, about 110 BPM. Warm and welcoming, like families
> visiting each other's open houses. No vocals. A clear beginning and a satisfying ending.

### 8. Chinese New Year festival cue
> A short, joyful instrumental piece celebrating Chinese New Year in a cozy life simulation game. Festive and
> lucky: erhu and dizi carrying a bright melody, guzheng, with lion-dance drums, gongs and cymbals, about 120 BPM.
> Lively and family-friendly, modern and clean. No vocals. A clear beginning and a satisfying ending.

### 9. Deepavali festival cue
> A short, joyful instrumental piece celebrating Deepavali, the festival of lights, in a cozy life simulation
> game. Warm and glowing: sitar and bansuri flute carrying a bright melody, tabla and dholak rhythms, a soft
> tanpura drone, about 105 BPM. Festive and family-friendly, like oil lamps lit along every house. No vocals. A
> clear beginning and a satisfying ending.

### 10. Christmas festival cue
> A short, joyful instrumental piece celebrating Christmas in a cozy life simulation game. Warm and festive:
> sleigh bells, glockenspiel and celesta with soft strings, piano and a light swing rhythm, about 100 BPM, major
> key. Cozy and family-friendly, an original melody (not a known carol). No vocals. A clear beginning and a
> satisfying ending.

### If a result is not right
Add one change to the end of the prompt and generate again, for example: "slower", "fewer instruments", "softer
drums", "less busy melody", "more festive", "brighter", "without the drums at the start".

## Record (fill in for every track you keep)

| # | File | Date made | Tool and model (for example Gemini app, Lyria 3.5) | Prompt changes | Notes |
|---|---|---|---|---|---|
| 1 | setup-screen theme | | | | |
| 2 | calm daytime | | | | |
| 3 | Night city | | | | |
| 4 | boom | | | | |
| 5 | recession | | | | |
| 6 | report theme | | | | |
| 7 | Hari Raya | | | | |
| 8 | Chinese New Year | | | | |
| 9 | Deepavali | | | | |
| 10 | Christmas | | | | |

## Effects made by code (step 1 demo; all 13 done and in the game Dec 11 2026)

`python tools/make-sfx.py` writes its sounds to `Sound effects new/`; `python tools/make-sfx.py --install` also
replaces the game's files in `Sound effects/` (same names, levelled to the old sounds' loudness; the old ones are kept
locally in `Sound effects old/`). All 13 effects are made this way, including the train horn, car honk and fireworks
(the owner chose code over sound libraries on Dec 11 2026). They are built from tones, shaped noise and a small
echo, with no recording or sample, so the project owns them outright. Compare old and new with
`tools/sound-board.html` (through the local server). To change one, edit its function in the script and run
`python tools/make-sfx.py "<name>" --install`.

## Step 3 (music): done Dec 4 2026

`python tools/prep-music.py` turns the downloads in `Sound effects new/` into the game's tracks in `Sound effects/` (cuts the fade-out, crossfades the loop join, levels loops to -20 dB and festival cues to -17 dB). To replace one track later, put the new download in `Sound effects new/` with the same name and run the script again.
