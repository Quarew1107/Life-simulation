# Tester 3 (bug hunter) report

Trial run, about 6 script runs. All scripts are in `docs/playtest/scripts/`. No existing file was edited, nothing was committed or pushed. `Prompt for later.txt` and `Idea/` were not opened.

## Findings

### 1. Tiny towns: almost no births in the first years (suspicious, not confirmed as a bug)
- **Severity:** suspicious
- **Reproduce:** `docs/playtest/scripts/t3-tinybirths.js`. Malaysia, 20 founders, default settings (fertility `national`), 6 years, three seeds (`t3x1`, `t3tb2`, `t3tb3`). Births are counted as new person ids that appear in `w.living`.
- **Observed:** `t3x1` had 0 new ids in years 1 to 6 and the population stayed at 20 (19 in year 6). `t3tb2` had 0 new ids in years 1 to 4. `t3tb3` had 0 new ids in years 1 to 4 too. Deaths did happen, so the population drifted down and up slightly.
- **Expected:** not clear. A town of 20 with a low birth rate may be designed to look like this. The question is whether it is intended.
- **Re-run:** `t3x1` with 20 founders gave the same pattern in two separate runs (`t3-extremes.js`, which showed pop 20 for years 1 to 5, and `t3-tinybirths.js`). So the zero-births result for that seed is repeatable. The id-counting method is my own guess and I did not check that births always create new ids, so treat this as a question for the owner, not a confirmed bug.

## Tested and fine

- **Four countries, two seeds each** (`my`, `uk`, `us`, `cn`; 120 founders; 8 years; `t3-countries.js`). No exceptions. No NaN, Infinity or undefined in net worth, happiness or stress. No ages below 0 or above 120. `checkInvariants()` returned nothing in all eight towns. Population stayed at 113 to 131.
- **Save and load round trip** (`t3-saveload.js`). Malaysia and UK, saved at year 3, then both worlds stepped one more year. `hash()` and `stableHash()` matched at load and after the extra year. Population matched (108 and 100).
- **Extreme settings** (`t3-extremes.js`, 6 years each, with an invariant check every year):
  - tiny town: 20 founders, Malaysia, defaults;
  - harsh: 150 founders, US, volatile economy, safety net off, expensive education, unequal wealth;
  - high fertility plus grid layout: 120 founders, China;
  - low fertility, society off, talent off: 120 founders, UK.
  
  No exceptions. No non-finite values. No invariant messages. No extinction. Unemployment stayed between 0% and 27%, which looks reasonable. The harsh town stayed at 140 to 144 people and did not collapse.
- **Play a Life with auto-decided choices** (`t3-player.js`, 4 years, Malaysia and UK, adult start). The played person stayed alive, with no exceptions in `autoDecide` or `step`, and no non-finite values. No invariant messages. Each run made 5 to 6 decisions, which may be low but is not clearly wrong.
- **Play a Life save and load round trip** (`t3-player-saveload.js`). UK, adult, saved at year 2, then one more year. Hashes matched, and the played person existed in both worlds.

## Script runs
About 6 runs in total: countries, saveload, extremes, player, tinybirths, player-saveload.

## Top 3
1. Tiny-town births (suspicious): no new people in the first years of a 20-founder town. Confirmed twice on seed `t3x1`, but it may be intended.
2. No crashes, invariant errors or non-finite numbers in any of the 4 countries, the extreme settings, or the Play a Life runs.
3. Save and load round trips match exactly, both with and without Play a Life active.
