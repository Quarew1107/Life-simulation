# Plan: fixes from the overnight playtest report (Dec 16 2026)

Source: `Life-Simulation-Overnight-Report-2026-12-16.md` (owner's Downloads; tested commit `d0c7c52`, which is still
the tip of `playtest`). Status: **waiting for the owner's approval**. Nothing has been changed yet.

## Ground rules for all three batches
- **Verify first:** before fixing each bug, reproduce it on the current branch; if it does not reproduce, say so and skip it.
- **Determinism:** seeded dice only; no `Math.random`/`Date.now` in the engine (the renderer may animate freely).
- **Fingerprints:** if any stored fingerprint, golden hash or report check-value would move, I stop and tell the owner why
  before changing it. The items most likely to touch one are marked **[FP?]** below.
- **Section 2.3 of the report** (God Mode, My Cast, fuzz, languages, themes) stays as it is, and is re-checked at the end of each batch.
- **Five languages:** every new or changed text gets keys in en, zh-Hans, ja, ko and es.
- **Commits:** small, one theme each. **No pushing until the owner says so.**
- **After each batch:** the full suite, the report's own reproductions, fresh screenshots (desktop 1366x768, phone 390x844,
  tablet portrait 820x1180) for anything visual, then a short summary to the owner.
- **Testing tools here:** there is no Node on this laptop, so tests run in headless Edge (`tools/edge.py`) as usual.
  The report's harness bug (`node tools/headless.js tests` crashes in i18nTests) needs Node: see question 1.

## Batch 1: safety and quick wins (report section 8, items 1-3)
| # | Item | What I will do | Files |
|---|---|---|---|
| 1a | B1 corrupt save replaces the world, then crashes | Check the shape of the save before swapping worlds: the required world fields (`rng`, `counts`, `day`, `people`, `town`...) with the right types and sane ranges (`day` 0..~200 years). Then step a throw-away copy for one day; only if that works, swap. | `js/core/save.js`, `js/main.js` |
| 1b | B2 failed load leaves the country pack switched | Remember the active pack before decoding; restore it (name, currency, report title) in the catch. | `js/main.js` (`loadWorld`), `save.js` |
| 1c | B16 raw errors | One friendly message ("This file is damaged or from another version") with the technical detail in the console; fix "version 1 ... expected 1" (a string version). Cross-check header country vs `cfg.country`. | `save.js`, i18n x5 |
| 2 | Cast import XSS | On import: keep only known fields and coerce types (age, cash, abilities as clamped numbers; names as short plain strings; looks from the allowed lists). On render: escape every cast field put into HTML (names in the partner/parent lists, `value="${spec.age}"`). | `js/ui/cast-ui.js`, maybe `js/sim/cast.js` (`sanitize`) |
| 3a | B3 Space | Space pauses only when focus is on the page, the map or a non-interactive element; on a button, link, select or input it does what the browser does. | `js/main.js` (~line 590) |
| 3b | B4/B8 modals | While a modal is open: the rest of the page is `inert`, Tab wraps inside the card, Esc closes setup (when a town is running), Appearance and the cast creator, and focus returns to the button that opened it (the Report pattern). Menu: Esc returns focus to Menu; tabbing out closes it. | `js/ui/shell.js`, `js/ui/setup.js`, `js/ui/cast-ui.js`, `js/main.js` |
| 3c | B9 visible focus | Grips get a visible focus ring (`#side-grip`, `.sheet-grip`). The keyboard hint says 1-8 (B14). (The keyboard-driven map is "bigger work", not in this batch.) | `css/skin.css` |
| 4 | B5 tour card | The tour hides while the Report or any modal is open and comes back after; it no longer covers the goal chip. | `js/ui/shell.js` |
| 5 | B7 reduced motion | CSS: `@media (prefers-reduced-motion: reduce)` stops animations and transitions. Canvas: a flag that freezes rain, blinking and fireworks and moves people in steps. | `css/skin.css`, `js/render/*.js` |
| 6a | B6 lawless police | The Lawless scenario picks the pack's own lowest police level (MY 2, UK 1.5, US 1.6, CN 1.4) instead of a fixed `'2'`. **[FP?]** for lawless worlds abroad (none are stored as far as I know). | `js/sim/scenarios.js` |
| 6b | B10 Robot Age currency | The status line and the report use the pack's money format. | `js/sim/scenarios.js`, report |
| 6c | B10 EPF/MCO text | The Great Reset and Pandemic cards take the pack's own words (pension name, lockdown name), as the feed already does. | `scenarios.js`, pack data, i18n x5 |
| 6d | B10 growth feed | "kampung houses / PPR flats / shoplots..." come from the pack's housing names; Malaysia's text stays word for word. **[FP?]** UK/US/China feed text changes; Malaysia's must not. | `js/sim/world.js`, packs |
| 6e | B11 "Story" speed | The speed name in the date chip is translated (it already is in the speed control). | `js/main.js`, i18n x5 |
| 6f | B11 Korean particles | Replace "이(가) / 은(는) / 을(를) / 와(과) / 으로(로)" after a name or title with the right particle at display time (Hangul: by the last syllable; Latin names: by the last letter). Fix the wrong "대통령가". | `js/core/i18n.js` or `js/i18n/ko-sentences.js` |
| 7 | Node harness | Fix `tools/headless.js tests` crashing in i18nTests (see question 1). | `tools/headless.js` or `tests.js` |

