# LabOS — Progress & Handoff

Read this at the start of every session, on any computer. Update it at the end of every task.
Keep it short and current: rewrite sections, and keep only the last ~10 session log entries.

_Last updated: 2026-12-31 (session 35)_

## Where we are

- **Stage:** product mostly built (~70k lines across 4 apps), with **zero paying customers**. Next goal: launch and sell.
- **Current work:** the redesigns of `labOS-app`, `labOS-admin` and `labOS-web` are built, and all apps are called Pathiq. Findings: `docs/refactoring-backlog.md`.
- **Website, waiting for the founder (2026-12-31, evening):** they do not like the pricing page and section. A working sketch of a new page is in `docs/marketing/proposal/pricing.html` (run `python3 -m http.server 4173` in that folder): the 3D tube fills with the samples a day, one price beside it, three rows, app pictures. **Do not change the website's pricing before they approve it.** Ideas not yet agreed: the visitor's lab name on the sample report, a closer look at Today, pictures in "What it does today".
- **Starter now takes 1,250 samples a month** (founder, 2026-12-31): changed in the plan seed, the website and the docs. The local database was not running, so its Starter row still says 500 until it is rebuilt.
- **START HERE NEXT:** the four product repairs the founder agreed to on 2026-12-31, in this order:
  1. **Our own tax invoice:** made-up company details in `subscription-invoice-pdf-generator.service.ts` (B-057). A lab is charged exactly the listed price, but the plan-change preview adds 18% GST: decide which is right (B-058). The website says nothing about tax until then.
  2. **Correcting a signed report:** the backend can (`amend-report`), the app has no screen for it, though it says it can.
  3. **Plan limits** are not enforced (B-056).
  4. **Labs outside India:** phone, currency, tax, time zone. Nepal, Nigeria, Sri Lanka first, then the Philippines.
