# Milestone race: plan (Dec 16 2026, for the owner's approval)

**Goal:** make the town a race people can actually win. RM100M stays the "legend" (your decision 4). The everyday game becomes a race for a set of town records that are reachable within one session.

## What already exists
- The engine already records who was **first** to pass RM1M, RM10M and the goal (`w.firsts`). It writes a news line for each.
- The Town tab already lists them in a small card, under "Race to RM100M".
- The goal box (top left) shows the goal, the richest person, and a bar to the next money milestone.

## What I propose

### 1. The goal box becomes the race box
- **Title:** "Race to RM1.00M". It switches to "Race to RM10.00M" once someone wins the RM1M race.
- **Below the title:** the leader, their worth, a bar with the percentage, and the 2nd and 3rd place.
- **A small last line:** "Legend: RM100M", which opens the full record list.
- Clicking a name follows that person, as it does now.

### 2. The record board: a new card at the top of the Town tab
Eight "first in town" records. Each shows the winner's name, the year and their age. Before anyone wins it, it shows the best candidate so far.

| Record | Won when |
|---|---|
| First RM100k saver | someone's worth passes RM100k |
| First millionaire | RM1M (exists) |
| First RM10M fortune | RM10M (exists) |
| First millionaire family | a household together passes RM1M |
| First pro athlete | a sport contract |
| First pro artist | a talent contract (music, art, acting, e-sports) |
| First born-here graduate | someone born in town earns a degree |
| First to turn 100 | a resident's 100th birthday |
| (The legend) | RM100M: the goal, as now |

### 3. Celebrations when a record falls
- A gold toast: "🏆 Aisha Rahman is the first millionaire in Bandar Rezeki!". Clicking it follows her.
- A firework burst over the winner's home on the map, using the festival fireworks art, plus a short chime.
- At fast speeds the game does **not** slow down. The toast and the firework still show, and they stay in the news.
- The report gets a "Town records" table, listed after the existing "first to RM1M" lines.

### 4. How it's built (safe for the stored fingerprints)
- The new records are written to `w.records` once a month (people's worth, family, contracts, age), with no dice and **no news lines in the engine**. That way the town histories and the stored fingerprints stay the same.
- The toast and firework are drawn by the screen when it sees a new record.
- The report table adds text, so the 3 stored report check-values **will change again**. I'll ask you before updating them, as last time. The alternative is to keep the records table out of the report.
- Old saves get their records from the next month on; records won before that are not lost, because the RM1M and RM10M firsts are already saved.
- Texts in 5 languages, tests for each record, then the full suite.

## Questions for you
1. **The eight records:** keep this list, remove some, or add your own ideas?
2. **The report table:** include it (the report check-values change; I'd ask before updating) or leave it out?
3. **Celebrations:** is the firework + chime enough, or do you also want the game to slow down briefly to show it?
