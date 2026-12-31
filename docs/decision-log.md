# Decision Log

Every product, business or architecture decision that matters, newest first.
The docs (`prd.md`, `architecture/`) say what is true **now**. This log says **how we got here and why**.
Its purpose is honest review later: what did we expect, what actually happened, and what would we do differently?

## Rules

- Never edit or delete an old entry's reasoning. If a decision changes, add a **new** entry that says what it
  replaces, and mark the old one `Superseded by <date>`.
- Write the **expected result** and **how we'll know** at decision time, before the outcome is known.
  Without that, a later review turns into hindsight stories.
- Fill in **Outcome** when we learn it, even when it's embarrassing. Those entries are the most valuable.

## Template

```
### YYYY-MM-DD — <short title>
- Status: Active | Superseded by YYYY-MM-DD | Reversed
- Area: product | market | pricing | architecture | engineering | sales | legal
- Decision: what we decided, in one or two sentences.
- Why: the reasons and evidence at the time.
- Alternatives considered: what we rejected, and why.
- Expected result: what we think will happen.
- How we'll know / review on: a metric or signal, and a date to check.
- Replaces: earlier entry or doc section, if any.
- Docs updated: files changed to match.
- Outcome: (fill in later) what actually happened and what we learned.
```

---

### 2026-12-31 — Starter takes 1,250 samples a month
- Status: Active
- Area: pricing
- Decision: the founder said yes to raising Starter from 500 to 1,250 samples a month (50 a day, 25 working days) for the same ₹499. Growth and Scale keep their prices and limits; they are sold on people, sent-out tests and home visits.
- Why: our main customer takes 10 to 50 samples a day. At 30 a day we asked ₹999, while Flabs lists ₹500 + GST for up to 15,000 bills a year (flabslis.com/pricing, seen 2026-12-31).
- Alternatives considered: keeping 500 and being dearer than a known rival for our main customer; lowering the price of Growth.
- Expected result: most small labs take Starter; less income from labs that would have paid ₹999, more labs that start.
- How we'll know / review on: 2027-03-31: which plan labs take, and why others leave.
- Replaces: the Starter limit in the entry below ("Prices and limits are unchanged").
- Docs updated: `docs/architecture/billing-and-payments.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-31 — Prices start from the lab's own number
- Status: Active
- Area: pricing
- Decision: the price section asks how many samples a lab takes in a day and shows the plan that fits and what one sample costs. Each plan has a card with its own button; the comparison table is removed. We count 25 working days a month. No "most popular" mark, because we have no customers yet. Prices and limits are unchanged.
- Why: the founder did not like the plain columns and table. A lab owner knows samples a day, not plan names, and "₹1.33 for each sample" is easy to compare with the price of a test.
- Alternatives considered: only restyling the three columns and the table; a "most popular" plan, which would be untrue.
- Expected result: more visitors press "Start free" from the prices.
- How we'll know / review on: 2027-03-31: which plan labs choose, compared with their samples a day.
- Replaces: the price columns and plan table of the same day.
- Docs updated: `PROGRESS.md`, `docs/marketing/film-source/README.md`.
- Outcome:

### 2026-12-31 — Every website claim has a line of proof
- Status: Active
- Area: product
- Decision: `docs/marketing/website-claims.md` lists what the website promises, whether the code does it fully, partly or not, and how we know. Sentences that said more than the code does were changed. "We answer you first" left the price table, because nothing in the product or in our work stands behind it. The website says openly that ranges must be checked by a pathologist and that we do not check registration numbers.
- Why: a lab trusts us with medical results. One false promise costs more than a missing feature.
- Alternatives considered: keeping the short, stronger sentences and repairing the product later; that sells something we do not have.
- Expected result: no lab stops in the free days because the website said something else.
- How we'll know / review on: 2027-03-31: ask every lab that leaves whether something was not as described.
- Replaces: the plan table with "We answer you first" of the same day.
- Docs updated: `PROGRESS.md`, `docs/marketing/website-claims.md` (new).
- Outcome:

### 2026-12-31 — The website is built: real pictures, an own contact form, and a list of what is missing
- Status: Active
- Area: product
- Decision: the founder approved the film sketch, and `labOS-web` was rebuilt from it. (1) Every picture is the real app, taken by a script with an invented lab, never the real lab's details. (2) The home page lists what Pathiq does not do yet, as large as what it does. (3) The contact form saves to our own backend and shows in the admin panel; no form service. (4) "Start free" is for India; other countries tell us about their lab. (5) `lenis` and `motion` were removed; the story uses `three` and the browser itself. (6) Three-quarters of the film loads only after the first scroll. (7) The legal pages were rewritten without the invented company and the compliance claims.
- Why: a small new company wins labs by being believed. Rivals promise everything; a lab owner who finds one false promise leaves. The countries in the messages show where to open next, at no cost.
- Alternatives considered: only a WhatsApp link (many foreign labs would not write first, and we could not count countries); an outside form service (one more company holding contact data); drawn pictures of the app (prettier, but not true).
- Expected result: visitors understand the product without a call, and foreign labs leave their details before we are open there.
- How we'll know / review on: 2027-03-31: number of messages by country, and how many visitors from India start the free days.
- Replaces: the old look and texts of `labOS-web`, including W-001's claims.
- Docs updated: `PROGRESS.md`, `README.md`, `docs/architecture/system-design.md`, `docs/marketing/film-source/README.md`, the `frontend-standards` skill.
- Outcome:

### 2026-12-31 — Countries, name and product gaps for the website
- Status: Active
- Area: market
- Decision: the founder said yes to: (1) Nepal, Nigeria and Sri Lanka first, then the Philippines; (2) repairing four product gaps alongside the website: labs outside India, correcting a signed report, our own tax invoice (made-up company details for now), and plan limits that are not enforced; (3) the apps change their name from LabOS to Pathiq together with the website. Filming in the founder's brother's lab comes later, not now.
- Why: the website must not promise what the product cannot do, and two names look careless to a new customer.
- Alternatives considered: publishing the website first and repairing the product after; keeping LabOS in the apps.
- Expected result: a foreign lab that signs up finds what the website shows.
- How we'll know / review on: before the first email to a foreign lab, go through the website claim by claim against the product.
- Replaces: the open country question in the entry of 2026-12-30.
- Docs updated: `PROGRESS.md`, `docs/marketing/film-source/README.md`.
- Outcome:

### 2026-12-30 — Real film that plays with the scroll, not a moving photo
- Status: Active
- Area: product
- Decision: the opening of the website uses real film of a person having blood taken. It moves forward and back with the scroll. Source for now: free Pexels clips. Building starts on the next working day.
- Why: the founder saw at once that the sketch only moved a photo. Real people and a real room build more trust than AI pictures.
- Alternatives considered: AI video (costs credits, can look false); our own film in the brother's lab (best, needs a day of filming; can replace the clips later).
- Expected result: the opening feels like a real lab.
- How we'll know / review on: five lab owners before launch; loading time on a real phone.
- Replaces: the photos in the entry below.
- Docs updated: `docs/marketing/film-source/README.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — The website is the hybrid, light, and opens with a blood draw
- Status: Active; the second sketch waits for the founder's yes
- Area: product
- Decision: the founder chose the hybrid direction. They asked for a woman taking blood as a scene in the scroll, a smoother tube and a light page. The sketch opens with that photo; it closes around the tube, which becomes the 3D tube.
- Why: a person gives the page warmth and shows at once what a lab does. A photo with movement looks more real than a 3D person, which would look like a doll at the budget and page weight we have.
- Alternatives considered: a modelled 3D woman (weeks of a specialist's work, and heavy); a film (heavy on a phone, needs a shoot); no person at all, as first advised.
- Expected result: visitors understand within seconds that this is for a lab, and keep scrolling.
- How we'll know / review on: show it to five lab owners before launch.
- Replaces: "no needle opening, no AI people" in the first proposal. AI pictures are used in the sketch only; the photos for the launch are still open.
- Docs updated: `docs/marketing/proposal/`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — Pathiq is the working name; a better name and logo come later
- Status: Active
- Area: product
- Decision: the founder keeps Pathiq as the name for now. Research for a final name and logo comes later. Until then every app keeps its name in as few places as possible.
- Why: the website can be built without the final name, and choosing one needs its own research, with trademark and domain checks.
- Alternatives considered: LabOS (other companies already use it).
- Expected result: changing the name later is a small task.
- How we'll know / review on: before the domain is bought.
- Replaces: "It is called LabOS, not Pathiq" in the admin panel entry of the same day. The apps still say LabOS until they are changed.
- Docs updated: `docs/marketing/proposal/`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — As many foreign countries as we can serve; which ones follows from research
- Status: Active; the country groups wait for the founder's yes
- Area: market
- Decision: the founder wants to go to the largest possible number of foreign countries, chosen by research. Proposed: Nepal, Nigeria and Sri Lanka first, then the Philippines; Kenya, the Emirates and Zambia not now; US, EU and similar later.
- Why: the limit is whether patient data may be stored abroad. Kenya's Digital Health Act, section 47, allows it only for health tourism. See `docs/marketing/country-research.md`.
- Alternatives considered: one country only (slower to learn); every country at once (illegal in some, and nobody to support them).
- Expected result: one product with settings per lab, opened country by country.
- How we'll know / review on: labs that start a trial in the first two countries within three months of launch.
- Replaces: would change PRD §3.2 and the entry of 2026-09-03 once agreed. The PRD is unchanged so far.
- Docs updated: `docs/marketing/country-research.md`, `docs/marketing/proposal/`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — The owner gets one row on Today, not a second dashboard
- Status: Active
- Area: product
- Decision: Today shows the owner, and nobody else, one row under the big number: received today, to collect (signed reports only), patients today, and, only when there are any, home visits left and sent-out tests waiting. Each number opens its page and follows that page's rule.
- Why: Today told staff what to do next, but an owner had to open four pages to know how the day goes. The day's money is not for every member of staff.
- Alternatives considered: a separate owner page (in a lab of 1–3 people the owner also works on Today, and would have two first pages); charts (the money of the month is already in Billing).
- Expected result: the owner knows the day from the first screen, also on a phone when away from the lab.
- How we'll know / review on: ask the first lab after two weeks which of the numbers they look at; remove those nobody uses.
- Replaces: adds to "Today replaces the dashboard" of 2026-12-24, which stays.
- Docs updated: `design-direction.md`, `FEATURE_INVENTORY.md`, `PROGRESS.md`, `billing.openapi.yaml`.
- Outcome:

### 2026-12-30 — The admin panel answers "which lab must I phone today?"
- Status: Active
- Area: product
- Decision: `labOS-admin` gets the lab app's look, with the lab app's own components. The first page puts the labs that need a call on top (no sample yet, stopped using it, trial ending, payment due) and shows how much each lab uses LabOS. It is called LabOS, not Pathiq.
- Why: with a few small labs, our edge is that a person notices and phones before the lab gives up. The old panel showed only plans and payments, not whether a lab works with LabOS.
- Alternatives considered: charts of income and growth (useless with a handful of labs); an outside tool for customer care (cost, and lab data leaves us).
- Expected result: every new lab that has no sample after some days gets a call.
- How we'll know / review on: after the first five labs, how many trials registered samples in the second week.
- Docs updated: `FEATURE_INVENTORY.md`, `refactoring-backlog.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — The admin panel opens on an overview of the whole business
- Status: Active
- Area: product
- Decision: the first page shows what paying labs bring in each month, what was received, what waits for us (labs to phone, transfers, faults), and one table of every lab with its plan, until when it works, what it paid in all and its samples. The list with the details of one lab moved to its own page, Labs. A paying lab whose time ends within 3 days is now also a lab to phone.
- Why: the founder could not see in one place who bought which plan and what LabOS earns. The page also opened on one lab nobody had chosen.
- Alternatives considered: charts of growth (with fewer than about 20 labs they show one or two payments moving); only a total on the Payments page (does not say who pays).
- Expected result: one look in the morning is enough to know the money and the calls of the day.
- How we'll know / review on: at 20 paying labs, look again at charts, and at how many labs leave each month.
- Replaces: the part "the first page puts the labs that need a call on top" of the entry "The admin panel answers…" of the same day. Those labs now stand in the box "To do".
- Docs updated: `FEATURE_INVENTORY.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — Starting a plan is saved whole or not at all, and a bank reference counts once
- Status: Active
- Area: architecture
- Decision: the plan, the payment, the invoice and the history line are one database transaction with locked rows. The database itself refuses a second payment with the same bank reference. All real invoices take their number from one counter.
- Why: a crash halfway could leave a lab that paid without its invoice, and two approvals at the same moment could credit one transfer twice. Numbers taken from the clock could clash.
- Alternatives considered: `@Transactional()` (decision D2) is still the plan, but it is not wired into the app yet and would touch every module; this uses the same way as online payments.
- Expected result: no payment ever has to be repaired by hand.
- How we'll know / review on: compare the bank statement with the invoices after the first ten payments.
- Docs updated: `billing-and-payments.md`, `refactoring-backlog.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — Everything LabOS staff do to a lab is kept, and risky steps are harder
- Status: Active
- Area: architecture
- Decision: a table `admin_actions` keeps who did what, when and why. Deleting practice records needs the lab's name typed, checked by the backend. A reported bank transfer can be refused with a reason. Looking at the list of labs no longer starts trials.
- Why: opening a lab as its owner shows patient data, and a deletion cannot be undone; before this both were only in the server log. A transfer that never arrived stayed on the list for ever.
- Alternatives considered: the server log only (gets deleted, a lab cannot be shown it).
- Expected result: when a lab asks "who was in our data?", we can answer. Something to say when selling on trust.
- How we'll know / review on: the first time a lab asks.
- Replaces: "admin actions in the server log" (B-011, B-063).
- Docs updated: `data-model.md`, `erd.md`, `system-design.md`, `billing-and-payments.md`.
- Outcome:

### 2026-12-30 — The patient's page shows the signed results in plain words, without AI text
- Status: Active
- Area: product
- Decision: The page behind the link says first whether to see a doctor, then shows what is outside normal, in English or Hindi. Every sentence is fixed text. The AI summary is gone from the page and from the marketing site. "All your results are normal" appears only when every result was compared with a range.
- Why: a patient must not read medical text that nobody checked, and patient data should not go to an outside AI for it.
- Alternatives considered: keeping the AI text with a warning (nobody reads the warning); a sentence per test about what it is (waits for a doctor's approval, B-085).
- Expected result: fewer calls to the lab asking what the report says. This is what a patient sees of the lab, so it also helps the lab stand out.
- How we'll know / review on: ask the brother's lab after the first month how many patients still phone about their report.
- Replaces: the AI summary for patients. The wider AI decision (B-008) stays open.
- Docs updated: `refactoring-backlog.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-30 — Bills print on A4, A5 or a small roll, chosen on each computer
- Status: Active
- Area: product
- Decision: The bill opens as a page with the paper, the amount due and "Take payment". The paper size is remembered in that browser, not in the lab's settings.
- Why: the size belongs to the printer beside the computer; a lab can have two.
- Alternatives considered: one setting for the whole lab.
- Expected result: the size is chosen once per computer.
- How we'll know / review on: the first lab with a roll printer; the 80 mm size was only checked as a PDF.
- Docs updated: `refactoring-backlog.md`, `phone-and-desktop.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-24 — A critical result stays on the list until someone says the doctor was told
- Status: Active
- Area: product
- Decision: A report keeps its critical results, and who told the doctor (or the patient, when there is no doctor) and when. Until then a box with the phone number stands on Today, Enter results and Report. A new or changed critical result asks again. It never blocks signing or printing.
- Why: the app only sent an alert, which disappears. Nobody could prove later that the doctor was phoned.
- Alternatives considered: blocking the signature until the call (a doctor who does not answer would hold up the report); asking staff to confirm a repeat test as drawn (left out until a pathologist confirms the rule, B-073).
- Expected result: no critical result is forgotten.
- How we'll know / review on: in the brother's lab, compare critical results with recorded calls after the first month.
- Docs updated: PROGRESS, backlog, system design, OpenAPI.
- Outcome:

### 2026-12-24 — Result line on every numeric result, also on paper; Enter results loses its live preview
- Status: Active
- Area: product
- Decision: Beside each number stands a line with the normal range shaded and a dot for the result, plus the distance from normal ("0.9 below normal"). Every test has its own scale, and the paper says so. Enter results shows this and the last visit's value instead of a copy of the page; "See the printed page" opens it.
- Why: approved in the drawings (result line B). Low or high is read faster than from two numbers, and the preview took half the screen.
- Alternatives considered: keeping the preview as well (too crowded); one shared scale (misleading between tests).
- Expected result: fewer typing mistakes unnoticed, and a report that patients recognise as better than others.
- How we'll know / review on: the brother's first week; a pathologist checks the scale before real use.
- Replaces: result entry beside a live preview.
- Docs updated: PROGRESS, design direction.
- Outcome:

### 2026-12-24 — A home visit goes through fixed steps, and the visiting person may cancel it
- Status: Active
- Area: product
- Decision: Booked, on the way, samples taken, at the lab, registered. A step cannot be skipped. The day is stored as a calendar day and the time as a fixed slot. The person who visits may cancel with a reason. Money taken at the door becomes a payment when the visit is registered.
- Why: samples could be marked as taken without labels (B-079). The visiting person is the one standing at a closed door.
- Alternatives considered: only the office may cancel (the visit would stay open until someone is phoned).
- Expected result: no unlabelled tube, and no visit left open.
- How we'll know / review on: cancelled visits and their reasons after the first month.
- Docs updated: PROGRESS, backlog, OpenAPI.
- Outcome:

### 2026-12-24 — Lists come in pages, every payment is its own row, one sticker for each tube
- Status: Active
- Area: engineering, product
- Decision: (1) The backend sends long lists one page at a time and does the search, filters and counts itself. Exports load every matching page only when the button is pressed. (2) Each payment is a row with amount, method, time and who took it; money counts on the day it was paid. More than is due is refused. (3) A test holds a list of samples, and each prints a sticker. (4) A screen asks for each thing once: no repeated timer on the report list, a search waits until typing stops (0.3 s), and a saved report is kept instead of loaded again.
- Why: 10,021 reports stopped the backend for every lab. An advance was overwritten when the rest was paid, so the day's cash could not be right. The second glucose tube had no label, which risks mixing up fasting and after-meal results.
- Alternatives considered: endless scrolling (hard to return to a place, and staff search more than they scroll); one large request per page (whole-lab facts such as the lab, the person and the plan would load again on every page; they are asked for once and kept); a number of tubes per test (cannot say which tube is which).
- Found on the way: after the rest was paid, the first payment row was deleted by the database library. Fixed, and proven by paying in two parts.
- Expected result: pages stay fast for years of reports; the cash drawer matches "Collected".
- How we'll know / review on: after one month at the brother's lab, compare a week of cash with "Collected", and look for list requests over 500 ms.
- Replaces: the single payment date and method on a bill, and the single sample text on a test.
- Docs updated: `docs/architecture/system-design.md`, `docs/refactoring-backlog.md`, `PROGRESS.md`, the `frontend-standards` skill.
- Outcome:

### 2026-12-24 — The app bar stays in sight; payment and sex are asked, never guessed
- Status: Active
- Area: product
- Decision: (1) The dark app bar is part of the layout of every signed-in page and stays at the top on a tablet and computer. On a phone it scrolls away, because the bottom bar stays. Page titles sit in the same dark area, without breadcrumbs. (2) New sample shows the bill, the discount and "When do they pay?" (After report, Advance, All now) in a panel beside the form, with Register always in sight. (3) Sex starts empty and must be chosen. (4) When a save gets no answer, the message says only that it may have been saved, never "not saved". (5) On a phone the patient's report has its own layout; the paper and the PDF are unchanged.
- Why: the founder saw the header scroll away and said that staff would not notice the payment bar. A preselected sex can put the wrong normal range on a report. "Not registered" after a lost connection invites a second registration.
- Alternatives considered: the bar also fixed on a phone (two fixed bars take about a sixth of the screen); payment in a separate window (one more step for every patient).
- Also asked by the founder: AI pictures of women in a lab, on sign-in, sign-up and setup. Not done; the earlier entry "Our own drawings instead of stock photos" stands. Real photos of the brother's lab are welcome on the marketing site, with permission.
- Expected result: fewer missed discounts and advances; no wrong ranges from a wrong sex.
- How we'll know / review on: watch ten registrations at the brother's lab.
- Docs updated: `docs/product/design-direction.md`, `docs/product/phone-and-desktop.md`, `docs/refactoring-backlog.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-24 — Our own error monitoring instead of an outside service
- Status: Active
- Area: engineering, legal
- Decision: Faults in the lab app and the backend are stored in our own database (`app_faults`) and listed under "Faults" in the admin panel. A chat webhook can announce each new one. Anything that could describe a patient is removed before storing.
- Why: error text and stack traces can contain patient names and results. An outside service would be one more company holding health data, with a contract, a cost and questions from foreign labs. At this size a table and a list are enough.
- Alternatives considered: Sentry (better grouping, readable stack traces, uptime alerts; needs an account, a package and a data agreement); only log files (nobody reads them).
- Limits: it cannot report when the backend or the internet is down; background jobs (PDF, scheduled tasks) are not covered yet; code places of the web app are from the packed files, so harder to read.
- Expected result: we know about a fault the same day, before the lab calls.
- How we'll know / review on: at five paying labs, count faults that a lab told us first. If more than one in five, use an outside service.
- Docs updated: `docs/refactoring-backlog.md` (B-087), `docs/architecture/system-design.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-24 — Results save themselves when a field is left, not while typing
- Status: Active
- Area: product
- Decision: Enter results saves when a field is left and when the page is left. A failed save stays in the browser's memory with a message on every page; it is never written to the computer's disk. The "Save draft" button is gone. Signing stays a separate, deliberate step.
- Why: a save in the middle of typing "70" would store "7" and could send a false critical alert to the doctor. Staff often share one computer, so patient results must not stay on its disk.
- Alternatives considered: save every few seconds (false alerts); keep a copy in the browser's storage (patient data on a shared computer).
- Expected result: nobody loses typed results.
- How we'll know / review on: ask the pilot lab after two weeks.
- Limits: when two people edit the same report at once, the last save wins (B-090).
- Docs updated: `docs/refactoring-backlog.md` (B-078, B-090), `PROGRESS.md`.
- Outcome:

### 2026-12-24 — The founder approved the redesign; one light theme, one work list, no automatic resend
- Status: Active. Built so far: the shared parts, the menu, Today, More and the error pages. Not opened in a browser yet.
- Area: product, engineering
- Decision:
  - All screens on the canvas are approved and are built one by one, Today first.
  - One light theme. The unused dark styles are removed from `labOS-app`.
  - Today replaces the dashboard and the sample worklist (`/accessions`). Reports are sorted by when they are due: time the sample was taken plus the longest test time.
  - The app never sends a save again by itself, whatever the save. Reading may be tried once more after a lost connection or server fault. If the connection drops during a save, the message says that it may have been saved.
- Why: nothing ever switched dark mode on, so it was code nobody could see or test. The dashboard repeated the menu, and staff need one list that says what to do next. A payment, signature or registration sent twice costs more than one extra click.
- Alternatives considered: a dark theme now (double work on each screen, no lab asked); keeping the worklist beside Today (two lists of the same reports); automatic resend with a key that stops doubles (better in the long run, but needs backend work on every save).
- Expected result: fewer late reports, and no double payments or registrations caused by the app.
- How we'll know / review on: in the pilot lab, ask after two weeks whether staff work from Today, and count reports signed late.
- Replaces: the dashboard and worklist pages; "direction approved, build not approved" in `PROGRESS.md`.
- Docs updated: `CLAUDE.md` (rules 14, 15), `docs/product/design-direction.md`, `docs/architecture/system-design.md`, `docs/refactoring-backlog.md`, the `frontend-standards` skill, `PROGRESS.md`.
- Outcome:

### 2026-12-24 — Our own drawings instead of stock photos in the lab app
- Status: Active. The founder left the final choice to Claude; the founder has not reviewed the result.
- Area: product
- Decision: Sign-in, sign-up and first-time setup use our own pictures: a rack of sample tubes that fills, and the lab's own report building itself. No photo of a model in a lab coat.
- Why: Nielsen Norman Group reports that people skip stock photos of generic people and look at pictures of the real product (https://www.nngroup.com/articles/photos-as-web-content/, read as a search summary). An "American" model would also look foreign to an Indian lab and generic to an American one. The report preview shows the owner what they get in the first minute.
- Alternatives considered: stock photo (generic, slower to load, used by many rivals); a real photo of the brother's lab (good, but for the marketing site, with permission).
- Expected result: the app is remembered for its own look, and more owners finish the setup.
- How we'll know / review on: watch the first five labs do the setup; ask what they remember. No test of login pictures was found, so this is a judgement.
- Docs updated: `docs/product/design-direction.md`.
- Outcome:

### 2026-12-24 — No doctor commission in LabOS, in any country
- Status: Active. The founder asked Claude to research it and proceed on the result. Design changed; the code still has the ledger (B-083). A lawyer has not confirmed it.
- Area: product, legal, market
- Decision: LabOS does not calculate, record or show commission for doctors. It helps a lab win doctors through service: critical results phoned at once, reports on time (shown per doctor), who has sent nobody this month, and a ready message introducing the lab.
- Why:
  - India: clause 6.4.1 of the 2002 medical code bars doctors from taking commission for referrals, and 6.4.2 extends it to "specimen or material for diagnostic purposes" (text read at https://ijme.in/articles/the-indian-medical-council-professional-conduct-etiquette-and-ethics-regulations-2002/?galley=html; reported still in force in late October 2026). It is written for doctors, not labs, but the doctor the lab wants would carry the risk.
  - Abroad (search summaries, not the laws): a crime in the US for all payers (EKRA) and in Australia for pathology; acted against in Kenya, Nigeria and Abu Dhabi. Nothing found for the UK, Germany or the Philippines.
  - Rivals: Drlogy advertises automatic referral commission in India. The foreign lab software we found advertises result and ordering portals; no commission feature was seen (absence not proven).
  - What doctors value: speed, result quality, clear reports and being told about problems (US hospital study https://pubmed.ncbi.nlm.nih.gov/27684982/, Rwanda study https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7737678/). No study compared these with commission.
- Alternatives considered: a setting that is off by default (still puts the ledger in the product, and in every security or legal review); keeping it for India only (the rule is against it there too).
- Expected result: one product for every country, and a trust argument rivals with a commission engine cannot use. Cost: some Indian labs will ask for it and may choose a rival.
- How we'll know / review on: count labs that refuse LabOS because of it during the first 20 sales talks. A lawyer confirms before launch.
- Replaces: the "Proposed" Doctors entry below; the commission part of PRD sections 5, 6 and 8; "commissions are record-keeping only" in `PROGRESS.md`.
- Docs updated: `docs/product/design-direction.md`, `docs/product/prd.md`, `docs/refactoring-backlog.md` (B-081, B-083), `PROGRESS.md`. `docs/architecture/` still describes the ledger because the code still has it.
- Outcome: (fill in later)

### 2026-12-24 — Billing is built around money received, money owed and the cash drawer
- Status: Active (design only). The founder said yes to the daily cash count on 2026-12-24.
- Area: product
- Decision: Billing opens on money received today and the unpaid bills of signed reports. A daily cash count is added. The stacked number cards and the income statement are not in the new design; the month view keeps received, spent and what is left.
- Why: the first lab takes most payments after the report, often in cash, so the daily questions are who owes and whether the drawer is right.
- Alternatives considered: keeping four number cards (they push the bills down the page); a full income statement (an accountant's job, and the PRD rules out replacing accounting).
- Expected result: a lab can close the day in under a minute, and trusts the total more than the paper register.
- How we'll know / review on: the first test in the brother's lab: is the cash counted every day after two weeks? If not, remove it.
- Replaces: today's billing page with its summary cards and income statement, once built.
- Docs updated: `docs/product/design-direction.md`, `docs/refactoring-backlog.md` (B-082), `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-24 — Doctors screen is about reports and phone calls; commission is left out of the drawing
- Status: Superseded by 2026-12-24 (No doctor commission in LabOS, in any country)
- Area: product, legal
- Decision: the Doctors screen shows who to phone, who is waiting and how many patients each doctor sent. It shows no commission.
- Why: India's 2002 medical code, reported still in force in October 2026, is described as barring doctors from commission for referrals. In the US a 2018 law (EKRA) makes paying for lab referrals a crime, up to 10 years in prison. Kenya, Nigeria and Abu Dhabi also act against it.
  Read as search summaries of law-firm and news pages, not the laws themselves; a lawyer must confirm. A commission ledger on a main screen would also hurt trust with foreign labs.
- Alternatives considered: drawing the ledger as in today's app; keeping it as a setting that is off by default (the likely choice if the brother's lab needs a record).
- Expected result: the screen is safe to show in every country, and useful to labs that pay no commission.
- How we'll know / review on: the founder's answer, and a lawyer before launch.
- Replaces: nothing yet. PRD section 5 still lists the commission ledger.
- Docs updated: `docs/product/design-direction.md`, `docs/refactoring-backlog.md` (B-081), `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-24 — Patients pay after the report by default, with an optional advance
- Status: Active (design only, nothing built)
- Area: product
- Decision: New sample starts on "After the report". An advance or the full amount can be taken at registration or at a home visit. The rest is taken on the Report screen.
- Why: the founder says this is how the brother's lab works: sample first, payment after the report, sometimes money in advance.
- Alternatives considered: keeping "Paid now" as the default (wrong for the first lab, and staff in a hurry would record money nobody gave).
- Expected result: fewer wrong "paid" bills, and the amount left is visible when the report is handed over.
- How we'll know / review on: the first test in the brother's lab. This is one lab; labs abroad may take payment first, so the default may need to become a lab setting.
- Replaces: "Paid now" as the default in the New sample design.
- Docs updated: `docs/product/design-direction.md`, `docs/refactoring-backlog.md` (B-080), `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-24 — Typed results save themselves as a draft; home samples need a name check and a label on every tube
- Status: Active (design only, nothing built). The founder agreed to automatic drafts. The home visit steps are Claude's proposal, waiting for the founder's review.
- Area: product
- Decision: Enter results saves a draft while someone types, and never signs by itself. In Home visits, "Samples taken" needs a name and age check, the last meal when a test needs fasting,
  and a label number for every tube.
