# Test counts

Written by `python tools/test.py` after a full green run; do not edit. Other documents point here instead of repeating numbers.

| Part | Checks passed | Failed | Groups |
| --- | --- | --- | --- |
| Browser (headless Edge, a fresh page for each group) | 1,748 | 0 | 126 |
| Game page (`index.html`, `tools/game-checks.js`) | 128 | 0 | 25 |
| Node (the same groups; 21 need the drawn page and run in the browser only) | 1,540 | 0 | 105 |
| Website copy (`dist/`): build, start, save, load, no outside requests | works | 0 | |

Last full run: 2026-12-24, on top of commit 795804b.

Groups that need the drawn page: abroadTests, buildingArtTests, compareTests, dec23Tests, festivalArtTests, freshLookTests, heritageSetupTests, homeKindTests, inkTests, isoRoomTests, isoTests, memoryTests, oneViewTests, peopleArtTests, publicRoomTests, roomTests, seasonsTests, talentArtTests, townScreenTests, turnTests, workTests.
