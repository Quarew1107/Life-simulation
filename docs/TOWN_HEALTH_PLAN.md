# Town health strip: plan (Dec 17 2026, for the owner's approval)

**Goal:** make the town's "silent" systems readable at a glance. The tester found that government debt, prisons and job shortages all change a lot, but nobody notices, and that a crime index of 116,667 means nothing to a player. This is idea 3 of the "do soon" list (evening retest, Add 3 + Remove 9).

## What you see
**A strip of 5 small chips at the top of Town → Overview**, just under the Town records. Each chip has a word, a colour (green / amber / red) and a number. Hovering a chip explains it, and clicking it opens the tab with the details.

| Chip | The word | The number | Colours |
|---|---|---|---|
| 🛡 **Safety** | calm / lively / dangerous | crimes compared with the country's average | below 0.8× green, up to 1.5× amber, above red |
| ⛓ **Prison** | normal / high / very high | % of adults in prison | under 0.5% green, under 2% amber, above red |
| 💼 **Jobs** | plenty / tight / scarce | % of working-age adults without work | under 5% green, under 12% amber, above red |
| 🏛 **Town finances** | healthy / borrowing / strained / austerity | debt per person | the treasury's own measure: no debt, under half a year's income, up to a year's, more |
| 🙂 **Mood** | happy / mixed / unhappy | the middle 80% of people, e.g. "55-85" | median 65+ green, 50+ amber, lower red |

**Also:**
- **The Crime tab** shows the band word ("lively") in large type, with the old crime index as a small number underneath. That replaces the meaningless 116,667 headline.
- **A chip that turns worse** (for example finances going from "borrowing" to "strained") gives a small message: "Town finances strained: the council has stopped hiring." That makes the consequences that already exist visible. The hiring freeze and austerity laws are already in the game, but players never saw them.
- **The year-in-review card** gets the same 5 words as one extra line, so you can compare years.

## How it's built (safe for the stored fingerprints)
- **Screen only:** the strip reads numbers the game already keeps (crime rates, prison stays, the monthly history, the treasury and debt, happiness). Nothing in the simulation changes, there are no news lines, and every town history and stored fingerprint stays the same.
- **The warning messages** are screen messages too, not news lines, for the same reason.
- **When something is switched off** (crime, government or Classic rules), that chip is left out.
- **Translations:** texts in all 5 languages, and a fit check in each.
- **Tests:** the bands on hand-picked numbers, and a test that the strip changes nothing in the town. Then the full suite and HANDOFF.

## Questions for you
1. **The 5 chips:** keep these, or swap one (for example housing / rents, or inequality)?
2. **The messages when a chip turns worse:** keep them, or is the strip itself enough?
3. **Where it lives:** only in Town → Overview, or also as a thin bar under the race box on the map (5 coloured dots, always visible)?