- Why: today typed results are kept only after "Save draft", so an easy Back button could lose them. Tubes from several homes travel in one bag; an unlabelled tube can end up as another patient's result.
- Alternatives considered: asking "Save before you leave?" (one more question, and no help if the browser closes); leaving labels optional, as in today's app (faster, but unsafe).
- Expected result: no lost results, and no unlabelled tubes from home visits.
- How we'll know / review on: the first test in the brother's lab: does the person who visits fill in the steps at the door, or later in the lab? If later, make them shorter.
- Replaces: the "Save draft" button in the design of 2026-12-23.
- Docs updated: `docs/product/design-direction.md`, `docs/refactoring-backlog.md` (B-078, B-079), `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-24 — One named way back on every inside screen, and no trail
- Status: Active (design only, nothing built)
- Area: product
- Decision: every screen opened from another has one way back, top left, to where the person came from. Main screens have none. No breadcrumb trail.
- Why: the founder asked for it. On a computer, New sample, Enter results and Report had none, and on a phone a report opened from a patient went back to Today.
- Alternatives considered: only the browser's Back button (hidden when the app is installed, and easy to leave the app with); a full trail, as in today's app (the app is two levels deep, so it repeats the menu).
- Expected result: new staff find their way without asking, and return to the same patient or list.
- How we'll know / review on: the first test in the brother's lab: does anyone get stuck, or start again from Today? Review if a third level appears.
- Replaces: the breadcrumb trail in today's lab app, once the redesign is built.
- Docs updated: `docs/product/design-direction.md`, `docs/refactoring-backlog.md` (B-078), `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-24 — One calmer, more premium style for every screen; test tubes only where someone handles a sample
- Status: Active (design only, nothing built)
- Area: product
- Decision: the founder chose the second Patients design. Its rules go to every screen: one star per screen, problems first, nothing said twice, fewer
  lines. Tubes are removed beside patients and in past visits. They stay, with the name written, in New sample, Today (computer) and Enter results.