Not in Batch 1 (the report's B14/B15 extras): contrast tokens, number formats, chart axis notes. I can add them to
Batch 2 if you want.

## Batch 2: make the existing art visible (report section 3 quick wins)
- **People as dots at far zoom:** below a zoom threshold each person is a 2-3 px dot in their strategy colour (colour-blind palette when that is on).
- **Fit the town to the screen (LES-01, LES-07):** "Fit" fills the available height and width (no empty green bands); the land around the town is drawn as terrain instead of flat green.
- **Ambience at normal and fast speeds (LES-07):** a dimmed night tint instead of `nightLevel = 0` at fast speeds (`renderer.js:682`); festival lights and fireworks drawn larger when zoomed out. Whether "skip nights" stays on by default is your call (question 3).
- **Goal bar:** labelled as a log scale, with ticks at RM1M and RM10M.
- **Phone (LES-04):** a smaller top bar, and the sheet starts lower so the map gets most of the screen; the bottom tab bar fully visible; selecting a person raises the sheet.
- **Tablet portrait (LES-05):** under about 900 px wide in portrait, use the phone's sheet layout (or cap the panel at about 40%).
- **Cast creator (LES-03):** sticky header and footer (title and Save always visible); a wider Religion select.

## Batch 3: Play a Life content (report section 5)
- **5A ages 3-5 (5 events):** first day at tadika, pasar malam lights, Grandma's story, rain boots and a puddle, first duit raya / angpow. These need no new engine hooks, and each gets a country variant where the report notes one.
- **5E seniors (5 events):** clinic queue and diagnosis, an old friend has died, who will look after me, grandchild's milestone, the house is too big now. #27 (health) needs a small capped `health` effect; #29 and #31 need a monthly cost or income. Both are small new hooks, with tests.
- **5G repeat fixes:** the festival moment rotates among 4 variants (never the same twice in a row); the check-up, promotion and market-falling moments rotate their outcomes. The market-falling moment fires only for people who actually hold investments, with buy / hold / sell choices that act on the portfolio.
- **If time allows:** 5B-5D and 5F, and lowering minAge on about 15 existing child moments. Anything skipped gets listed.
- Each event follows the report's design rules: a trigger, real trade-offs, concrete effects on the game's scales, a cooldown, an important/everyday mark in `Player.IMPORTANT`, and texts in all five languages. The played person's own dice only, so the town's fingerprints stay put.

## Held for the owner (not decided by Claude)
RM100M goal reachability; cast founders starting with up to RM1bn; prisoners at 2-3.3x the calibration target;
towns shrinking in long runs.
