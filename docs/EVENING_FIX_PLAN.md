# Evening retest (Dec 16 2026): fix plan

Source: the owner's `Life-Simulation-Evening-Retest-2026-12-16.md`, a retest of main `3a3ddc7`.

**The short version:**
- Nearly every overnight fix was confirmed.
- The tester found 14 smaller problems and 7 design questions.
- The tester also made a list of 28 fun ideas.

**Same rules as last time:**
- no stored fingerprint moves without asking;
- every new text goes into all 5 languages;
- one theme per commit;
- full suite before each push;
- no push without asking.

---

## Batch 1: bugs that need no decision (about 1 session)

| # | Problem (report §) | Fix |
|---|---|---|
| 1.1 | First screen: the setup window is already open when the page loads, so the town behind it never becomes "inert". 38 of 45 Tab presses escape into the town (§3.1). | Run the dialog check once at start-up. Esc on the very first setup does nothing until a town exists. |
| 1.2 | In dialogs, one Tab press per loop lands on the page itself and focus disappears (§3.14). | Keep Tab inside the dialog's own buttons. |
| 1.3 | Malaysian words abroad, part 1: the report row "Windfalls (luck, Year-1 RM)" in £/$ towns; the Great Reset description says "EPF" in a China report (§3.3). | Use the country's currency and pension names, as the setup cards already do. |
| 1.4 | Malaysian words abroad, part 2: the Place tab calls UK/US/China homes "Kampung house", "PPR flats", "Shoplot" (§3.4). The region map legend is fixed English with "Kampung" (§3.5). | Take the names from the country pack (`housing.js` already has them) and translate the legend. |
| 1.5 | A broken cast list fed straight into the game (an edited save or settings) crashes with a raw error (§3.7). | Clean the list inside the engine, not only in the screen. Warn when a cast is over about 100 people. |
| 1.6 | Phones: the setup's Start/Next button is below the screen edge with no hint (§3.12). | A sticky bottom bar, like the cast creator's. |
| 1.7 | Small leftovers (§2, §3.14). | Escape the age in setup; fix `sport.undefined` in one refusal message; show the death summary's **peak** worth (it reads 0 after the estate is shared out); `God.requestFate` returns a small answer, not the whole world. |
| 1.8 | Advanced settings accept nonsense, e.g. founders aged 500, adults at 5, twins 200% (§3.13). | A range table with a friendly message, like the existing checks. |
| 1.9 | Test tools: in Node, three screen modules aren't loaded, so one test group crashes and stops the whole run (§3.8). One `mobilityTests` failure is unconfirmed (§3.9). | Load those modules; let one crashing group fail alone instead of stopping the run. Rerun `mobilityTests` alone in Edge. (Node still can't be tested here.) |

**Fingerprints:** none of these change how residents decide. Item 1.5 only cleans input that was already valid, and I will check that cast towns still match their stored values.

## Batch 2: Play a Life pacing (about 1 session)

| # | Problem (report §) | Fix |
|---|---|---|
| 2.1 | Everyday adult moments repeat 20 to 42 times in one life (market, festival, check-up, promotion). The new wordings changed the text, not how often they come (§2). | Each repeat waits longer than the one before (the 2nd waits twice as long, the 3rd three times...). After a few repeats it goes into the journal on its own instead of asking. |
| 2.2 | The senior clinic fired up to 12 times in a life; a grandchild's day up to 14 times (§3.11). | Clinic: only after health has really dropped. Grandchild: only at a real milestone (birth, first school day, graduation, wedding). |
| 2.3 | Grandma's story (ages 3 to 5) never fires for first-generation children: founders' children have no grandparents in town (§3.10). | When there is no grandparent, an elderly neighbour tells the story. A new wording in 5 languages. |
| 2.4 | Some choices the game shows sometimes give an error when picked (§3.14). | A test that every choice shown as available really works; fix whatever it finds. |

**Fingerprints:** these change only played lives. The town fingerprints are untouched; I will check the Play a Life tests.

## Batch 3: translation clean-up (small)

