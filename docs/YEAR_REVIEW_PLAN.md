# Year in review: plan (Dec 17 2026, for the owner's approval)

**Goal:** turn watching into following a story. Each new year, a short card tells you what happened in the year just ended. Every 5 years it becomes "The story so far". This is idea 2 of the "do soon" list (evening retest, Add 2).

## What the card shows
**Year 6 in Bandar Rezeki**

1. **The headline:** the year's biggest story, picked from that year's news in this order:
   - a goal win or a town record;
   - an election result;
   - the death of a leader or of one of the 10 richest;
   - the biggest new business;
   - otherwise, the biggest wedding or family news.
2. **Three numbers, with their change since last year:**
   - people (+12);
   - median wealth (+4%);
   - happiness (−2).
3. **Who rose and who fell:** the biggest gain and the biggest loss in net worth over the year, by name. Clicking a name follows that person.
4. **The year in brief, one line:** births, deaths, new businesses, records set. For example: "38 born · 21 died · 6 new businesses · 1 town record".
5. **Every 5 years: "The story so far".** Small lines showing the population, median wealth and the richest fortune since Year 1, plus the 3 biggest stories of those 5 years.

## How it appears
- A card in the lower left of the map, above the news ticker. It does **not** pause the game. It disappears after about 15 seconds, or stays while your mouse is over it, and has a close button.
- At the fastest speed (MAX / turbo) there is no pop-up. The card only goes to the archive.
- **Archive:** a "Years" list in the News section, where you can read any year again. Saved with the town.
- **Settings:** View menu → "Year in review" on/off.
- **Play a Life:** the card adds one line about your character ("Your year: started secondary school, made 2 friends").

## How it's built (safe for the stored fingerprints)
- At the year's end, the engine writes a small summary to `w.yearbook` (numbers, names and a few news references). It only reads, like the town records: no dice and no news lines. Town histories and stored fingerprints stay the same, and there's a test for that.
- The headline reuses the news line's own text, so it already appears in all 5 languages. The card's own labels get new texts in all 5 languages.
- The report is **not** changed, so the report check-values stay as they are.
- A town loaded from an older save starts its yearbook from the next new year.
- Tests, a screenshot in each language, the full suite, then HANDOFF.

## Questions for you
1. **The pop-up:** keep the self-closing card that doesn't pause the game, or should a new year pause the game until you close the card?
2. **"The story so far" every 5 years:** keep it, or only the yearly card?
3. **The Play a Life line about your character:** include it now, or later?
