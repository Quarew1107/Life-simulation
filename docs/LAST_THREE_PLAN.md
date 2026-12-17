# The last three "do soon" ideas (Dec 17 2026; the owner said "continue the rest")

These are small, because most of each already exists. They are done one at a time, each with tests. The owner reviews the whole set at the end.

## 1. Continue as your child (Add 5)
**What exists:** when your character dies or leaves town, the life-ending screen already lists the heirs, family in town, someone of the same age, a random person and a search.

**The change:** one big button at the top of that screen, "Carry on as Aisha, your daughter (24)", for the best heir:
1. the oldest child living in town who is 16 or older;
2. otherwise the oldest grandchild living in town;
3. otherwise the oldest child at all.

The full list stays underneath it. Your family saga becomes the obvious next step.

## 2. Memory callbacks (Add 6)
**What exists:** 40 "callback" moments already bring back an earlier choice years later ("You still have the toys you kept..."). The 10 moments added on Dec 16 leave memories, but nothing calls them back yet.

**The change:** 6 new callbacks for those memories:

| Callback | Comes back from | When |
|---|---|---|
| CB-301 Grandma's story | `grandma_story` | at 12-17: you tell it to a younger child |
| CB-302 The first savings | `first_savings` | at 18-30: your first bank account |
| CB-303 The kindergarten gate | `tadika_cling` | at 25-45: you walk your own child to kindergarten |
| CB-304 An old friend remembered | `lost_friend` | a year or more later: their birthday comes round |
| CB-305 The care plan | `care_plan` | at 75+: the plan is put to use |
| CB-306 The doctor you ignored | `ignored_doctor` | 2+ years later: a health scare |

Each has 3 choices with small effects, in the same data format as the others. Texts in 5 languages.

## 3. A "Lab" for the developer tools (Remove 6)
**What exists:** "Compare with Classic rules" sits in Town → Overview, where players see it every time. Calibration is only on a separate developer page.

**The change:** the Compare button leaves Town → Overview. The Menu gets "Lab: compare with other rules", which opens the same Compare window. Compare stays fully available, just out of the way.

## Safety
- (1) and (3) are screen changes.
- (2) changes only played lives: no town fingerprint moves.
- Tests for each, the full suite, then HANDOFF, a commit and a push.