- Why: the founder found the tubes beside patients messy, and Claude agreed. A tube helps only when someone has to take or find a sample. Cap colours are
  not the same between makers, so colour alone can mislead a lab abroad.
- Alternatives considered: the first Patients design (plainer, less to remember); tubes on every screen as our mark (decoration, and crowded).
- Expected result: a more expensive look for labs abroad, with no loss of speed in result entry.
- How we'll know / review on: the first test in the brother's lab: can staff find a late sample and the right tube without asking? Do labs abroad comment on the look?
- Replaces: the tube as our mark on every sample (2026-12-23).
- Docs updated: `docs/product/design-direction.md`, `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-24 — Result lines appear only on results outside normal while entering; on every numeric result in the printed report
- Status: Active (design only, nothing built)
- Area: product
- Decision: the founder chose version B for Enter results: a thin line with a dot, shown only when a result is low, high or critical, plus words such as
  "0.2 below normal". Normal results show the word "Normal". The printed report shows the line on every numeric result with a normal range; this part was
  Claude's recommendation, drawn after the founder chose B without commenting on it.
- Why: the five-part bar made every Low look equally bad and looked like a slider. While entering, staff need the problems to stand out; on paper, a patient
  reads slowly and is reassured by seeing the dot inside the normal part.
- Alternatives considered: version A, a line on every row. It shows where a normal result sits, but adds a line to rows that need no attention.
- Expected result: staff find the results to check faster, and phones need less scrolling.
- How we'll know / review on: watch the brother's lab enter results in the first test there; ask if they miss the line on normal results.
- Open: a pathologist must agree the scale. Each test has its own, so line lengths cannot be compared between tests (the report says so).
- Replaces: the five-part bar of 2026-12-23.
- Docs updated: `docs/product/design-direction.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-23 — Phones get their own components; results use a five-part bar instead of the lane
- Status: Active for phone components; the five-part bar is Superseded by 2026-12-24
- Area: product
- Decision: a phone screen is designed from parts that suit a phone (lists instead of tables, steps instead of a long form, panels from the bottom, a menu
  bar at the bottom), not the computer page made smaller. Each result shows a bar with five parts (critical, low, normal, high, critical) and its word in one
  column. The founder approved both, and asked for a more modern, premium look for selling abroad; that look is drawn and still **waiting for a yes**.
