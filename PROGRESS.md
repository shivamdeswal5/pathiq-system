# LabOS — Progress & Handoff

Read this at the start of every session, on any computer. Update it at the end of every task.
Keep it short and current: rewrite sections, and keep only the last ~10 session log entries.

_Last updated: 2026-12-23 (session 21)_

## Where we are

- **Stage:** product mostly built (~70k lines across 4 apps), with **zero paying customers**. Next goal: launch and sell.
- **Current work:** improving the lab app in small steps, one at a time (Next steps 0). All three web apps follow the
  frontend standard; what remains there is testing and the founder's items. Findings: `docs/refactoring-backlog.md`.
- **Rules:** `CLAUDE.md`, which the founder keeps extending.

## Verified

- **On the current code (2026-12-23):** `labOS-service`: 279 unit tests, `tsc`, lint. `labOS-app`: 105 tests, `tsc`,
  lint (1 known warning), production build. `labOS-admin`, `labOS-web`: `tsc`, lint, production build. Migrations and seed run on an empty local database.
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
  Supabase; integer enums in the DB; Postgres only (founder, 2026-12-23); referral-doctor commissions are record-keeping only, with no automated payout.
- **Open: first market.** The founder is leaning foreign-first. Claude's advice: not US/UK/EU first. Launch in India with
  the pilot lab and validate one similar market (Nigeria, Kenya, Nepal or Bangladesh) with ~20 interviews. Waiting on the founder.
- **Open: product name** (LabOS vs Pathiq).
- **Open: keep the AI features?** (B-008: patient data sent to a consumer API.) They now return "unavailable" until
  `GEMINI_API_KEY` and `GEMINI_MODEL` are set.

## Next steps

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
1. **Founder, urgent: disable the legacy Supabase keys** (D-001). On 2026-12-23 the cloud project was restored and new keys were
   put in `labOS-service/.env`; they work. **The leaked legacy keys still work too** (tested: the service-role key can read
   the user list) and are in the **public** `pathiq-admin` history. Supabase → Project Settings → API Keys → Legacy tab →
   Disable. Then retest that they are refused, and check the logs and the user list for misuse. Also new Stitch and 21st.dev keys.
2. Founder: review and commit the uncommitted changes in all 4 apps and the root repo. Before the next deploy, set
   `NODE_ENV=production`, the real `RAZORPAY_*` secrets, `APP_PUBLIC_URL` (the lab app's URL) and `SUPER_ADMIN_EMAILS`
   on the server (local `.env` has both). In Supabase, add `<app URL>/auth/callback` to the allowed redirect URLs.
4. Tests for the rest of the clinical core and lab isolation (B-004), then the signer's copy on signed reports (B-053).
5. **Founder, before launch (deferred): have a lawyer confirm the report-signing rule.**
6. Backend refactor step 1 (`reports`), per `docs/architecture/backend-refactoring-plan.md`.
7. Small follow-up: invite link lifetime (B-035).
8. Backend Phase 1: one trial-provisioning path (B-023), admin audit log (B-011, D-002), AI/PHI decision (B-008, B-025),
   paged lists before labs have thousands of reports (B-006, B-007).
9. Founder decisions: marketing-site claims (W-001); first market; product name.

## Session log

- **2026-12-23 (21):** Age step 1 (B-071). Finished the frontend refactoring plan: lab app leftovers, marketing site, pattern rules, copy check.
  Ranges by age, steps 2 and 3: chosen by the backend for each report, edited in the test editor.
  Step 4: children's part of the pathologist's sheet, from two hospitals' documents.
- **2026-12-23 (20):** Critical limits can be set in the test editor; review sheet for the pathologist from three published lists. Found B-070.
- **2026-12-23 (19):** Critical results alert the lab's clinical staff when saved or corrected (B-062). Found B-069.
- **2026-12-23 (18):** Founder committed and pushed all five repos. Step 4 done: live events table, removed dropdown choices stay visible (B-068).
- **2026-12-23 (17):** Step 3 done: report status rules in one file, result entry form split (284 to 93 lines), PDF prints the direction and
  critical results (B-066), no sending of unsigned reports from the worklist (B-067).
- **2026-12-23 (16):** Fixed the PDF for panels and tests without results, with a warning before signing (B-065). Step 2 done: range checker split by
  range type, behaviour pinned by tests first. Found B-066.
- **2026-12-23 (15):** Step 1 done: results typed with commas were flagged wrongly on screen and on the signed report (B-064). Updated 3 outdated
  backend tests. Found B-065.
- **2026-12-23 (14):** Rewrote labOS-app, labOS-admin and labOS-web to the frontend standard, and fixed the faults found on the way (A-032 to
  A-036, B-059 to B-061, W-003, W-004). Biggest: a lab's bank transfer could never be approved; adding a lab could move an owner
  out of their old lab; a retry registered a patient twice. Found and still open: B-056 to B-058, B-062, B-063, W-005, W-006.
- **2026-12-23 (13):** Cloud project restored with new keys; Supabase MCP connected read-only. Found every cloud table open to
  the public key (B-054) and invoices in a public bucket (B-055); both fixed in code.
- **2026-12-23 (12):** "Fix everything" batch. Signed reports keep their own copy (B-016); send-out results reach the patient (B-043);
  no message is claimed as sent (B-045, B-046); panels, invoices and signatures work (they did not before: B-047, A-026,
  B-052). Removed invented blood groups, trends, margins and cold-chain data (A-024 to A-029). Rows B-047 to B-053, A-024 to A-031.
