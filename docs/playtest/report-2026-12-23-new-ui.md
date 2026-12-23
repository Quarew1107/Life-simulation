# Playtest of the new interface (Dec 23 2026)

Step 9 of `docs/NEW_UI_BUILD_PLAN.md`: the real game (`index.html`) after steps 1 to 8, in all three looks (Heritage house, Evening, High contrast). Played by Claude with scripts in a hidden browser that press the real buttons, and by looking at the pictures. **Result: ready for the owner to play. Eleven faults found, all fixed. No rule and no stored fingerprint changed.**

## What was played
| Test | Result |
|---|---|
| Long run at top speed: 300 founders, 6,021 days (16 years), drawn all the time, half in Heritage house and half in Evening | 0 faults, memory steady at 86 MB, 56 to 64 days a second. The same town run without drawing ends exactly the same |
| Whole lives with the real buttons: one from birth to 86, one adult to 75 (High contrast), two from birth to the mid-40s (one in Evening) | 1,586 decision cards, all answered; both deaths led on to an heir; 0 faults |
| UK, US, China, and a group of three towns at top speed | 0 faults |
| Saves made with real older versions (Dec 16: Varied streets with a played life, Real streets; Nov 25: rules revision 12), in browsers that still had an old colour theme saved | All open, keep their own streets, and live on for 30 days with 0 faults |
| Every section, the menu and the Appearance page in 5 languages, on a small laptop (1366x640) and a phone (390x844), the three looks shared out over them: 81 screens | No errors, no unreadable text, no lost words |
| Every dialog (newspaper, stock market, fate, challenges, compare, tour, setup) in Heritage house (large window), Evening (large and phone) and High contrast (phone): 28 screens | No errors, no unreadable text |
| Keyboard only: start, Tab through the page, move and turn the map, open and close the menu and a dialog | Works; two faults fixed below |

## Found and fixed
1. **Phone: the home you look into was half hidden behind the open panel.** The map now uses the part between the date and the panel, and a selected person moves there too.
2. The walls and floor of a room stayed behind when the room moved up or down (came to light with fix 1; now also a test).
3. Phone: "Add a person" was missing from the menu (hidden since the time it was a button in the top bar).
4. Phone, Evening: the map button lay on top of the open menu.
5. The round section buttons stayed open over the panel when a wide window became narrow, and did not come back when it became wide again.
6. Heritage house: the line about the economy ("Boom economy") was too pale: 3.4 to 1, now 4.9 or more in every state. Other text that takes its colour from a gang, a class or a sector is darker too.
7. Appearance page: after choosing a look with the keyboard, the keyboard lost its place. The arrow keys now go through the looks as well.
8. Phone: filter buttons, tabs and the panel's handle were small for a finger (17 to 34 px high); now 24 to 40 px.
9. Phone: a panel at full height slid under the date card.
10. Phone: the whole stock market window scrolled sideways; now only its table does.
11. Heritage house: a leftover yellow box behind the mood line, from the old theme.

## Not checked
- A real phone or tablet (only phone-sized windows), a screen reader, and other browsers than Edge.
- Chinese, Japanese, Korean and Spanish were checked for fit, not for wording.