- Why: the founder disliked the lane, most of all on a phone. The strip was too thin there and its labels jumped from side to side on a computer. The first
  phone screens showed fewer than two patients. Shopify and the NHS both turn tables into lists on small screens. Recommending the lane was Claude's mistake.
- Alternatives considered: keep the lane (unreadable on phones); scroll tables sideways (Mercury does, and the amount ends up off the screen); React Bits
  effects in the app (they slow down people who enter results all day; fine for the marketing site).
- Expected result: staff can read and enter results on a phone without help, and the app looks like nobody else's.
- How we'll know / review on: watch the first lab's staff use it on their own phones; ask three outsiders which app looks most trustworthy. Review after the first week of real use.
- Replaces: the lane part of the entry below. Its rules on fixed bars and long text stay, except that phone lists may now cut long test names.
- Docs updated: `product/design-direction.md`, `product/phone-and-desktop.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-23 — Result entry uses the lane; fixed bars and long text follow one rule on every screen
- Status: Partly superseded 2026-12-23 (the lane only; see the entry above)
- Area: product, design
- Decision: version B, the lane, for result entry. On every screen the patient (or search) stays at the top and the main button stays on screen; the menu
  scrolls away. Each screen is one layout for all sizes. Long text is cut only in lists, with the full text on hover and focus; on phones it wraps.
- Why: the founder took Claude's recommendation and asked what happens on scrolling. A blood count is longer than a laptop screen, and typing a result under
  the wrong patient is the mistake to prevent, so the name must always be in view.
- Alternatives considered: A, the bench (each test reads well alone, but the eye must compare many small lines); keeping the whole header fixed (takes too much
  of a small laptop); separate phone pages (two things to keep equal).
- Expected result: staff finish a report without scrolling back up, and nobody signs or types under the wrong patient.
- How we'll know / review on: the same ten-report test at the first lab; count scrolls back up and wrong-patient mistakes.
- Replaces: the open choice between A and B in the entry below.
- Docs updated: `docs/product/design-direction.md`, `docs/refactoring-backlog.md`, `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-23 — "The calm lab" is the design direction for the lab app
- Status: Active
- Area: product, design
- Decision: white, quiet screens; one deep blue-green; red only for critical results; IBM Plex Sans; the range line as our own mark. Details are in
  `docs/product/design-direction.md`. The first screen, result entry, is drawn in two versions; the founder has not chosen one yet.
