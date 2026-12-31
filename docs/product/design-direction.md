# Design direction for the lab app

_Status: **the whole set approved by the founder on 2026-12-24.** What is built so far: `PROGRESS.md`._

**Designs, made-up data:** [open them](https://claude.ai/artifact/Q4iV2hPkUsvrMTs3FrmUPw). Nineteen boards, for computer and phone, four of them loading screens. The other fifteen: Today, New sample,
Enter results, Report, Patients, Home visits, Doctors, Billing, Tests, Settings, printed bill, the patient's own report, sign in, first-time setup, empty and error states. **Approved by the founder on 2026-12-24; being built screen by screen (state: `PROGRESS.md`).** The older versions are kept on the pages "Before" and "First comparison".

**The lane is dropped (2026-12-23).** Phones get their own components: `phone-and-desktop.md`.

**Result line (founder's choice, 2026-12-24, replaces the five-part bar):** a thin line with one dot, coloured only from the edge of normal to the dot, plus words
such as "0.2 below normal". **Enter results:** only on results outside normal; normal ones show the word "Normal". **Printed report:** on every numeric result with a
normal range. On the phone's report screen, normal results stay a short list with a tick. A pathologist must agree the scale: each test has its own, so lines cannot be compared.

**Patients (chosen 2026-12-24):** the list and the opened patient sit side by side; on a phone they take turns. Search by name, phone or
patient number, and it says when several people share one number. The record shows today's sample, money to collect, results over time (signed reports only) and signed reports.
Chart and table both run from oldest to newest, so a fall never looks like a rise. The app states the change ("Down 3.2 since 10 Mar 2025") and never says if it is good or bad.

**One style for every screen (founder's choice, 2026-12-24).** The founder picked the second Patients design; its rules now apply everywhere. Today, New sample, Enter results and Report are
redrawn with it.

- **One star per screen:** Today, the number left to finish; New sample, the patient, then the samples to take; Enter results, the problems; Report, the counts of critical, outside normal and normal; Patients, one result and its chart.
- What is outside normal comes first; on Patients, normal results are folded. Nothing is said twice. Fewer boxes and lines. Movement of about 0.2 seconds, only when something is picked.
- **Enter results changes least:** no very large numbers there, because space and speed matter more.
- **A result is judged when the person leaves the box or presses Enter,** never while it is half typed: "7" on the way to 7,900 must not flash as critical, and the box must keep the cursor.
- Small trend lines are scaled against the normal range, so a tiny change never looks like a crash. A past result always carries its date.
- **Tubes only where someone handles a sample,** always with the tube's name written: large in New sample ("Take 3 samples"), small in Today (computer), in the open sample in Enter results and in an opened home visit.
  In Today's table the line under the test starts with the doctor, without degrees, then the tube without amount and material ("Fasting: grey top") _(2026-12-30)_. When to take it and how to keep it are never left out.
  One exception, as our own picture: the rack on the sign-in page and the four tubes in the "no samples yet" and "all reports are out" messages. Never beside patients.
  None beside patients, in past visits, in the test list (the name is enough), in the row of waiting samples, or in Today's phone list, which has no room for the name.
- Left out: glass, bright gradients, 3D.

## The way back (founder asked, 2026-12-24)

- **Main screens** (Today, Patients, Home visits, Doctors, Billing, Tests, Settings) have no back button: the menu is enough.
- **Every screen opened from another one has one way back, top left, in the same place.** On a computer it is a link that names where it goes ("‹ Today"); on a phone, an arrow of at least 44 px.
- **It returns to where the person came from:** a report opened from a patient goes back to that patient. The menu highlights that same section. Opened directly from a link, it goes to Today.
- **It returns to the same place:** same patient, tab, search, filters and scroll position. The browser's or phone's own Back button must do the same. Pop-ups close first.
- **No long trail** ("Home > Patients > Report"): the app is only two levels deep. Review this if a third level ever appears. In New sample on a phone, step 1 shows a cross that leaves the task; after that, back goes one step at a time.
- **Going back must never lose typed results (founder agreed, 2026-12-24).** Enter results saves the draft by itself while someone types, so there is no "Save draft" button. The bottom bar says "Saving…", then
  "Draft saved". If saving fails it says "Not saved. Check the internet." with "Try again", and the app must then warn before leaving. A draft is never signed automatically.
- Evidence: Nielsen Norman Group (no trail needed for one or two levels), Shopify (detail pages need a way back inside the app, named after the parent), Android (first screen has none),
  Baymard (people expect Back to undo the last view they saw, pop-ups included). Read as search summaries, not full articles.

## Scroll bars (founder asked, 2026-12-24)

- The founder does not want the browser's default bar. On a computer: slim (6px visible in a 12px space, so it is easy to grab), rounded, grey `#7d9296`, `#0b6b78` under the mouse, no arrows, no track.
- When a side panel or form is open, the page behind it does not scroll, so only one bar shows. The space for the bar is kept, so the page does not jump.
- On phones and tablets, leave the bar to the device: it shows only while scrolling. Style it only for a mouse: `@media (pointer: fine)`. Firefox gets `scrollbar-width: thin`.
- The top bar reaches the edge of the window and the page's scroll bar starts below it _(founder, 2026-12-30)_. Firefox cannot do this: there the bar starts at the top.

## Payment (from the founder's description of the brother's lab, 2026-12-24)

- **Most patients pay after the report; some give an advance.** New sample starts on "After the report"; "Advance" and "Full amount" are one tap away.
- **Unpaid is normal until the report is signed.** Today shows money to collect only on signed reports. Before that it is a quiet grey line on the patient, not a warning.
- **The Report screen has "Take payment"** with the amount left filled in. It can be lowered for part payment, and shows each payment with how it was paid.
- An unpaid bill never blocks printing or sending the report (founder agreed, 2026-12-24). The amount due is only shown.
- At a home visit the advance is optional, and it is carried into New sample.

## Home visits (approved 2026-12-24)

- **For a team of 1 to 3:** a list for the day, no route planning (as the PRD says). Visits nobody is going to come first, then those to visit, those taken but not at the lab, and those at the lab.
- **The star:** on a computer, the time of the opened visit; on the phone's list, how many are left today. Address, map, phone and WhatsApp are one tap away.
- **One main button that changes with the visit:** Choose who goes, Leaving now, Take the samples, Arrived at the lab, Register the sample (opens New sample with the patient and tests filled in).
- **Taking samples follows a fixed order:** ask the full name and age; ask when they last ate, if a test needs fasting; type a label number for every tube before leaving. It does not continue without them.
  Evidence: BMJ Best Practice and Cornes et al. 2019 say tubes are labelled in the presence of the patient (read as search summaries).
- **At the lab,** someone ticks the tubes that arrived. A missing tube is written on the visit.
- Booking fills in a known patient from the phone number, and marks fasting from the chosen tests. On a phone, Home visits is under "More", a new page for sections that do not fit in the bottom bar.
- Not drawn: dates after tomorrow, scanning labels.

## Doctors (approved 2026-12-24)

- **The question it answers:** which doctor must be phoned now, and which are waiting for a report. Order: Phone now, Waiting for reports, Nothing waiting, No patient this month.
- **The star:** patients sent this month, with last month beside it. On the phone's list, how many doctors to phone now.
- An opened doctor shows the critical result to tell them about, reports not ready, and signed reports. "New sample from this doctor" fills in the doctor.
- Adding a doctor warns if the name or phone is already in the list. A phone number is required, because critical results are phoned.
- **No commission** (decision log, 2026-12-24). To win doctors the screen shows reports on time for each doctor, who sent nobody this month, and "Send them a message about your lab".
- Tests sent to other labs now live under Tests.

## Billing (approved 2026-12-24)

- **It answers three questions:** how much came in, who still owes, does the cash drawer match. The star is money received today (or this month), split into cash, UPI and card.
- **Money counts on the day it was paid,** not the day of the bill. An advance is counted once.
- Lists: To collect (signed reports first, oldest first; then reports not ready), Received, Spent.
- **Count the cash:** morning cash + cash received - cash spent = what should be there. Someone types what is there, and the screen says it matches, or how much is missing or extra. Founder said yes, 2026-12-24.
- A bill opens in a side panel (full screen on a phone): tests, each payment, amount left, Take payment, WhatsApp, Print bill, Give money back (with a reason; the first payment stays in the record).
- The month shows received, spent and what is left. It is called "left after spending", never "profit", because it does not include everything an accountant counts.
- Not drawn: other months, correcting a payment saved the wrong way, which staff may see the month's money.

## Tests, Settings and the rest (approved 2026-12-24)

- **Tests:** the star is the price, with what is left after the test's cost. Normal ranges by sex and age, and critical limits, are edited one result at a time. It refuses two ranges that fit the same patient,
  a range typed backwards, and a critical limit inside the normal range. A change is used for new samples only.
- **Sent out:** not sent yet, waiting (with days), result is here. Their result is saved only after someone ticks that the name on their report matches. The report names the other lab.
- **Settings:** lab details, reports on paper (small picture of the page), who signs, people, messages (undelivered first), plan, your account. The page says why someone cannot sign yet.
- **What the patient opens:** made for a phone. First, whether to see a doctor today; then results outside normal; normal ones folded away. English and Hindi. It never says what illness it could be.
  A doctor must approve every sentence, and a Hindi speaker the translation.
- **Printed bill:** shows every payment, and is called Receipt once nothing is owed.
- **Sign in:** one page for sign in, new lab, forgotten password and new password. The answer to "Forgot password" does not reveal whether the account exists.
- **First-time setup:** three steps (lab, tests and prices, who signs). Back keeps what was typed. The signer can be added later.
- **Empty, loading and errors:** ten messages. Each says what happened and what to do next.
- Not drawn: hospital or company customers, stock, machine connections (not in the current product).

## Premium look (chosen as the base of the style above, 2026-12-24)

Drawn on the page "New design". It replaces the colours, font, sizes and "range line" below.

- **The sample tube,** shown only in the places listed above, with its real cap colour. It fills as results are entered. Useful (staff see which tube to take) and ours.
- **One strong colour area.** A deep blue-green top (`#06323a`) with the white work sheet lying over it. Main button `#0b6b78`; on dark, mint `#9fe0db`.
- **Bigger contrast in text.** Large, tight headings (34 to 44 px on a computer, 26 to 36 on a phone; the one star number 88 and 68) against quiet 14 px details. Reading text stays 15 and 16.
- **Font: Schibsted Grotesk** (free), instead of IBM Plex Sans. It keeps I, l and 1 apart and draws µ properly. Hindi and Arabic would need a second font.
- **Depth:** soft shadow and round corners on the work sheet; lines inside it are very light.
- **Movement, only as an answer:** the mark slides to its place, the tube fills, panels slide up. All off when the device asks for less movement.
- **Before selling abroad:** cap colours differ by country and maker, so each lab sets its own. Currency, units, dates and longer German or French words also need testing.

**What we compared (2026-12-23, public sites at 1360 px, seen in a browser):** Superpower, Junction, Medplum, Canvas Medical, LigoLab, CrelioHealth, Attio. The best ones have one
strong colour area, large tight headings, real product shown with depth, and an object people remember (Superpower: its blood tubes). The two lab systems, LigoLab
and CrelioHealth, look the most crowded: that is our opening. Function Health and Doctolib block automated visits; Elation did not load. No product was seen from the inside.

**The idea:** the calm lab. The app shows what needs attention now and whether each result is safe. It should feel like a good instrument on a
clean bench: white and quiet, with colour only when something needs attention.

**The range line.** Where it appears is set under "Result line" above. It is drawn the same way everywhere. Results in words, and tests without a range, get clear text and no line.

## Second pass over every screen (approved 2026-12-24)

- **Only the main button is solid.** A chosen option (Cash, A4, Plain paper) is lightly tinted with a teal edge, so it never looks like the button to press.
- **Show the result of what someone types.** Lab details, printing, signing and first-time setup show the real letterhead, page or signature beside the form. On a phone the picture is below the form; in setup it is a small letterhead on top.
- **Billing:** a bar of cash, UPI and card; the last 7 days (weeks, for a month); Take payment on each row whose report is signed; the cash drawer always in sight. The phone has the bar, not the chart.
- **Printed bill:** the paper beside a panel with the amount, Take payment, Print, WhatsApp and paper size (A4, A5, small roll), so the page is not a lonely sheet in the middle.
- **App bar:** part of the layout on every signed-in page. It stays on a tablet and computer; on a phone the bottom bar stays instead. The page title sits in the same dark area.
- **Sign-in and sign-up:** a rack of sample tubes that fill as the form is filled in. **First-time setup:** the lab's own report builds itself beside the form. No stock photos (decision log, 2026-12-24).
- **People:** what each role may do, as a table on a computer and a short list per role on a phone. A wide table never goes on a phone.
- **Loading:** grey shapes laid out like the real page, so nothing jumps. Show them only after about 0.3 seconds; keep the menu usable; slow pulse on the grey shapes only, never on the whole page, and none if the device asks for less movement; screen readers hear "Loading". After 10 seconds: "Still loading" and Try again. A saving button keeps its width and cannot be pressed twice. The timings come from search summaries of design guides, not from our own tests.

## Rules

1. **Open on the work.** Today's samples, soonest due first. No welcome page, no wall of numbers. The owner alone sees one small row with the day's money and counts _(2026-12-30)_.
2. **Stay in one place.** Today's samples sit in a strip above the open one; Previous and Next stay on screen. On a phone the sample fills the screen.
3. **Colour must mean something.** Red only for critical results; amber for high, low or late; green only for signed. Always with a word.
4. **One clear next step.** One filled button per screen, always in view.
5. **Speed is the luxury.** No animation on typing or moving between results. Panels take about 0.2 seconds.
6. **One proud moment.** Signing a report gets a calm, finished moment.

## Scrolling, screen sizes and long text

Nobody should have to scroll back up to do the next step or to see whose sample is open.

| Part | When you scroll |
|---|---|
| App menu, sample strip, page title | Scrolls away |
| Enter results: patient, age and sex, "1 critical", Previous and Next, lane names | Stays at the top in one slim bar |
| Today: tabs, search, New sample. New sample: test search and departments | Stays at the top |
| Main button | Stays on screen: a bottom bar in result entry on all sizes, and on every screen on a phone |
| Side column (sample facts, remarks, bill, print and send) | Stays beside the work on a computer; below it on tablet and phone |

- "1 critical" jumps to that result. "Next" jumps to the next empty one. A field you jump to is never behind a bar.
- Opening another sample, or signing, starts at the top. Coming back to Today should return to the same place in the list (not in the design; do it in the build).
- Sizes: phone under 700 px, tablet 700 to 1079, computer from 1080. The menu becomes a Menu button under 1080. Today's table becomes cards under 960.
- **Never cut:** the patient's name on the open sample, test names in result entry, results, units, ranges.
- **May be cut with "…":** names, tests and doctors in lists. The full text shows on mouse over and keyboard focus, only when it is really cut. Phones have no
  mouse over, so there the text wraps instead.

## Colours and letters

| Use | Colour |
|---|---|
| Work surface / page behind it | `#ffffff` / `#f4f7f7` |
| Text / quiet text | `#14262b` / `#52666c` |
| Main button and current place | `#0b5563` |
| Critical | `#b3261e` |
| High, low, late | `#e0a030`; text `#7a4a00` on `#fff3dc` |
| Signed | `#1e6b45` |

Text pairs were calculated: 5.6 to 1 or better (minimum 4.5). Font: **IBM Plex Sans**, never under 14 px (sizes below). Of five free fonts
tested in the browser, it was the one that drew the µ sign properly, separated 1, l and I, and lined up numbers. Hindi and Arabic versions exist. Zero and capital O differ
only in width, so sample codes should avoid the letter O.

### One set of sizes

Every screen uses only these. A new size needs a reason here first.

| | Phone | Tablet and computer |
|---|---|---|
| Page title, open patient's name, amount to collect | 22 px | 24 px |
| Section heading | 18 px | 18 px |
| Normal text, names, results, buttons | 16 px | 15 px |
| Supporting text, ranges, labels, tags | 14 px | 14 px |
| Buttons, text boxes | 48 px high | 44 px high (result boxes 40) |
| Space at the screen edge | 16 px | 32 px |

- Text typed into a box is 16 px everywhere; smaller text makes iPhones zoom in.
- Corners: 10 px on buttons and text boxes, 12 px on coloured boxes. Coloured boxes have 16 px inside at the sides and never touch the screen edge.
- On a phone, white sections go edge to edge with 12 px between them. Finished screens stack full-width buttons, main one first.
- Time left is always written the same way: "5 min late", "20 min left".

## What we learned, and how we know

| Source | What makes it work | For us |
|---|---|---|
| [Shopify, 2026 style](https://shopify.dev/docs/api/app-home/latest/patterns/templates/homepage) (working samples opened; the real admin needs an account) | Black, white and grey; one dark button; facts in a side column | Quiet screens, patient details beside results |
| [Mercury](https://demo.mercury.com/transactions) (demo used and measured) | Detail opens beside the list; 15 px text, 51 px rows; tasks as sentences by date | List and sample together; "Waiting for you" |
| [Stripe](https://docs.stripe.com/stripe-apps/design) (guide read) | Side panel for quick work, full page for bigger jobs | One rule to replace most of the 27 pop-ups |
| [Kitchen screens](https://docs.gotab.io/operator/kds-printers-additional-display-setup/kds-ticket-timer/) (search summary only) | Colour shows time running out | Time left on samples, in amber |
| [NHS](https://service-manual.nhs.uk/design-system/styles/colour) (colour page read) | Colour never alone; tinted page | A word with every colour |
| [Study, 1,618 adults](https://www.jmir.org/2018/3/e98/) (summary read) | Showing where a result becomes worrying reduced needless alarm for some slightly raised results | Both marks on the range line; a doctor approves patient wording |
| [CrelioHealth](https://help.creliohealth.com/support/solutions/articles/82000917310-dob-search-format-updated-for-us-region) (one picture) | Powerful, but about 18 menu items and a wall of fields | Ask only what a small lab needs |

GitHub's issue list and the OHIF scan viewer were also opened; nothing new was taken. Not seen: Sentry (asks for an email), Linear, Attio, Labsmart and Drlogy from the inside.

## Left out

3D, scroll effects and glass (marketing site only); dark mode for now; a dashboard of charts.

## Needed before or during the build

- **Due time** is not calculated yet (`sampleCollectedAt` + `tat_minutes`, which can be empty).
- **Critical limits** need a pathologist's approval before a real lab sees them.
- **Tube colours** are a second step: tests store the tube as free text (`specimen_type`); only home collections have a tube type.
