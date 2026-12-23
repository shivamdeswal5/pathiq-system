# LabOS — Progress & Handoff

Read this at the start of every session, on any computer. Update it at the end of every task.
Keep it short and current: rewrite sections, and keep only the last ~10 session log entries.

_Last updated: 2026-12-23 (session 17)_

## Where we are

- **Stage:** product mostly built (~70k lines across 4 apps), with **zero paying customers**. Next goal: launch and sell.
- **Current work:** improving the lab app in small steps, one at a time (Next steps 0). All three web apps have the
  new folder structure, but the insides of reports and the marketing site still need work. Findings: `docs/refactoring-backlog.md`.
- **Rules:** `CLAUDE.md`, which the founder keeps extending.

## Verified

- **On the current code (2026-12-23):** `labOS-service`: 223 unit tests, `tsc`, lint. `labOS-app`: 74 tests, `tsc`,
  lint (1 known warning).
- **Before session 17's changes:** backend build, the end-to-end script 61/61, and sign-in, result entry, signing, the PDF and the patient page in a browser.
- `labOS-admin`, `labOS-web`: only `tsc` and lint. No production build of any web app since the rewrite.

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

- **Session 17 in a browser:** the split result entry form (Enter, Ctrl+S, Ctrl+Enter), the worklist's status and buttons, the new PDF flags.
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
   4. Live events and result inputs: Registry.
   5. Moved to 0a: testing the main flow. 6. Review the other lab app modules. 7. Admin panel, then the marketing site.
   8. Pattern rules in the frontend skill, the founder's newer rules in `CLAUDE.md`, a check that copied files stay equal.
0a. **Complete test of the whole product** (founder's plan: one test at the end). Unit tests and builds of all four repos; tests for B-059 to
   B-061; the end-to-end script; then every flow in a browser: signup, setup, invite link, register, results, sign, print,
   patient link, bills, collections, send-outs, doctors, plans, admin panel, marketing site.
   Before it: restart local Supabase (new redirect URLs) and set `NEXT_PUBLIC_API_URL` in `labOS-app/.env` to the local backend.
0b. **Founder, before any lab is charged:** real company name, address, GSTIN, PAN and bank details (B-057); whether prices include GST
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
- **2026-12-23 (11):** Finished the settings + auth pilot. Fixed the 4 type errors, whose cause was invented staff fields.
  Browser testing found and fixed: a dashboard that failed for every lab (B-040), password reset (A-018), false NABL
  claims on receipts (A-016), settings that said "Saved" without saving (A-017) and `+91` numbers refused in
  onboarding. Then secured the patient link: real lab name, no private details, no unsigned reports, 90-day
  expiry (B-038, B-041, B-042). A failed WhatsApp message is no longer recorded as sent (B-044); B-045 is still open.
- **2026-12-22 (10):** Frontend refactor to residency-frontend conventions started (see Next steps 0). Stopped
  mid-module by the founder; labOS-app type check currently fails (4 known errors, cause recorded).
- **2026-12-22 (9):** Founder rule 10: edit existing migrations during development (two new ones folded in). Local
  Supabase stack set up; `.env` files point at it. End-to-end smoke test (29/29) found and fixed B-036 (re-inviting a
  pending email overwrote their profile, across labs) and added the registration number to the PDF.
- **2026-12-22 (8):** Fixed staff invites (B-032: one-time link shared by copy/WhatsApp, set-password page), app role
  from the backend profile (A-010), and who signed each report (B-015: `finalized_by`, no guessed signer). Found and
  fixed A-013 (callback cookie name: link sign-ins landed signed out; open redirect). Confirmed the `pathiq-admin` repo
  is public, so the leaked key is readable by anyone. Added `APP_PUBLIC_URL` to local `.env`.