- Why: staff look at this app all day, so colour must mean something. The range line shows how far a result is from normal, which a plain table does not.
- Alternatives considered: the earlier mock-ups (made before a direction was agreed); 3D, glass and scroll effects (slow for daily work); a dashboard of charts.
- Expected result: a new person can type and sign a blood count without training, and can point out the results that need attention within a few seconds.
- How we'll know / review on: watch the first lab's staff enter ten real reports; compare the time and mistakes with paper.
- Replaces: the early mock-ups in `docs/product/ui-review.md`.
- Docs updated: `docs/product/design-direction.md`, `docs/refactoring-backlog.md`, `PROGRESS.md`.
- Outcome: (fill in later)

### 2026-12-23 — Twelve outside skills, each with one job, inside this project only
- Status: Active
- Area: engineering, design
- Decision: use the best skill for each job, whoever made it, not only the packs the founder named. Installed as copies in `.claude/skills/`:
  one from interface-design, four from Emil Kowalski, two from Vercel, three from ECC, one from UI UX Pro Max, one from Google Stitch.
  Claude follows the "Order for design work" in `docs/claude-code-tools.md` without being told.
- Why: the founder asked Claude to look for better options and keep everything in this project. `interface-design` is made for management apps,
  while most design skills are made for marketing pages. Full packs were refused because they add scripts that run by themselves.
- Expected result: better design and safety checks with no clash between skills.
- How we'll know / review on: after the first redesigned screen, remove any skill that was not used or gave bad advice.
- Replaces: the part of "Few Claude Code tools" below that left out ECC and UI UX Pro Max completely.
- Docs updated: `docs/claude-code-tools.md`.
- Outcome: (fill in later)

### 2026-12-23 — Few Claude Code tools, chosen by Claude; no full capability registry
- Status: Active
- Area: engineering
- Decision: add only the shadcn skill and the `typescript-lsp` plugin. Claude picks tools for each task. `docs/claude-code-tools.md` records
  what we chose, rejected and need keys for, instead of listing every capability.
- Why: Claude Code already chooses skills by their descriptions, and with well over 100 skills many descriptions are cut short. A full list would go out of date.
- Alternatives considered: ECC, UI UX Pro Max, MotionSites, Stitch, Superpowers, Context7 (reasons on that page); a full `CAPABILITIES.md`.
- Expected result: the right tool gets used without the founder naming it.
- How we'll know / review on: 2027-01-31. How often did the founder have to name a tool, and did we miss any rejected one?
- Replaces: —
- Extended the same day at the founder's request: the page also says which tools do which job and how they work together.
- Docs updated: `docs/claude-code-tools.md`, `CLAUDE.md` (rules 12 and 13).
- Outcome: —

### 2026-12-23 — The backend chooses the range for the patient's age; built-in ranges are for adults only
- Status: Active
- Area: clinical safety, data model
- Decision: a fourth kind of range, `by_age`, lists limits by age and sex. `Report.printedPanels()` keeps only the one that fits the patient
  on the day of the sample, so entry, signing, PDF, alerts and the patient's page use the same. Built-in number ranges start at 18 years.
  No fitting range means "Not checked", never the adult range. Overlapping ages are refused.
