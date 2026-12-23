---
name: code-audit
description: The method for auditing, reviewing, cleaning up or refactoring LabOS code in the backend (labOS-service, NestJS) and the three Next.js apps (labOS-app, labOS-admin, labOS-web). Use for any code review, audit, quality pass or refactoring task.
---

# LabOS code audit & refactoring method (v3)

This file is the **method** and should rarely change. **Findings** (what is wrong, its status, the order to fix it)
live in `docs/refactoring-backlog.md`. Never put specific findings, line numbers or lint counts here; they go stale.

## 1. Principles

1. **Safety net before surgery.** Before changing a flow, it needs tests that pin its current behaviour. No tests means
   write them first. Refactoring 70k lines of AI-written code without tests just moves bugs around.
2. **Risk order, not file order:** patient safety → security & money → data integrity → reliability →
   maintainability → style. Never polish style in a flow that still has a higher-risk problem open.
3. **Review by user journey, not file by file** (section 2). Bugs live in the gaps between files.
4. **Let machines check mechanical rules.** Type checks, lint and CI catch `any`, unused code and formatting. People and
   AI review only what needs judgement. When a rule can be automated, automate it instead of re-checking it by hand.
5. **Small, reversible steps.** One concern per change, all checks green after each step, then a commit. No big-bang rewrites.
6. **Delete before refactor.** Unused, speculative or duplicate code is deleted, not polished. Code with no customer need is a liability.
7. **Don't hard-code a country.** Currency, tax, phone format, payment provider, language and regulatory wording go
   behind lab/locale configuration whenever the code is touched. The first-market decision is still open.
8. **Fail closed.** Anything that grants access or money (guards, simulators, webhooks, defaults) must deny when config
   is missing. Never write `if (env !== 'production') allow`.
9. **Verify claims.** A doc, comment or commit saying "done", "100%" or "compliant" is a claim. Check the code and run it.
10. **Keep the modular monolith.** Question a pattern only with evidence of its cost. Simplifying is welcome; rewriting is not.

## 2. Critical journeys (audit in this order)

| # | Journey | Covers |
|---|---|---|
| A | Tenancy & access | signup → onboarding → every request scoped to the JWT/profile `labId`; roles; super-admin; impersonation; public share links and QR |
| B | Clinical core | patient → report → result entry → abnormal flags → finalize/sign → amendments → PDF/print → share/WhatsApp |
| C | Money | patient invoices & payments; platform subscription (checkout, webhook, UTR, simulator, trial, lock) |
| D | Supporting | referrals & commissions, outsourced tests, home collection, notifications, realtime, AI features |
| E | Operations | config & secrets, migrations, backups, logging, error tracking, health checks, CI, Docker |

For each journey: trace it end to end (frontend → API → handler → repository → DB → back), then apply section 3.

## 3. What to check

**Correctness:** does it do what the user needs? Frontend types match backend DTOs exactly? Enum values match?
Query-key invalidations hit real keys? Status transitions enforced by the entity, not scattered `if`s?

**Security:**
- Every query is scoped by `labId` taken from the authenticated user, never from the body, query or params.
- Every non-public route is guarded. Public routes are listed and justified, and share tokens are unguessable and expire.
- Admin and impersonation paths are audited and logged.
- No secrets in client code or `NEXT_PUBLIC_*`, and no secret in a URL.
- No patient data (PHI/PII) in logs or sent to third parties without a contract.
- Inputs validated at the boundary: class-validator DTOs with `whitelist` + `forbidNonWhitelisted`; Zod on the frontend.

**Data integrity:** multi-step writes in a transaction. Finalized medical reports immutable except through amendments with
an audit trail. Migrations reversible. Money in integer minor units or decimal, never float maths.

**Reliability:** no silent error swallowing, no fake fallback data, errors reach an error state with retry.
External calls (Gemini, Razorpay, WhatsApp, email) have timeouts and a defined failure behaviour.

**Performance (only real problems):** unbounded list queries, loading a whole table to join in memory, N+1 loops.
Lists that grow with usage need pagination.

