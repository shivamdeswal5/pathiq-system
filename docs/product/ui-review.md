# UI review of the lab app (2026-12-23)

Seen in a browser with demo data: signup, login, onboarding step 1 and every main screen, the main screens again at phone width (375 px), and
samples and result entry at tablet width (768 px). Not seen: onboarding steps 2 to 4, password reset, most of the 27 pop-ups, the Signatures and
Team tabs. No design is chosen yet; the proposal is in `design-direction.md`.

## What is wrong now

| Problem | Where | Effect |
|---|---|---|
| Result entry cuts off the unit and normal range at phone width | Result entry | Staff cannot check a result (safety) |
| Save and sign buttons sit below the visible area; page, form and preview each scroll | Result entry, laptop height | The main action is hidden |
| The page font Inter never loads: the theme has no `--font-sans` | Everywhere | Each computer shows a different font |
| White on teal buttons has contrast 3.74; the accessibility minimum is 4.5 | Everywhere | Hard to read |
| 72 uses of 9 to 11 px text, and code-style type on ordinary details | Tables, badges | Hard to read, looks technical |
| "New sample" appears three times; four cards repeat the menu | Dashboard | Noise instead of today's work |
| Same page header, icon box, lines and cards on every screen | Everywhere | Looks like a template |
| Two names, LabOS and Pathiq, and two logos | Login, app, browser tab | Looks unfinished |
| One generic table skeleton and many spinners | Loading | The page jumps when data arrives |

Keep: plain wording, "Waiting for you", critical flags in words as well as colour, live report preview, Enter for next test, Ctrl+K search.

## Phone and tablet

- The patient's shared report (`/v/[token]`) has overlapping details and cuts off the normal range. Patients open this on phones: fix it first.
- Result entry cuts off normal ranges on a tablet too. Samples hides columns behind sideways scrolling there.
- Billing and Referrals show three or four stacked number cards before the first useful row.
- The search box wraps to three lines; the payment bar on New sample covers about a third of the screen; many buttons are under 40 px high.
- Report preview is wider than the phone screen (391 of 375 px).

## Early mock-ups (not approved, made before the direction was agreed)

Mock-ups: https://claude.ai/artifact/NwaT8omEYoeD95MMib8DLk (private to the founder's account; sample data).
C "The bench" has the best way of working, but its dark plum look does not feel medical. There is no dashboard and no side menu: the app opens on today's samples ordered by when each report is due, and the
open sample sits beside the list, so results are entered without leaving the page. It needs `sampleCollectedAt` and `tat_minutes`, which exist; the
due time itself is not calculated anywhere yet, and `tat_minutes` can be empty. A "Ink and paper" and B "Bottle green" were first tries: good
colours, but the usual dashboard layout. All use a range line on every result, 14 px minimum text and separate phone layouts.
Sample ranges and tube colours need a pathologist's check.

## What we learned elsewhere

- **Linear** (its 2026 redesign article): navigation should recede, use fewer icons and lines, warmer grey.
- **Mercury** (public demo): one main action, a short task list, one important number with its trend, calm tables, filters in one row.
- **Attio** (home page only): quiet sidebar, black main button, colour used rarely.
- **Shopify till, Square kitchen screen** (product pictures): staff open straight onto the work, colour tells items apart, one main button.
- **Notion Calendar, Flightradar24 departures** (public pages): work on a time axis; what is late is easy to see.
- **Linear, Ramp, Superhuman, Plausible** (public pages; Plausible is a live demo): one strong idea per screen, quiet everything else.
- **Labsmart, Drlogy, CrelioHealth** (public pages only; their apps need an account): the first two are blue and white with a form beside the headline.
- **Research (corrected 2026-12-23):** on a number line, also showing where a result becomes worrying reduced needless alarm for some slightly raised
  results (https://www.jmir.org/2018/3/e98/). Its authors' earlier study is the one that compared lines with tables.
- **NN/g:** no loading animation under about 1 second; skeletons for whole pages (https://www.nngroup.com/articles/skeleton-screens/).