- Why: children were compared with adult values. A missing flag is visible; a wrong one is trusted.
- Alternatives considered: choosing the range in the app as well (the rule would exist twice, and the patient's link would need the exact age).
- Cost: children get no flags and no critical alerts until step 4. Staff see "Not checked" beside each result.
- How we'll know / review on: the pathologist's answers for children (B-070, step 4).
- Docs updated: `data-model.md`, `critical-limits-for-review.md`, `refactoring-backlog.md`, `panels.openapi.yaml`.

### 2026-12-23 — Patients have a date of birth, and a signed report keeps its own patient details
- Status: Active
- Area: clinical safety, data model
- Decision: the text column `patients.age` is replaced by `date_of_birth` and `is_birth_date_estimated`. Ages are worked out on the sample day.
  `reports.signed_patient` locks name, number, sex and age at signing. Next: normal ranges by age and sex; no matching range means "Not checked".
- Why: a saved age never grows, so a baby would stay a baby, and ranges by age would be wrong.
- Alternatives considered: requiring a date of birth (many walk-in patients only know their age).
- Expected result: a child's second visit shows the right age without anyone retyping it.
- How we'll know / review on: the pilot lab's returning children.
- Docs updated: `refactoring-backlog.md` (B-070 to B-072). Also `data-model.md` and `erd.md`.

### 2026-12-23 — Each lab sets its own critical limits; built-in ones wait for a pathologist
- Status: Active
- Area: clinical safety
- Decision: the test editor has "critical at or below" and "critical at or above". A limit inside the normal range is refused. The built-in
  numbers stay as they are until a pathologist fills in `docs/product/critical-limits-for-review.md`.
- Why: published lists differ between hospitals, and the choice is a medical one.
- Alternatives considered: putting the Royal College numbers in at once (nobody qualified has approved them for our labs).
- Expected result: the pilot lab's pathologist approves a list in one sitting.
- How we'll know / review on: before the first real lab relies on alerts.
- Docs updated: `refactoring-backlog.md` (B-069, B-070).

### 2026-12-23 — A critical result alerts the lab's clinical staff at once
- Status: Active
- Area: clinical safety, product
- Decision: saving or correcting a result beyond the test's critical limits sends a live alert to the owner, pathologists and technicians
  who have LabOS open. Saving the same value again does not alert.
- Why: a dangerous result must not wait until someone opens the report. Phlebotomists get none, because they may not open reports.
- Alternatives considered: the whole lab (shows results to staff without access); pathologists only (a small lab's owner may be the only signer);
  alerting when signing (too late).
- Expected result: critical results are noticed within seconds while someone has the app open. It is not a guarantee: nobody is told when the app is
  closed, and LabOS does not record who saw it.
- How we'll know / review on: the pilot lab. Then decide on a WhatsApp message and a record of who informed the doctor.
- Docs updated: `system-design.md` section 13, `refactoring-backlog.md` (B-062, B-069).

### 2026-12-23 — What a report status allows is written once; critical results are called CRITICAL
- Status: Active
- Area: engineering, clinical safety
- Decision: `labOS-app/src/lib/report-status.ts` holds one table of what each status allows; screens ask it instead of comparing the status.
  Screen and PDF both say LOW, HIGH, CRITICAL LOW or CRITICAL HIGH. The PDF works the flag out from the printed range.
- Why: about 10 files each had their own check and had drifted apart (B-067). "Critical" is the usual laboratory word; "panic" reads badly to a patient.
- Alternatives considered: full State pattern with a class per status (too much for two statuses).
- Expected result: a new status, such as "amended", is added in one place and the compiler asks for its rules.
- How we'll know / review on: when the third status is added.
- Docs updated: `refactoring-backlog.md`.

### 2026-12-23 — Ordered tests without a result are printed as "-", and signing warns about them
- Status: Active
- Area: product, clinical safety
- Decision: the PDF lists every ordered test. The signer sees which ones have no result and can still sign.
- Why: leaving a test out silently hides that it was ordered but not done.
- Alternatives considered: blocking the signature (labs do send partial reports); leaving empty tests out (the old way).
- Expected result: fewer incomplete reports sent by mistake.
- How we'll know / review on: the pilot lab. If they often leave tests of a panel out on purpose, offer to hide them.
- Docs updated: `refactoring-backlog.md`.

### 2026-12-23 — A result is compared only when the whole text is one number
- Status: Active
- Area: product, clinical safety
- Decision: commas are accepted (7,500; 1,50,000; 150,000). Anything else ("<0.01", "12.5 g/dL", "1.5 lakh", "1,5") is not
  compared: the entry screen says "Not checked" and the report prints no "Normal".
- Why: guessing a number from text gave false critical and false normal flags. No flag is safer than a wrong one.
- Alternatives considered: reading the first number (the old way, unsafe); converting words such as "lakh" (guesses at units).
- Expected result: no wrong flags; staff type plain numbers because the unit is already shown.
- How we'll know / review on: the pilot lab. If analysers there report "<0.01" often, add support for such values. A country with
  decimal commas needs its own rule before launch there.
- Docs updated: `refactoring-backlog.md`.

### 2026-12-23 — All frontends restructured in one go; testing comes at the end
- Status: Active
- Area: engineering
- Decision: labOS-app, labOS-admin and labOS-web all moved to the frontend standard now, with type and lint checks only. One
  complete test of the whole product follows (founder).
- Why: the founder wants one structure everywhere and one full test instead of testing each module.
- Alternatives considered: Claude's advice had been to refactor the other modules only when touched and go to the pilot lab sooner.
- Expected result: the final test finds a noticeable number of faults, because a lot changed without being run.
- How we'll know / review on: the number and severity of faults in the final test.
- Replaces: the module-by-module order with browser checks after each one.
- Docs updated: `system-design.md`, `FEATURE_INVENTORY.md`, `refactoring-backlog.md`, `PROGRESS.md`.

### 2026-12-23 — Nothing invented is shown, printed or promised
- Status: Active
- Area: product, legal
- Decision: a fact we do not have is left out. Removed: LabOS bank details, phone, address and the frontend's own tax invoice; doctors'
  bank details and TDS; the logo, NABL and Hindi fields that saved nothing; plan features that are not built. Bank transfer stays
  hidden until real bank details are set.
- Why: labs hand these papers to patients, doctors and tax officers. One false paper costs more trust than a missing field.
- Alternatives considered: keeping placeholders with a warning (they reach real customers sooner or later).
- Expected result: fewer things on screen, all of them true. This is an edge over products that oversell.
- How we'll know / review on: the pilot lab finds no wrong fact on any printout; review at the pilot.
- Docs updated: `FEATURE_INVENTORY.md`, `billing-and-payments.md`, `refactoring-backlog.md`.

### 2026-12-23 — The PDF always carries the lab's header; one report layout
- Status: Active
- Area: product
- Decision: pre-printed paper margins apply to browser printing only. Downloaded and patient PDFs always show the lab's name and
  footer note. Three different report layouts became one.
- Why: patients of labs with pre-printed paper received a PDF without the lab's name.
- Expected result: every report a patient or doctor opens says which lab made it.
- How we'll know / review on: the final test and the pilot lab.
- Replaces: the PDF hiding its header for pre-printed paper.
- Docs updated: `FEATURE_INVENTORY.md`.

### 2026-12-23 — New owners and staff get a link, never a password
- Status: Active
- Area: security
- Decision: creating a lab returns a one-time set-password link. Opening any invite link shows a button first; only pressing it uses the
  code. An email that already belongs to a lab is refused.
- Why: passwords were shown on screen and sent by WhatsApp, and WhatsApp's link preview could use up the one-time code.
- Alternatives considered: emailing the link (needs our own mail sender first).
- Expected result: nobody at LabOS ever knows a customer's password.
- How we'll know / review on: the final test, with a link really sent by WhatsApp.
- Docs updated: `system-design.md`.

### 2026-12-23 — Bank transfers and paused labs in the admin panel
- Status: Active
- Area: engineering, finance
- Decision: approving a transfer requires confirming the bank statement, and settles the payment the lab submitted. Renewing early
  adds to the time already paid for. A paused trial resumes as a trial. The admin panel has separate Labs, Payments and Plans pages.
- Why: no submitted transfer could be approved, early renewal lost paid days, and a paused trial came back as a paying lab.
- Expected result: a lab paying by transfer is active the same day without a database fix.
- How we'll know / review on: the final test; the first real transfer.
- Docs updated: `billing-and-payments.md`, `refactoring-backlog.md`.

### 2026-12-23 — Who sees what in the lab app
- Status: Active
- Area: product
- Decision: phlebotomists see home collections, not the patient list or dashboard. Only the owner sees plan and payment prompts. AI
  explains results but does not copy or change values. Prices are set during setup.
- Why: phlebotomists landed on a refused page, staff were asked to pay, and AI could miscopy a value.
- Expected result: each person sees only what they can use.
- How we'll know / review on: the pilot lab's staff find their work without asking.
- Docs updated: `FEATURE_INVENTORY.md`.

### 2026-12-23 — The database is reachable only through the LabOS backend
- Status: Active
- Area: security (labOS-service)
- Decision: Supabase's own web API gets no access to any table: row-level security on, public roles revoked, by the last
  migration. LabOS invoice PDFs live in a private bucket and open through one-hour links.
- Why: the docs claimed row-level security protected each lab, but it was never switched on. Every cloud table could be read and
  changed with the public key. Only test data was there (founder, 2026-12-23), so no patient was affected.
- Alternatives considered: per-lab policies (many rules to keep right for an API we do not use; the backend checks the
  lab); switching the API off in the dashboard only (a setting that a new project would not have).
- Expected result: a leaked publishable key opens nothing.
- How we'll know / review on: `scripts/smoke-local-staff-signing.py` tries it on every run; review before the first real lab.
- Replaces: the per-lab policies described in `data-model.md` section 7, which were never built.
- Docs updated: `docs/architecture/data-model.md`, `erd.md`, `billing-and-payments.md`, `docs/refactoring-backlog.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-23 — Claude reaches Supabase read-only, and only the LabOS project
- Status: Active
- Area: security, engineering
- Decision: the Supabase MCP server in `.mcp.json` is limited to one project, read-only, with only the docs, database,
  debugging and development tools.
- Why: the sign-in otherwise gives an AI tool write access to every project on the account. Schema changes go through migrations.
- Alternatives considered: full access with all tools (the founder's first command; replaced with their approval).
- Expected result: Claude can inspect tables, logs and security warnings, and cannot change data.
- How we'll know / review on: before the first real lab's data is stored. Read access still shows patient data, so
  point it at a separate test project then.
- Replaces: —
- Docs updated: `PROGRESS.md`.
- Outcome:

### 2026-12-23 — A signed report keeps its own copy of the tests and ranges
- Status: Active
- Area: clinical safety (labOS-service, labOS-app)
- Decision: signing stores the panels as printed (`reports.signed_panels`). Panels are edited in place, and a test that
  already has results cannot be removed.
- Why: changing a range or a name must not change a report a patient already has.
- Alternatives considered: versioned panels (more tables and joins for the same result); copying the range onto each
  value (loses the layout and the tests left empty). Known gap: the signer's own details are not copied yet (B-053).
- Expected result: reprints always match the original.
- How we'll know / review on: 2027-02-28, with the pilot lab.
- Replaces: panels read live at print time (B-016).
- Docs updated: `docs/refactoring-backlog.md`, `docs/architecture/data-model.md`, `docs/architecture/erd.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-23 — A signature is an image in Postgres that only its signer can set
- Status: Active
- Area: security (labOS-service, labOS-app)
- Decision: the browser shrinks the image and the profile stores it (max 80,000 characters). Links are refused. The owner may correct a
  colleague's registration number, but cannot set their signature.
- Why: fits the Postgres-only rule, needs no storage bucket, and nobody can swap the picture behind a link later.
- Alternatives considered: a Supabase storage bucket (the cloud one, `lab-assets`, is public and would expose signatures).
- Expected result: signatures appear on signed PDFs.
- How we'll know / review on: 2027-02-28, with the pilot lab.
- Replaces: upload to the `lab-assets` bucket, which refused staff uploads.
- Docs updated: `docs/refactoring-backlog.md`, `docs/architecture/data-model.md`, `docs/architecture/erd.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-23 — LabOS shows only what it knows
- Status: Active
- Area: product (labOS-app, labOS-service)
- Decision: missing data is shown as missing. No invented patient details, prices, percentages or delivery states; the
  trend chart states the change and does not judge it; a message is "opened in WhatsApp", not "sent"; the profit tab became
  an income and expenses statement.
- Why: in a lab, a plausible wrong value is worse than an empty one, and trust is what a small lab buys from us.
- Alternatives considered: keep the screens full for demos (rejected: staff cannot tell which values are real).
- Expected result: some screens look emptier; staff can rely on what is there.
- How we'll know / review on: 2027-02-28, with the pilot lab.
- Replaces: placeholder values across billing, patients, referrals and collections.
- Docs updated: `docs/refactoring-backlog.md`, `docs/architecture/data-model.md`, `docs/architecture/erd.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-23 — Patient report links last 90 days and the lab can renew them
- Status: Active
- Area: product, security (labOS-service, labOS-app)
- Decision: a link works for 90 days from signing. Amending the report or pressing "Renew for 90 days" restarts the period.
  The link stays the same, so a renewed report's printed QR code works again.
- Why: long enough for follow-up visits, while an old forwarded link stops working.
- Alternatives considered: links that never expire (what we had); a new link on each renewal (rejected: it would break
  the QR code on paper already given to the patient). Consequence: renewing does not cut off someone who has the old link.
- Expected result: few patients meet an expired link; those who do ask the lab, which renews it in one click.
- How we'll know / review on: ask the pilot lab how often patients call about expired links.
- Replaces: links with no end date. The founder approved the suggested 90 days on 2026-12-23.
- Docs updated: `docs/refactoring-backlog.md` (B-042), `docs/architecture/data-model.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-23 — A patient link opens only signed reports, and shows only what is printed on them
- Status: Active
- Area: product, legal, architecture (labOS-service, labOS-app)
- Decision: the public endpoints (report, PDF, AI summary) refuse unsigned reports and expired links. The public
  response lists its fields by hand instead of returning the database record.
- Why: unsigned results are not a medical report and must not reach a patient. The old response also gave anyone with
  the link the patient's phone, address and date of birth. The phone number is also left off the PDF a link downloads;
  the copy staff download still prints it.
- Alternatives considered: hide fields in the web page only (rejected: the data would still be sent).
- Expected result: a leaked or forwarded link exposes the report and nothing else.
- How we'll know / review on: the end-to-end script checks it on every run.
- Replaces: `GET /reports/share/:token` returning the `Report` entity.
- Docs updated: `docs/refactoring-backlog.md` (B-038, B-041 to B-043), `PROGRESS.md`.
- Outcome:

### 2026-12-23 — Postgres is the only database
- Status: Active
- Area: architecture
- Decision: the founder confirmed Postgres as the only database. It also runs the job queue (pg-boss); no Redis, MongoDB
  or second store. Today it is Supabase Postgres, reached over a normal Postgres connection.
- Why: one system to secure, back up and pay for, and a job can commit in the same transaction as the data it is about.
- Alternatives considered: none proposed.
- Expected result: enough for our size (labs with 10–50 samples a day).
- How we'll know / review on: slow queries or a growing job backlog in production.
- Replaces: nothing; confirms the existing setup.
- Docs updated: `PROGRESS.md`.
- Outcome:

### 2026-12-23 — LabOS prints no accreditation claim, and shows no field it cannot store
- Status: Active
- Area: product, legal (labOS-app)
- Decision: LabOS never states that a lab is NABL accredited or ISO 15189 compliant by default. Settings shows only
  fields the backend stores, so NABL ID, report email and WhatsApp number were removed from it.
- Why: the backend had no column for the NABL ID, so receipts and statements fell back to "NABL Accredited" for every
  lab. That is a false claim made in the lab's name. The three fields were also reported as saved while being dropped.
- Alternatives considered: add the columns now (postponed: no lab has asked, and an accreditation number needs rules
  about when it may be printed; B-039).
- Expected result: nothing LabOS prints can expose a lab to a false-accreditation complaint.
- How we'll know / review on: ask the pilot lab whether it is accredited and what it must print, before launch.
- Replaces: the NABL fallbacks and the three settings fields.
- Docs updated: `docs/refactoring-backlog.md` (A-015 to A-019, B-038 to B-040), `PROGRESS.md`.
- Outcome:

### 2026-12-22 — Frontend structure follows residency-frontend; TanStack Query, no Redux
- Status: Active
- Area: architecture (labOS-app, labOS-admin, labOS-web)
- Decision: all frontends follow the `frontend-standards` skill, adapted from residency-frontend. Route groups
  `(public)` and `(protected)`; route-specific UI in `app/…/<route>/_components/<name>/index.tsx`; UI used by several
  routes in `components/`; `features/<area>/<verb-noun>/` holds only API slices (`.service.ts`, `.interface.ts`,
  `use-<verb-noun>.ts`) mirroring the backend use cases; shared React Hook Form fields in `components/form/`.
  Server data stays in TanStack Query: residency's Redux thunks are replaced by `use-<verb-noun>` hooks.
- Why: the founder values residency-frontend's readability: names say what a file does, and every feature looks the
  same. Mirroring the backend slices means a developer finds the frontend call for any endpoint by name.
- Alternatives considered: adopt Redux as residency does (rejected: TanStack Query already caches server data;
  Redux would store it twice and add a thunk per call with no user-visible gain); keep UI under
  `features/<area>/components` (rejected by the founder in favour of the residency layout).
- Expected result: smaller components, one form-field implementation instead of ~160 hand-written inputs, no hidden
  API errors, and new screens built the same way without re-explaining conventions.
- How we'll know / review on: 2027-02-28. Do new features land in the documented layout without review comments
  about structure? Are there any new silent `catch` blocks or raw inputs?
- Replaces: the per-feature `api/ components/ schemas/ types/` layout of labOS-app and labOS-admin, and code-audit
  skill §5's short frontend notes.
- Docs updated: `.claude/skills/frontend-standards/SKILL.md`, `.claude/skills/code-audit/SKILL.md`,
  `docs/architecture/system-design.md`, `PROGRESS.md`.
- Outcome: —

### 2026-12-22 — Edit existing migrations during development; develop against a local Supabase stack
- Status: Active
- Area: engineering
- Decision:
  - Until the first real lab's data is stored, schema changes go into the migration that creates the table, not into
    new migrations (CLAUDE.md rule 10). The two migrations added earlier today were folded into `create-profiles-table`
    and `create-reports-table`.
  - Development runs against a **local Supabase stack** (Supabase CLI in Docker: Postgres, Auth, Storage, mail
    catcher), not the cloud project.
- Why: the founder's call. There is no real data anywhere, so a short migration history is simpler to read. Plain
  Postgres alone cannot run the app, because sign-in, staff invites and file uploads use Supabase Auth and Storage. The
  local stack provides them with no cloud credentials; its keys only work on the developer's machine.
- Alternatives considered: keep incremental migrations (safer, but noisier with no benefit yet); cloud Supabase for
  auth with local Postgres for data (needs real keys on every dev machine); our own auth in Postgres (large build, rejected).
- Expected result: anyone can run the full app locally with `npx supabase start`; schema files stay one per table.
- How we'll know / review on: switch back to incremental migrations **before the first pilot lab's data is stored**.
  Risk: any database that already ran the old migration versions (for example the Supabase cloud database) silently
  lacks newer columns until it is recreated.
- Replaces: incremental migrations `1710000001004` and `1710000003006` (removed).
- Docs updated: `CLAUDE.md` (rule 10), `docs/architecture/data-model.md`, `docs/refactoring-backlog.md`, `PROGRESS.md`, `README.md`.
- Outcome: (fill in later)

### 2026-12-22 — Staff join by a one-time link the owner shares; reports record who signed
- Status: Active
- Area: product, engineering
- Decision:
  - Adding a staff member creates their account at once and gives the owner a one-time sign-in link to send
    (copy or WhatsApp). The member opens it and chooses a password. No email is sent.
  - Each report stores who signed it (`finalized_by`). Amending a report makes the amender its signer; the original
    signer stays in the amendment history. Reports and PDFs print only that person. Reports signed before this change
    show "Signer not recorded" instead of a guessed name. The technician signature block was removed, because nothing
    records who entered the results.
  - The lab app takes each user's role from the backend profile, never from Supabase metadata, and has no default role.
- Why:
  - Inviting staff had never worked (B-032), so labs could not add a pathologist, and with the new signing rule a lab
    whose owner is not a doctor could not sign reports at all.
  - Supabase's built-in email only delivers to the project's own team members ([Supabase SMTP docs](https://supabase.com/docs/guides/auth/auth-smtp)),
    so email invites would fail for real staff until a mail provider is set up. Our users (1–3 person labs in India)
    already coordinate on WhatsApp, so a link works now with no new infrastructure.
  - Printing the first doctor on staff as the signer (B-015) can name a doctor who did not sign a medical report: a
    legal and trust problem for the lab.
- Alternatives considered: email invites via Supabase (blocked without custom SMTP); keep guessing the signer
  (rejected: false attribution); backfill old reports with the owner as signer (rejected: invents a signature).
- Expected result: owners add staff in under a minute; every new report names its real signer.
- How we'll know / review on: first labs with more than one staff member; review by 2027-03-31. Revisit email
  invites once custom SMTP is set up, and the link lifetime (B-035).
- Replaces: the invite form that sent an email address to an endpoint that needed a user ID; the "first doctor on
  staff" signer on PDFs and previews.
- Docs updated: `docs/architecture/system-design.md` (§6), `docs/architecture/data-model.md`, `docs/architecture/erd.md`,
  `docs/refactoring-backlog.md` (B-015, B-032, A-010, A-013, B-034, B-035, A-014, D-001).
- Outcome: (fill in later)

### 2026-12-22 — Who may sign reports, and role-based access on every endpoint
- Status: Active
- Area: product, legal, engineering
- Decision: Only a **PATHOLOGIST or the OWNER who has a medical council registration number on their profile** may
  finalize or amend a report. Technicians and phlebotomists never sign. Every API endpoint has an explicit access rule:
  owner only for money, staff, expenses, commissions and the LabOS subscription; front desk (owner, technician) for
  registration, invoices, payments and dispatch; clinical staff (owner, pathologist, technician) for reports and result
  entry; phlebotomists for home collections only; deleting a report is owner only. The founder delegated the rules to
  Claude's research ("go with what you say").
- Why:
  - Indian law requires a registered medical practitioner to sign lab reports. The Supreme Court's order of 12 Dec 2017
    (SLA (C) 28529/2010) says only a registered medical practitioner with a postgraduate qualification in pathology may
    countersign, and technicians may not run a lab alone ([LiveLaw](https://www.livelaw.in/laboratory-report-can-counter-signed-registered-medical-practitioner-post-graduate-qualification-sc-read-order),
    [Medical Dialogues](https://medicaldialogues.in/only-mci-registered-pg-pathology-can-sign-laboratory-report-supreme-court),
    [Rajya Sabha answer, 2019](https://rsdebate.nic.in/bitstream/123456789/699813/2/PQ_249_09072019_S175_p38_p39.pdf)).
  - The Clinical Establishments (Central Government) Amendment Rules 2018 allow an MBBS doctor to sign basic composite
    labs' reports and require a relevant MD (pathology, biochemistry, microbiology, lab medicine) or MBBS + PhD for
    medium and advanced labs ([MoHFW notification](https://clinicalestablishments.mohfw.gov.in/sites/default/files/2022-06/6071.pdf),
    [Medical Dialogues](https://medicaldialogues.in/doctor-not-essential-to-run-basic-pathology-labs-health-ministry-directs-implementation),
    [Delhi public notice](https://health.delhi.gov.in/sites/default/files/Health/circulars-orders/pnotice.pdf)).
  - The exact qualification varies by lab level and state, and the 2020 status of these rules is unclear. So the software
    does **not** hard-code a qualification. It guarantees what holds everywhere: the signer is a doctor-type role with a
    registration number on record, technicians never sign, and the report records who signed (still missing: B-015).
  - Before this, any signed-in staff member could sign off reports, see revenue and delete reports (B-030). A lab using
    LabOS could produce reports signed by a technician: a legal risk for the lab and a trust risk for us.
- Alternatives considered:
  - Role check only (`@Roles(PATHOLOGIST, OWNER)`): rejected, because an owner who is not a doctor could still sign.
  - Hard-code "MD Pathology" from the qualification text: rejected. It is free text, varies by lab level and state, and
    would wrongly block MBBS signers in basic labs.
  - Leave it to each lab's settings: rejected for now; a safe default that the law supports is better than a toggle.
- Expected result: no report can be finalized by a technician or a profile without a registration number. Owners who
  are doctors add their number once (onboarding or Settings → Signatures). Labs will ask for a pathologist invite flow
  (B-032), which is currently broken.
- How we'll know / review on: support requests about "cannot finalize"; review by 2027-03-31 or after the first 5 labs.
  **A lawyer must confirm these rules before launch in India**, and they must be re-checked per country before any
  foreign launch (the first-market decision is still open).
- Replaces: `docs/product/prd.md` listed role-based access as P1 "nice to have"; now P0.
- Docs updated: `docs/product/prd.md`, `docs/architecture/system-design.md` (§6), `docs/architecture/data-model.md`,
  `docs/architecture/erd.md`, `docs/refactoring-backlog.md` (B-030, B-011, B-032, B-033, A-010 to A-012).
- Outcome: (fill in later)

### 2026-12-22 — Backend refactor modelled on residency-backend, limited to reports and platform-billing
- Status: Active
- Area: architecture, engineering
- Decision: refactor `labOS-service` per `docs/architecture/backend-refactoring-plan.md`. D1: inject concrete repository
  classes; drop single-implementation interfaces and Symbol tokens, module by module. D2: `@Transactional()` via
  `typeorm-transactional`, and side effects that matter (commission, notifications) enqueued with pg-boss inside the same
  transaction; realtime events stay in memory. D3: structured field validation errors, deferred to the frontend form
  redesign. D4: only `reports` and `platform-billing` now, then back to launching; other modules when next touched.
  Every module gets contract tests before it changes.
- Why: same skeleton as the reference already; the gaps are rules in handlers (0 of 28 entities have behaviour),
  6 of 10 modules untested, and events lost on crash. The reference is weaker on safety (non-null lookups, leaked
  500 messages, `process.env` everywhere, little auth), so those parts are not copied.
- Alternatives considered: full rewrite to the reference (rejected: same skeleton, high risk); RabbitMQ + outbox like the
  reference (rejected: too heavy for one server); refactor all 10 modules now (rejected: delays launch for no customer value).
- Expected result: clinical and money rules are in entities with tests; fewer regressions; B-015, B-016 and B-023 become small changes.
- How we'll know / review on: tests per feature in both modules; CI green on every push; review 2027-02-28.
- Replaces: nothing (extends the 2026-12-22 refactoring method v3).
- Docs updated: `docs/architecture/backend-refactoring-plan.md`, `PROGRESS.md`.
- Outcome:

### 2026-12-22 — No fake fallbacks: show an error rather than invented data
- Status: Active
- Area: engineering, product
- Decision: when data or a service is missing, the product shows an error or "missing", never invented data. Removed:
  AI template text shown as AI output (the AI features now say "unavailable", HTTP 503, when Gemini is not configured or
  fails; `GEMINI_MODEL` has no default); the job queue's silent "noop mode" (the app now fails to start); placeholder
  signer, qualification, NABL text and address on report PDFs; demo login/signup; placeholder lab address and phone;
  fake WhatsApp numbers and share links; hard-coded report/patient defaults. `APP_PUBLIC_URL` is now a required setting.
- Why: this is medical software. An invented signer, a wrong link or a claim like "NABL compliant" on a patient report
  is a clinical, legal and trust problem, and silent fallbacks hide outages until a customer finds them.
  Trust is the edge a small lab buys from a new vendor.
- Alternatives considered: keep fallbacks but label them "demo" (rejected: they leak into production; several already
  had); keep them behind `NODE_ENV` checks (rejected: fail-open, see B-001).
- Expected result: misconfiguration shows up at startup or as a clear error in dev, not in front of a patient.
  The AI buttons stop working until a current model and key are configured.
- How we'll know / review on: no "fake data" bug reports from the pilot lab; review 2027-03-31.
- Replaces: the AI-generated design of "graceful degradation" (template AI text, noop queue, demo auth).
- Docs updated: `docs/refactoring-backlog.md`, `docs/product/FEATURE_INVENTORY.md`, `docs/architecture/billing-and-payments.md`,
  `docs/architecture/system-design.md`, `labOS-service/.env.example`.
- Outcome:

### 2026-12-22 — Signup creates only the user account; the lab is created in onboarding
- Status: Active
- Area: architecture, product
- Decision: `signupWithEmail` creates only the Supabase user. The lab (tenant) is created once, in onboarding step 1, from
  what the owner actually enters. Onboarding stops on a failed save instead of moving on.
- Why: signup created the lab with a placeholder address and phone (`+91 98765 43210`), which then printed on reports,
  and it ignored failures. Onboarding then had to "update instead" on conflicts, including retrying validation errors.
- Alternatives considered: collect address and phone at signup (rejected for now: longer signup form; revisit in the UI/UX redesign).
- Expected result: no lab exists with placeholder contact details; signup → onboarding works the same for the user.
- How we'll know / review on: manual end-to-end test of signup → onboarding before the next pilot deploy (not yet done).
- Replaces: the "two-step signup flow" (Supabase signUp, then `POST /labs` with placeholders) described in `auth.service.ts`.
- Docs updated: `docs/refactoring-backlog.md` (A-002, A-003).
- Outcome:

### 2026-12-22 — Refactoring method v3: risk-first and journey-based, with tests before refactoring
- Status: Active
- Area: engineering
- Decision: replace the founder's audit protocol v2 (a 900-line file-by-file checklist) with a short method skill
  (`.claude/skills/code-audit/SKILL.md`) plus a dated findings backlog (`docs/refactoring-backlog.md`). Order of work:
  safety net (CI and tests) → security & money → clinical core → performance → consistency → simplify/localize → frontends.
- Why: v2 mixed the permanent method with findings that went stale. Its top "critical" item (demo-data fallbacks) had
  already been fixed, and its type-error and lint counts were out of date. It reviewed file by file, which misses bugs that
  span files. It had no "tests first" step, and it missed the payment-bypass hole (B-001/B-002), no CI, and untested
  clinical logic. Some of its fixes were wrong for this code (router navigation in a non-React module, `next/image` for print views).
- Alternatives considered: patch v2 in place (rejected: the structure was the problem); a full rewrite of the app (rejected: no
  evidence it's needed, and too slow before any customers).
- Expected result: the riskiest defects get fixed first, and refactors don't introduce new bugs, because of tests and CI.
- How we'll know / review on: 2027-02-28. Count of Critical/High backlog items still open, tests on the clinical core,
  CI passing, and bugs reported by pilot labs.
- Replaces: `docs/conventions/master-code-audit-and-refactoring-protocol.md` (v2, still in git history).
- Docs updated: `.claude/skills/code-audit/SKILL.md`, `docs/refactoring-backlog.md`, `PROGRESS.md`.
- Outcome: —

### 2026-12-22 — Replace Antigravity agent rules with CLAUDE.md + PROGRESS.md
- Status: Active
- Area: engineering
- Decision: remove the AI-generated Antigravity rule set (`.agents/rules/`, `AGENTS.md`, `docs/conventions/`,
  ~300 KB of `CONTEXT.md` logs). Replace it with a short `CLAUDE.md` holding the founder's standing rules, a short
  `PROGRESS.md` for handoff between sessions and computers, and this decision log.
- Why: the old rules were long, mostly AI-written, and not chosen by the founder. The `CONTEXT.md` files were too
  large to be read as context, and overstated status ("100% complete" while type errors existed).
- Alternatives considered: keep and trim the old rules (rejected: the founder wants to set rules from scratch); keep
  rules in a skill file (rejected: skills load only when a task matches, so always-on rules could be skipped).
- Expected result: every session starts with the right rules and an accurate picture of current status.
- How we'll know / review on: 2027-01-31. Are sessions repeating old mistakes, or asking the founder to re-explain things?
- Replaces: `.agents/rules/*`, root/app/service `AGENTS.md` and `CONTEXT.md`, `docs/conventions/*`.
- Docs updated: `CLAUDE.md`, `PROGRESS.md`, `README.md`, `labOS-service/README.md`.
- Outcome: —

### 2026-09-03 — Target small standalone Indian labs; no US/UK/EU first (from PRD v1)
- Status: Active, **under review** (the founder is considering foreign-first, 2026-12-22; see PROGRESS.md)
- Area: market
- Decision: the primary customer is an independent lab in India with 1–3 staff and 10–50 samples/day. Developed
  markets are a non-goal. If going abroad, target markets that look like India (SE Asia, Africa, Middle East).
- Why: as recorded in PRD v1. These labs are under-served and priced out, there is a live pilot lab, and developed
  markets carry HIPAA/CLIA-style burdens and strong incumbents.
- Alternatives considered: mid-size chains (rejected in PRD §3.6); enterprise chains (rejected in PRD §3.1).
- Expected result: not recorded at the time.
- How we'll know / review on: not recorded at the time. To be set when the market decision is made.
- Replaces: —
- Docs updated: `docs/product/prd.md` §3, §4.
- Outcome: —