**Maintainability:** dead code, duplication, `any`/`as unknown as` casts, functions or components that do several
jobs, names that disagree with the domain terms (Report, Panel, Parameter, Accession, Patient, Referring Doctor, Lab).

**Tests:** domain logic (reference ranges, status transitions, money calculations) has unit tests. Tenant isolation
and auth have integration tests. Each critical journey has at least one end-to-end test.

## 4. Known AI-code defect patterns

Look for these first:
- **Silent fallbacks:** `catch { return DEMO_DATA }`, or empty results replaced with fake data.
- **Fallback pyramids:** `a?.b ?? a?.c ?? x?.d ?? 'Unknown'`. Guessing the data shape instead of reading the DTO.
- **Unsafe types:** `any`, `as unknown as`, attaching fields to TypeORM entities instead of returning a read DTO.
- **In-memory joins:** `findByLabId()` on a whole table, then stitching with `Map`s. Use `WHERE id IN (...)` plus pagination.
- **Validation inside handlers** (regexes, manual checks) instead of DTO decorators.
- **Nest `HttpException` thrown from handlers** instead of `DomainException` subclasses.
- **Fail-open environment checks** (`NODE_ENV !== 'production'`) and guessable default secrets.
- **Hard-coded query keys or strings** that drift apart across files.
- **Over-claiming in UI, docs or comments:** "NABL aligned", "tamper-proof", "100% complete".
- **Speculative features** nobody asked for, with no tests, carrying ongoing cost.

## 5. Agreed patterns (keep these)

**Backend:** modular monolith with bounded contexts under `src/modules/`; one vertical slice per use case
(`controller`, `handler`, `dto`, `command`/`query`, `module`); controllers inject handlers directly (no CommandBus);
handlers depend on repository interfaces; integer enums via ValueTransformer; `DomainException` mapped by
`AllExceptionsFilter`; read DTOs for responses that combine entities.

**Frontend (Next.js 16, React 19):** the full standard is the `frontend-standards` skill
(`.claude/skills/frontend-standards/SKILL.md`): route groups with `_components`, `features/<area>/<verb-noun>/` API
slices, `components/form` fields, TanStack Query (no Redux). Audit frontend code against it.
Two documented exceptions:
- a full-page redirect (`window.location`) is correct on sign-out or session loss, where all client state must be dropped;
- plain `<img>` is acceptable in print/PDF/letterhead views, where `next/image` adds wrappers and lazy loading that hurt
  print fidelity. Silence the lint rule there with a one-line reason.

## 6. Recording findings

Add each finding to `docs/refactoring-backlog.md` as one row: `ID | Severity | Journey | file:line | Problem | Fix | Status`.
- IDs: `B-` backend, `A-` labOS-app, `D-` admin, `W-` web, `X-` cross-cutting. Never reuse an ID.
- Severity: **Critical** (patient harm, data leak, money loss, broken core flow), **High** (real risk as usage grows),
  **Medium** (maintainability), **Low** (cleanup).
- Status: Open → In progress → Fixed (date, how it was verified) or Won't fix (reason).
- Every Critical or High finding states a concrete failure scenario: who does what, and what goes wrong.

## 7. Done gate (every refactoring step)

- Tests added or updated for the behaviour that changed, and the full test suite passes.
- Build, lint and `tsc --noEmit` pass for every app touched, with no **new** errors or warnings (ratchet the baseline down).
- Backlog row updated with status and how it was verified. `PROGRESS.md` updated.
- If behaviour or a decision changed, update `docs/` and `docs/decision-log.md` (CLAUDE.md rule 8).

## 8. Don't

- Don't rewrite whole modules because a cleaner design exists in theory.
- Don't add `useMemo`, `useCallback` or `React.memo` without a measured re-render problem.
- Don't treat style preferences as defects, or recommend an API just because it is newer than what the project uses.
- Don't mix a refactor and a behaviour change in one step, unless the behaviour change *is* the fix.