- **Found while building the website, to repair too:** the PDF that patients download (`report-pdf-generator.service.ts`) still has the old look; the lab's own print has the new one. (Its "Digitally Verified & Authorized" now says "Signed".) The public address `reports/share/:token/ai-summary` has no screen, but anyone with a link can make it send results to Google: remove it.
- **Before the website goes live (founder):** the real WhatsApp number and support email in `labOS-web/.env` (it holds the dummy 919876543210, perhaps a stranger's number); `NEXT_PUBLIC_API_URL` there and the website's address in the backend's `CORS_ORIGIN`; a lawyer for the legal pages; Pexels' full terms.
- **Rules:** `CLAUDE.md`, which the founder keeps extending.

## Verified

- **Website against the product, 2026-12-31:** every claim checked, most of them live with a throwaway lab (removed again): `docs/marketing/website-claims.md`. Chrome at 1440, 844×390 and 360 px, all pages: contrast, headings, links, sideways scrolling; keyboard, menu, Back, turning the phone. Firefox 156: the story at 1440 and 390 px, menu, three pages, no errors. `labOS-service` 352 tests, types, lint; website types, lint, build.
- **Website, Chrome, 2026-12-31:** types, lint, build. Every page at 1440 and 360 px without sideways scrolling or script errors; the story at 1440, 820 and 390 px, moving and still. 60 frames a second at 1440 px on the founder's computer. Before the first scroll a phone loads about 1.5 MB and a computer 2.2 MB (with the sharper film of session 35); main picture after 0.5 s with a slowed connection and processor. Contact form: empty, lost connection (text stays), sent, then seen in the admin panel's Inbox and marked as answered.
- **After the new name and the enquiries (2026-12-31):** `labOS-app` 202 tests, `labOS-service` 352, types and lint of all four, builds; 60 shared files equal. All migrations and seeds ran on an empty local database.
- **On the current code (2026-12-30):** `labOS-app` 202 tests, `labOS-service` 352, types and lint of app, service and admin (1 known warning in the app), builds of all; the end-to-end script 65/65 against the local backend.
- **Admin panel in Chrome, made-up data (2026-12-30):** every page at 390 and 1360 px without sideways scrolling; add a lab and its sign-in link, free days, pause and resume, a transfer refused, sent again and approved, delete practice records, open as the owner, edit a plan, a fault marked as fixed, lost connection, sign-out, and a lab owner refused. The Overview at 390, 820 and 1360 px, its filters and order, and its sums against the database.
- **In Chrome at 390 and 1360 px, made-up data (2026-12-30):** New sample in steps (empty fields, Back, double tap, advance, next patient); the bill (three paper sizes as PDF, payment); the patient's page (critical, normal, wrong link, Hindi, PDF). The main pages do not scroll sideways.
- **Earlier code (2026-12-23):** `labOS-service`: 316 unit tests, `tsc`, lint, build (2026-12-24). `labOS-app`: 169 tests, `tsc`,
  lint (1 known warning), production build (2026-12-24). `labOS-admin`, `labOS-web`: `tsc`, lint, production build. Migrations and seed run on an empty local database.
- **In a browser with made-up data (2026-12-24), Chrome only:** sign-up, setup, sign-in; New sample (advance, full discount, empty fields, lost connection); stickers; results with critical values; signing; the patient's page; take payment; receipt; home visit from booking to check-in; adding a doctor, an expense and a test; saving the report design. 19 pages at 390, 720 and 1360 px: nothing overlaps or leaves the screen.
- **Paging, payments, stickers, requests (2026-12-24, Chrome, made-up data):** page 2 of Today, bills and patients; an advance and a part payment both on the bill; four payments at once, one accepted; two stickers for glucose; a report opens with one request and a result saves with one; first load asks for four things, nothing twice; sign-out and sign-in.
- **The four screens of session 27 (2026-12-24, Chrome, made-up data, 1513 and 390 px):** Home visits (book, record), Patients (list, record, edit), Today, Enter results (typing, saving, "Doctor told", signing, open next), Report (payment, A4 page). Nothing scrolls sideways. A blood count prints on one A4 page (checked as a PDF from the patient's link).
- **Before session 17's changes:** backend build, the end-to-end script 61/61, and sign-in, result entry, signing, the PDF and the patient page in a browser.

## Local development

**2026-12-31:** the local demo database was gone (no volumes in either Docker engine; cause unknown, made-up data only). It was rebuilt from the migrations. Port 54322 was taken by a
browser connection, so that stack runs with its database on 54332 from a temporary config. To go back to normal: `npx supabase@2 stop`, then `npx supabase@2 start` when the port is free.
`ADMIN` in `scripts/create-local-demo-login.py` has an empty password since the last commit, so nobody can sign in to the demo admin panel: set one.

Local Supabase stack (`npx supabase@2 start`), config in `supabase/config.toml`; setup steps in `README.md`. The
`.env` files point their Supabase values at it; the earlier cloud values are kept there as commented lines.
**`labOS-app/.env` still sends API calls to a temporary Cloudflare tunnel** (`NEXT_PUBLIC_API_URL`). For local work set it to
`http://localhost:8080/api/v1`, or pass it on the command line as session 11 did.
All other addresses in the `.env` files are local, including the backend's (checked 2026-12-23). `scripts/run-backend-local.sh` starts the
backend on the local stack only.

**Supabase MCP** (`.mcp.json`): read-only, this project only. Development uses the local database only. The old cloud project has test
data; it is rebuilt at launch, and Claude advised pausing it until then (founder to do).

## Not yet verified

- **Website:** a real phone, Safari, a screen reader, the QR code scanned from paper, a loaded server, too many messages at once. The enquiry code has no unit test of its own (it only stores and lists).
- **Admin panel:** yearly plans in the monthly income (no lab has one), the password reset email, "Already paid" when adding a lab, a payment recorded without a report from the lab (screen only), early renewal on screen, more than 25 payments, a real phone, Firefox and Safari. Which labs to phone and the monthly income have no unit test (B-102).
- **2026-12-30:** the bill on a real printer and roll, a real phone, WhatsApp from the bill, lost connection on the new screens, saving in Doctors, Tests, Settings, giving money back, the cash count; the marketing pages were built but not looked at.
- **Session 27's screens:** cancelling a visit, sending someone else, error and loading states on screen, Letterhead paper with the new result rows, a test with choice buttons (no built-in test has choices).
- **The new design:** a real phone, Firefox, Safari, printing on paper, sending an invite and accepting it, saving a send-out and its result, changing plan, cancelling a booking, paying commission, the password reset, two people at once, the admin page "Faults" on screen. The pop-ups for these were opened and checked for layout only.
- **Sessions 17 to 21 in a browser:** ranges by age in the test editor, on entry, print, PDF and patient page, date of birth at registration, sign-up, sign-in, the split worklist, test picker and team list, live events, the critical result alert, critical limits in the test editor, the split result entry form (Enter, Ctrl+S, Ctrl+Enter), the worklist's status and buttons, the new PDF flags.
- **Everything else changed in session 14**, which is nearly every screen of the three web apps, and the new backend behaviour in the admin
  actions (B-059 to B-061), which has no tests yet.
- Any claim in `docs/product/FEATURE_INVENTORY.md` (written by an AI, which overstates status).

## Known problems (beyond the backlog)

- **Report signing rules need a lawyer's check before launch** (founder deferred it on 2026-12-22; see the decision log).
- India is hard-coded throughout: ₹, GST/SAC codes, UPI/UTR, Razorpay, +91 WhatsApp links, NMC wording, Hindi.
- **Docs out of sync with code.** The PRD prices Starter at ₹499–799, Growth at ₹1,500–2,500 and Scale as custom, but the code
  and site show ₹499 / ₹999 / ₹1,999. The PRD has barcode labels as P2, but they are built. (Role-based access was moved to P0 on 2026-12-22.)
  The AI features aren't in the PRD. Fix after the market and pricing decisions, and log them in `docs/decision-log.md`.

## Decisions

- **Already decided (keep unless there's a real reason):** modular monolith (no microservices); NestJS + TypeORM +
  Supabase; integer enums in the DB; Postgres only (founder, 2026-12-23); no doctor commission in any country (2026-12-24, still in the code: B-083).
- **Website (founder, 2026-12-30):** the hybrid; light, not dark green; opens with real film of a blood draw that plays with the scroll. Built 2026-12-31.
- **Name (founder, 2026-12-30):** Pathiq for now, in all apps since 2026-12-31; final name and logo later. Folders and repositories keep the name labOS.
- **Foreign countries:** the founder wants as many as possible. Agreed on 2026-12-31: Nepal, Nigeria, Sri Lanka, then the Philippines. Kenya is out (its law keeps health data in the country). See `docs/marketing/country-research.md`.
- **Open: keep the AI features?** (B-008: patient data sent to a consumer API.) They now return "unavailable" until
  `GEMINI_API_KEY` and `GEMINI_MODEL` are set.

## Next steps

**Order chosen by the founder (2026-12-23):** (1) discussion and research about the startup, in a new chat: first market, customers, competitors,
pricing, name, which features matter; (2) the new UI, based on those answers; (3) the complete test (0a). All five repos are
committed except this file (2026-12-23). Nothing since session 17 has been opened in a browser.

**Founder's answers (2026-12-23):** the founder's brother owns a lab in India; it gets LabOS free and can introduce others. Aim: low price, foreign labs
contacted by email, lowest running cost, name and logo before launch. The founder now wants the frontend redesign before feature decisions.
**Found in research, to decide:** "LabOS" is already used by other lab software companies, including one selling lab information systems; Indian rivals publish
prices from about ₹4,999 a year, so ₹499 a month is not the cheapest; most labs run by diploma holders need an outside doctor to sign.

**Redesign: approved by the founder on 2026-12-24, now being built in `labOS-app`.** Rules, colours and sizes: `docs/product/design-direction.md`. Phone:
`docs/product/phone-and-desktop.md`. Drawings: https://claude.ai/artifact/Q4iV2hPkUsvrMTs3FrmUPw (page "New design"; made-up data).
- **Done in code:** theme and font, buttons, fields, panels, loading shapes, cut-text tip, menu (top bar, bottom bar, More, account), Today with due times (replaces dashboard and
  `/accessions`), sent messages at `/messages`, error and not-found pages, clear error messages, no automatic resend of saves, results that save themselves (B-078), own error monitoring (B-087).
- **Also done:** the app bar and page titles on every page, New sample, Enter results, sign-in, sign-up, setup, the patient's page on a phone.
- **Built like the drawings, computer and phone (session 27):** Home visits, Patients, Today, Enter results, Report, and "Doctor told". Left out on purpose: "Repeated, same result" (B-073, needs a pathologist).
- **Also rebuilt in code (found 2026-12-30; written on 2026-12-24 after session 27's notes):** Doctors (commission gone from the app and the backend), Billing (cash count, money back, 7 days), Tests with sent-out tests, Settings in seven parts. Each opens on a computer with demo data; their forms, saving and phone layout are **not tested**, nor compared point by point with the drawings. B-081 to B-084 and B-086 in the backlog still say open: check each, then update.
- **Finished 2026-12-30:** the printed bill (A4, A5, small roll), New sample in three steps on a phone, the patient's own page without AI text (B-085), commission text removed from `labOS-web`. Every drawn screen of the lab app now exists in code.
- **`labOS-admin` redesigned 2026-12-30:** the lab app's look, an Overview page (income, to do, table of all labs), how much each lab uses LabOS, history of what we did, refusing a transfer. New table `admin_actions`: run the migrations. **Release service and admin together.** Next: `labOS-web`'s look, or the complete test (founder chooses).
- The founder's local database keeps the unused commission table and columns (harmless).
- **Done:** lists in pages (B-006, B-007, B-077), each payment kept (B-080), a sticker for each tube (B-092), fewer requests. `labOS-app` (`feature/ui-redesign`) and `labOS-service` (`develop`) changed together: **release both at the same time**. A database made before this needs the edited migrations (rule 10); the founder's local one is already converted.
- Before real use: a pathologist approves ranges and patient sentences, a Hindi speaker the Hindi, a lawyer the commission and signing decisions; the fault webhook set (B-087).

Twelve outside skills installed, in this project only; when to use each is in `docs/claude-code-tools.md`. The founder thinks the brother, who signs alone today, has no
medical registration (not confirmed); the signing rule stays. Name and logo come after the redesign.
**Demo to click through:** `scripts/start-local-demo.sh`, then http://localhost:3001 (lab app, 18 made-up patients in every state) and http://localhost:3002 (admin panel; the sign-ins are at the top of `scripts/create-local-demo-login.py`). First time only: `seed:run:pilot-demo`.

0. **Small steps, each with types, lint and unit tests only** (founder, 2026-12-23: browser and end-to-end testing come once, at the end):
   1. Done: reading typed results (B-064).
   2. Done: range checker with one checker per range type (Strategy); the PDF of a panel without results (B-065).
   3. Done: one table of what each report status allows, the result entry form split, critical results in the PDF (B-066, B-067).
   4. Done: live events in one typed table (Registry). Result inputs stay a simple choice: only two kinds exist.
   4a. Done: critical-result alert to clinical staff (B-062). 4b. Done: critical limits in the test editor (B-069).
   5. Done: age step 1 (B-071; local database recreated), review of the remaining lab app modules, the admin panel and the marketing site,
      pattern rules in the frontend skill, `scripts/check-shared-files.py`. **The frontend refactoring plan is finished** (this last review read the largest files, not every file).
   6. **In progress: ranges by age** (B-070). Done: step 1 (age), step 2 (the backend chooses the range; built-in ranges from 18 years),
      step 3 (editing them in the test editor, with a warning for ages without a range), step 4 (children's
      part of the review sheet). **Waiting for a pathologist;** the approved numbers then go into the built-in tests.
0a. **Complete test of the whole product** (founder's plan: one test at the end). Unit tests and builds of all four repos; tests for B-059 to
   B-061; the end-to-end script; then every flow in a browser: signup, setup, invite link, register, results, sign, print,
   patient link, bills, collections, send-outs, doctors, plans, admin panel, marketing site.
   Before it: restart local Supabase (new redirect URLs) and set `NEXT_PUBLIC_API_URL` in `labOS-app/.env` to the local backend.
0b. **Founder: a pathologist must fill in both parts of `docs/product/critical-limits-for-review.md`** (adults, children) before a real lab relies on critical alerts (B-069).
   **Before any lab is charged:** real company name, address, GSTIN, PAN and bank details (B-057); whether prices include GST
   (B-058); the real WhatsApp number in `labOS-web/.env` (W-005); legal pages (W-006). Then enforce plan limits (B-056).
0c. **Cloud project:** pause it, or run `scripts/lock-down-public-tables.sql` there (B-054). At launch, rebuild its database from
   the migrations; confirm once more before deleting its test data.
1. **Leaked keys** (D-001): closed 2026-12-23. The legacy API keys are disabled and the old HS256 signing key is revoked in the cloud project.
   **Still open:** check the cloud logs and user list for misuse; new Stitch and 21st.dev keys. The backend's cloud login was not retested.
2. Founder: review and commit the uncommitted changes in all 4 apps and the root repo. Before the next deploy, set
   `NODE_ENV=production`, the real `RAZORPAY_*` secrets, `APP_PUBLIC_URL` (the lab app's URL) and `SUPER_ADMIN_EMAILS`
   on the server (local `.env` has both). In Supabase, add `<app URL>/auth/callback` to the allowed redirect URLs.
4. Tests for the rest of the clinical core and lab isolation (B-004), then the signer's copy on signed reports (B-053).
5. **Founder, before launch (deferred): have a lawyer confirm the report-signing rule.**
6. Backend refactor step 1 (`reports`), per `docs/architecture/backend-refactoring-plan.md`.
7. Small follow-up: invite link lifetime (B-035).
8. Backend Phase 1: the rest of B-023, AI/PHI decision (B-008, B-025).
9. Founder decisions: marketing-site claims (W-001); first market; product name.

## Session log

- **2026-12-31 (35):** The founder found the film blurred and the prices dull. The film is now cut from the 4K versions of the same clips: larger frames, more of them (161), no mixed picture when the scroll rests; 60 frames a second at 1920 px. New prices on the home page and `/pricing`: a slider shaped like a tube ("30 samples a day") shows the plan that fits and the price of one sample, month or year, a card with a button for each plan; the comparison table is gone. Checked in Chrome (mouse, keyboard, three sizes) and Firefox. Nothing committed.
- **2026-12-31 (34):** Tested the website and compared each claim with the code. Fixed: overlaps on small phones and on phones held sideways; turning the phone jumped to another section; the result card said "0.0 above normal"; after sending the form on a phone the answer was out of sight; the menu now shows the open page; larger text on very large screens. Wording corrected: ready-made tests, critical results, scanner, registration number, "not yet" list; "We answer you first" removed. The patient's PDF no longer says "Digitally Verified & Authorized". Nothing committed.
- **2026-12-31 (33):** Built the whole website in `labOS-web`: the film story, How it works, Sample report with a PDF, Pricing, Contact, legal pages, error pages. New: enquiries from the contact form (backend module `website`, table `website_inquiries`, Inbox in the admin panel). Apps renamed to Pathiq. Pictures come from the real app with made-up names (`scripts/take-website-pictures.mjs`). Found and fixed: the story switched itself off on devices without Arial, which is every Android phone; the demo filler no longer matched the sign-in script. Nothing committed.
- **2026-12-31 (32):** Founder answered the open questions (countries, repairs, name: yes; filming in the brother's lab: later) and committed all five repos. Three Pexels clips are now a film in the website sketch that follows the scroll; the tube the nurse lifts out becomes the 3D tube. Nothing built in `labOS-web` yet.
- **2026-12-30 (31):** Marketing site: audit, proposal, three sketches, country research (Kenya is out), name Pathiq for now. The founder chose the hybrid; second sketch made (light, new tube). They want real film, so four Pexels clips were downloaded and looked at. Nothing built in `labOS-web`.
- **2026-12-30 (30):** Today has a row for the owner only: received today, to collect, patients, home visits left, sent-out tests waiting; each opens its page. Checked in Chrome: numbers equal to Billing, Home visits and Tests, hidden from a pathologist, refused by the backend for a technician. In both apps the top bar reaches the edge of the window and the scroll bar starts below it (Chrome; Firefox cannot move the bar; Safari and Edge not tried). In Today's list the doctor now comes first, without degrees, then the tube in short ("grey top"); the open sample keeps the full words.
- **2026-12-30 (29):** Redesigned the admin panel like the lab app and cleaned its backend. Found and fixed: a filled-in number could not be emptied, in both apps (B-099); looking at the list of labs started trials; a transfer that never arrived could not be refused. Then B-100: starting a plan is saved whole or not at all, checked on the local database with a forced failure and three approvals at once. **Local databases need the edited payments migration** (unique bank reference); the founder's is converted.
- **2026-12-30 (28):** Founder committed and pushed all five repos. Ran the demo; Doctors, Billing, Tests and Settings turned out to be rebuilt already, so these notes were corrected. Then finished the lab app's redesign (bill, steps, patient's page) and removed commission from the marketing site. Found and fixed: normal urine results flagged as abnormal; a paid bill still shown as unpaid after registering. Both demo and end-to-end scripts repaired.
- **2026-12-24 (27):** Founder asked whether the app matches the drawings; it did not on several pages. Built Home visits, Patients, Today, Enter results and Report as drawn, with the result line on screen and on paper, and a record of who told the doctor about a critical result. **Local databases need the edited migrations** (visit steps, `reports.critical_*`); the founder's is converted.
- **2026-12-24 (26):** Lists sent in pages, payments as rows, a sticker for each tube, no repeated requests. Found and fixed: the first payment was deleted when the rest was paid; tab counts changed with the open tab; the profile was asked for twice and the plan list on every load. Not tried: label printer, commission payout, saving a send-out, two people at once in the browser.
- **2026-12-24 (25):** Founder's review: app bar fixed in place, sign-in, sign-up and setup redrawn, payment made visible in New sample. First browser test of the redesign; fixed what it found (patient's report squashed on a phone, amount due ignoring an advance, "not saved" shown when nobody can know, a full discount left as unpaid). Added B-092, B-093.
- **2026-12-24 (24):** Founder approved the whole redesign and added rules 14 (lean code) and 15 (errors). Built the theme, shared parts, menu, Today and the error pages. A lost connection during a save now says that it may have been saved.
- **2026-12-24 (23):** Founder chose result line B. Redrew Enter results and Report with it, designed every remaining screen in one style, and left out doctor commission after research. Second pass over all of them, with loading screens. No app code changed.
