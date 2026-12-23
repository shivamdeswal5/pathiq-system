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
