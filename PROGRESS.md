# LabOS — Progress & Handoff

Read this at the start of every session, on any computer. Update it at the end of every task.
Keep it short and current: rewrite sections, and keep only the last ~10 session log entries.

_Last updated: 2026-12-24 (session 27)_

## Where we are

- **Stage:** product mostly built (~70k lines across 4 apps), with **zero paying customers**. Next goal: launch and sell.
- **Current work:** building the approved redesign in `labOS-app`, screen by screen (Next steps, "Redesign"). Findings: `docs/refactoring-backlog.md`.
- **Rules:** `CLAUDE.md`, which the founder keeps extending.

## Verified

- **On the current code (2026-12-23):** `labOS-service`: 316 unit tests, `tsc`, lint, build (2026-12-24). `labOS-app`: 169 tests, `tsc`,
  lint (1 known warning), production build (2026-12-24). `labOS-admin`, `labOS-web`: `tsc`, lint, production build. Migrations and seed run on an empty local database.
- **In a browser with made-up data (2026-12-24), Chrome only:** sign-up, setup, sign-in; New sample (advance, full discount, empty fields, lost connection); stickers; results with critical values; signing; the patient's page; take payment; receipt; home visit from booking to check-in; adding a doctor, an expense and a test; saving the report design. 19 pages at 390, 720 and 1360 px: nothing overlaps or leaves the screen.
- **Paging, payments, stickers, requests (2026-12-24, Chrome, made-up data):** page 2 of Today, bills and patients; an advance and a part payment both on the bill; four payments at once, one accepted; two stickers for glucose; a report opens with one request and a result saves with one; first load asks for four things, nothing twice; sign-out and sign-in.
- **The four screens of session 27 (2026-12-24, Chrome, made-up data, 1513 and 390 px):** Home visits (book, record), Patients (list, record, edit), Today, Enter results (typing, saving, "Doctor told", signing, open next), Report (payment, A4 page). Nothing scrolls sideways. A blood count prints on one A4 page (checked as a PDF from the patient's link).
- **Before session 17's changes:** backend build, the end-to-end script 61/61, and sign-in, result entry, signing, the PDF and the patient page in a browser.

## Local development

Local Supabase stack (`npx supabase@2 start`), config in `supabase/config.toml`; setup steps in `README.md`. The
`.env` files point their Supabase values at it; the earlier cloud values are kept there as commented lines.
**`labOS-app/.env` still sends API calls to a temporary Cloudflare tunnel** (`NEXT_PUBLIC_API_URL`). For local work set it to
`http://localhost:8080/api/v1`, or pass it on the command line as session 11 did.
All other addresses in the `.env` files are local, including the backend's (checked 2026-12-23). `scripts/run-backend-local.sh` starts the
backend on the local stack only.

**Supabase MCP** (`.mcp.json`): read-only, this project only. Development uses the local database only. The old cloud project has test
data; it is rebuilt at launch, and Claude advised pausing it until then (founder to do).

## Not yet verified

- **Session 27's screens:** cancelling a visit, sending someone else, error and loading states on screen, Letterhead paper with the new result rows, a test with choice buttons (no built-in test has choices).
- **The new design:** a real phone, Firefox, Safari, printing on paper, sending an invite and accepting it, saving a send-out and its result, changing plan, cancelling a booking, paying commission, the password reset, two people at once, the admin page "Faults" on screen. The pop-ups for these were opened and checked for layout only.
- **Sessions 17 to 21 in a browser:** ranges by age in the test editor, on entry, print, PDF and patient page, date of birth at registration, sign-up, sign-in, the split worklist, test picker and team list, live events, the critical result alert, critical limits in the test editor, the split result entry form (Enter, Ctrl+S, Ctrl+Enter), the worklist's status and buttons, the new PDF flags.
- **Everything else changed in session 14**, which is nearly every screen of the three web apps, and the new backend behaviour in the admin
  actions (B-059 to B-061), which has no tests yet.
- Any claim in `docs/product/FEATURE_INVENTORY.md` (written by an AI, which overstates status).

## Known problems (beyond the backlog)

- **Report signing rules need a lawyer's check before launch** (founder deferred it on 2026-12-22; see the decision log).
- India is hard-coded throughout: ₹, GST/SAC codes, UPI/UTR, Razorpay, +91 WhatsApp links, NMC wording, Hindi.
- Risky claims on the marketing site ("DPDP Act Compliant", "NABL ISO 15189 Aligned", "Tamper-Proof"): W-001.
- Two brand names are in use: LabOS and Pathiq.
- **Docs out of sync with code.** The PRD prices Starter at ₹499–799, Growth at ₹1,500–2,500 and Scale as custom, but the code
  and site show ₹499 / ₹999 / ₹1,999. The PRD has barcode labels as P2, but they are built. (Role-based access was moved to P0 on 2026-12-22.)
  The AI features aren't in the PRD. Fix after the market and pricing decisions, and log them in `docs/decision-log.md`.

## Decisions

- **Already decided (keep unless there's a real reason):** modular monolith (no microservices); NestJS + TypeORM +
  Supabase; integer enums in the DB; Postgres only (founder, 2026-12-23); no doctor commission in any country (2026-12-24, still in the code: B-083).
- **Open: first market.** The founder is leaning foreign-first. Claude's advice: not US/UK/EU first. Launch in India with
  the pilot lab and validate one similar market (Nigeria, Kenya, Nepal or Bangladesh) with ~20 interviews. Waiting on the founder.
- **Open: product name** (LabOS vs Pathiq).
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
- **Done in code (uncommitted):** theme and font, buttons, fields, panels, loading shapes, cut-text tip, menu (top bar, bottom bar, More, account), Today with due times (replaces dashboard and
  `/accessions`), sent messages at `/messages`, error and not-found pages, clear error messages, no automatic resend of saves, results that save themselves (B-078), own error monitoring (B-087).
- **Also done:** the app bar and page titles on every page, New sample, Enter results, sign-in, sign-up, setup, the patient's page on a phone.
- **Built like the drawings, computer and phone (session 27):** Home visits, Patients, Today, Enter results, Report, and "Doctor told". Left out on purpose: "Repeated, same result" (B-073, needs a pathologist).
- **New look but not the full drawing yet, in this order:** Doctors (B-081; remove commission, B-083), Billing (rest of B-082, B-086), Tests (B-084), Settings, the printed bill, the patient's own report, New sample in steps on a phone.
- `labOS-admin` and `labOS-web` keep the old look; `scripts/check-shared-files.py` compares only `hooks` and `lib` until they follow.
- **Done (uncommitted):** lists in pages (B-006, B-007, B-077), each payment kept (B-080), a sticker for each tube (B-092), fewer requests. `labOS-app` (`feature/ui-redesign`) and `labOS-service` (`develop`) changed together: **release both at the same time**. A database made before this needs the edited migrations (rule 10); the founder's local one is already converted.
- Before real use: a pathologist approves ranges and patient sentences, a Hindi speaker the Hindi, a lawyer the commission and signing decisions; the fault webhook set (B-087).

Twelve outside skills installed, in this project only; when to use each is in `docs/claude-code-tools.md`. The founder thinks the brother, who signs alone today, has no
medical registration (not confirmed); the signing rule stays. Name and logo come after the redesign.
**Demo to click through:** `scripts/start-local-demo.sh`, then http://localhost:3001 (18 made-up patients in every state; the sign-in is at the top of `scripts/create-local-demo-login.py`). First time only: `seed:run:pilot-demo`.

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
8. Backend Phase 1: one trial-provisioning path (B-023), admin audit log (B-011, D-002), AI/PHI decision (B-008, B-025).
9. Founder decisions: marketing-site claims (W-001); first market; product name.

## Session log

- **2026-12-24 (27):** Founder asked whether the app matches the drawings; it did not on several pages. Built Home visits, Patients, Today, Enter results and Report as drawn, with the result line on screen and on paper, and a record of who told the doctor about a critical result. **Local databases need the edited migrations** (visit steps, `reports.critical_*`); the founder's is converted.
- **2026-12-24 (26):** Lists sent in pages, payments as rows, a sticker for each tube, no repeated requests. Found and fixed: the first payment was deleted when the rest was paid; tab counts changed with the open tab; the profile was asked for twice and the plan list on every load. Not tried: label printer, commission payout, saving a send-out, two people at once in the browser.
- **2026-12-24 (25):** Founder's review: app bar fixed in place, sign-in, sign-up and setup redrawn, payment made visible in New sample. First browser test of the redesign; fixed what it found (patient's report squashed on a phone, amount due ignoring an advance, "not saved" shown when nobody can know, a full discount left as unpaid). Added B-092, B-093.
- **2026-12-24 (24):** Founder approved the whole redesign and added rules 14 (lean code) and 15 (errors). Built the theme, shared parts, menu, Today and the error pages. A lost connection during a save now says that it may have been saved.
- **2026-12-24 (23):** Founder chose result line B. Redrew Enter results and Report with it, designed every remaining screen in one style, and left out doctor commission after research. Second pass over all of them, with loading screens. No app code changed.
- **2026-12-23 (22):** Closed the leaked Supabase keys (D-001). Reviewed Claude Code tools: added the shadcn skill and `typescript-lsp`, rejected
  six others (`docs/claude-code-tools.md`). New standing rule 12 (writing style). Founder to do: turn off unused plugins in `/plugin`.
- **2026-12-23 (21):** Age step 1 (B-071). Finished the frontend refactoring plan: lab app leftovers, marketing site, pattern rules, copy check.
  Ranges by age, steps 2 and 3: chosen by the backend for each report, edited in the test editor.
  Step 4: children's part of the pathologist's sheet, from two hospitals' documents.
- **2026-12-23 (20):** Critical limits can be set in the test editor; review sheet for the pathologist from three published lists. Found B-070.
- **2026-12-23 (19):** Critical results alert the lab's clinical staff when saved or corrected (B-062). Found B-069.