About 1,600 life-moment texts exist twice in each language. The copy in the main file is dead (the moments file wins), so editing it does nothing (§2). I'll remove the dead copies, after checking that the copy we keep is the one shown on screen.

---

## Your decisions (report §8). My recommendation first

1. **Zakat outside Malaysia.** Muslims in the UK, US and China really do pay zakat, so I recommend **keeping it**. But the report line should show only when someone paid zakat, and say "Zakat (Muslim residents)". The setup help should not promise it for every country. *(Your earlier open question; it's the same one.)*
2. **Cast founders starting with up to RM1bn.** I recommend **allowing it, but marking the town "sandbox"**, as God Mode's Fate does. The goal then shows "not counted: sandbox start" instead of a normal win.
3. **Prison numbers 1.9 to 4.5 times the real figures** (UK the worst; 11 to 20% of a small harsh town in prison). I recommend a **separate calibration task**: shorter UK sentences and more cases cleared, tested over many seeds. It *will* move stored fingerprints, so it needs your yes first. Not part of these batches.
4. **The RM100M goal nobody reaches.** I recommend **keeping RM100M as the "legend"** and making the milestone race (idea 1 below) the everyday game.
5. **Towns of newcomers** (UK/China have few births, so migration keeps the towns alive). This is realistic, so I recommend **keeping it** and adding one report line: "born here vs moved here".
6. **Deaths in Eternal Life.** The scenario already says illness, accidents and crime can still kill. I recommend **only** adding the cause to the death news ("…died in an accident"), no rename.
7. **Lives that end because the family moves away** (5 of 12 test lives, including a 5-year-old). I recommend:
   - **while your character is a child, the family stays in town;**
   - **adults and seniors are asked first** ("Move away? This ends your story here"), and "Stay" is allowed.

   This changes played worlds only.

---

## The 28 suggestions (report §7): what I recommend

**Do soon** (small, high fun; I'd plan each with a demo first):

| Idea | Why |
|---|---|
| Milestone race board + celebrations (Add 1) | Gives the town a race that's actually winnable; it pairs with decision 4. |
| Year-in-review card each new year (Add 2) | Turns watching into following a story; the data already exists. |
| Town-health strip + crime as a band ("calm / lively / dangerous") (Add 3, Remove 9) | Makes debt, prison and jobs visible; replaces the meaningless 116,667 crime number. |
| "Continue as your child" offered at every ending (Add 5) | One life becomes a family saga. Succession already exists; it just isn't offered prominently. |
| Memory callbacks (Add 6) | Moments already set memories; later moments can mention them. Cheap and very story-like. |
| Hide developer tools behind a "Lab" entry (Remove 6) | Compare and calibration are for you, not players. |

**Later, bigger** (each its own plan):
- the life goal at 16 to 18, scored at death (Add 10);
- grouping the 117 plan buttons into about 12 (Remove 1);
- merging Sport + Talent into "Pursuits" (Remove 2);
- the story camera that slows down for big moments (Add 4);
- challenge cards (Add 7);
- more God Mode actions (Add 8).

**Not now or no:**
- **Yearly director choice cards (Add 11):** they change how the town runs, so they would move fingerprints.
- **Map overlays (Add 13):** wealth, class, religion and crime overlays **already exist** in the View menu. The tester missed them, so maybe they need to be easier to find instead.
- **8 speeds down to 4 (Remove 8):** hold.
- **Merge God Mode and My Cast (Remove 5):** hold.
- **Merge the charts into one "Almanac" (Remove 7):** hold.
- **Hide regions until later (Remove 10):** hold.
- **Rivalry, life book, photo mode, guided first-year goals (Add 12, 15, 17):** later.
- **"What if?" replay (Add 16):** Compare already does most of it.

**Agree:** no new simulation systems until this game layer exists (Remove 11).

---

**Proposed order:**
1. Batch 1, then Batch 2, then Batch 3, each tested, committed and reported to you.
2. Then your decisions 1, 2, 5, 6 and 7 (small, once you've answered).
3. Then the "do soon" ideas, one at a time with a demo.
4. Prison calibration (3) only if you want it.
