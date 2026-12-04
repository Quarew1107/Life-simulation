# Tester 1 - new player trial

Browser pane viewport was 1024x768 (screenshots 800x600). About 30 actions.

## (a) First impressions
- The game opened on the "Create a new world" screen, not on a town. It is tidy: Play a Life toggle on top, 1 Choose a world (13 presets), 2 Your town, then Advanced settings collapsed ("48 more"). A yellow note says RM100M is rarely reached. Simple enough, and defaults are sensible.
- The pixel-art town is charming and detailed. Selecting a person zooms the map to them and shows a large profile card (net worth, cash, EPF etc.).
- Welcome card ("100 strangers each try to reach RM100M. Nobody is controlled") plus a key list is a good start. The goal bar at the top (progress to RM100M) is clear.
- Play a Life works at once: a random resident (Naim Rahman, 43, despatch rider) with Hub / Planner / Story views, health/happiness/stress rings, "People who matter", a plan bar for tomorrow, and a "Do something" menu. "Live on until something happens" is a friendly button. The auto-decided everyday events ("Naim decided: Buy a folding drying rack (keeps things steady)") read well.
- The Chinese version looked complete in the text I read.

## (b) Confusing or hard to use
- **Setup dialog cannot be closed.** Where: New world screen (opened at start and from the New world button). Escape and clicking outside did nothing; I found no Cancel button (maybe at the very bottom; I did not scroll there in the second visit). Suggestion: add a visible X/Cancel, and let Escape close it when a world is already running. (Note: the welcome text says "Esc close".)
- **Language switch is only inside the New world dialog.** There is no language control on the main screen. A Chinese-speaking player would have to know to open New world. Also changing it there changes the running game's language immediately, which is nice, but not obvious.
- **Play a Life toggle feedback.** After my click the screenshot still showed the toggle knob on the left (looks off), although the options had appeared. A later screenshot showed it properly on. Might just be an animation delay; unsure.
- **Top bar wraps when speed is 1d/s.** The label "1d/s · fast-forward" wraps to two lines and pushes the toolbar down, so the map jumps by about 15px. Looks slightly janky on a small window.
- **Small window:** the map area is narrow (about 520px) and the first screen shows only part of the town; the side panel takes a lot. In Story view the left Story panel plus the right panel show the same hero card twice (Hub card repeated under the Story tab), which feels redundant.
- **Time keeps running while the "Do something" menu is open** (13 Jan to 16 Jan). Could surprise a new player choosing carefully. Might be intended.
- Meaning of "Story" speed vs 1d/s is only in a tooltip; a new player does not know which speed to use for Play a Life.
- No decision that needed me came up in the short time (only two auto-decided everyday ones), so I could not judge the important-decision pop-up.

## (c) Possible bugs
- Escape not closing the New world dialog, even though the welcome card says "Esc close" (seen three times; may be intended for first-run only).
- Speed 1d/s with the date barely moving at first: right after start the date stayed 1 Jan then advanced; likely only the hidden pane throttling. Not a confirmed bug.
- No console errors (read_console_messages with onlyErrors returned nothing).

## (d) Chinese screen notes
- New world dialog, Hub, Story view, plan bar, Do something menu, event log and tab names all appeared in Chinese in page text, including sentences like "Naim自己决定：付费请人送食品（求稳）。" and date format "第1年1月18日".
- English left over: only names (Naim Rahman, Iman) and the top-bar words in the screenshots were hard to read at small size; I did not see untranslated UI strings. The "RM" currency and "B40/M40/T20" stay as expected.
- I did not check layout/cut-off of the top bar in Chinese closely (only a low-res screenshot of the dialog, which looked fine). Switched back to English at the end.

## (e) Usage
- About 30 browser actions (clicks, scrolls, keys, form inputs, JS reads), plus about 12 find/read/get_page_text calls. Screenshots: about 17 (most at 0.5-0.7 scale).
