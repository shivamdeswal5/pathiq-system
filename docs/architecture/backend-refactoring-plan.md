# Backend refactoring plan: labOS-service vs residency-backend

_Status: **Approved 2026-12-22.** Decisions D1–D4 taken as recommended (see `docs/decision-log.md`); D3 deferred to the frontend form redesign. Step 0 also adds CI._
_Reference: `/home/navdish/Desktop/residency/residency-backend` (read-only, never modified)._

## 1. Summary

The two backends already share the same skeleton: a NestJS modular monolith, one folder per use case
(`features/<aggregate>/<verb-noun>/` with controller, handler, command/query, dto, module), handlers injected
directly into controllers (no command bus in either), integer enums mapped in the ORM, and one global exception filter.
So this is not a rewrite. The gaps are in **where business rules live, how use cases are named and tested, and how
writes and their side effects are made atomic**.

The reference is better at readability and test discipline. It is **not** better at robustness or security. We copy the
first and keep our own approach for the second.

## 2. Measured comparison (2026-12-22)

| | residency-backend | labOS-service |
|---|---|---|
| Handlers / spec files | 76 / 183 | 86 / 18 (6 of 10 modules have **no** tests) |
| Entities with behaviour methods | 18 of 28 (`cancel()`, `reserve()`, …) | **0 of 28**; 21 status assignments sit in handlers |
| Controller method names | intent (`cancel`, `requestStayApplication`) | 28 of 87 are named `execute` |
| Transactions | `@Transactional()` on 32 handlers; events stored in the same transaction (outbox) | 10 manual `dataSource.transaction` blocks; events emitted in memory **after** commit |
| UUID params validated | `ParseUUIDPipe` | 12 with the pipe, 30 without |
| Controllers return | a message or a read DTO | 26 controllers return TypeORM entities directly |
| List queries | a query-builder class per list, paginated | unbounded `findByLabId()`; dashboard SQL inside the write repository |
| Validation errors | structured `{ name, message }` per field | messages joined into one string |
| Not-found handling | `(await repo.find(id))!` in 31 places → TypeError → 500 | `EntityNotFoundException` → 404 |
| 500 responses | always include `error.message` (leaks internals) | hidden in production |
| Domain → HTTP mapping | one mapper class per exception, registry rebuilt per request | `statusCode` on 5 base exception classes |
| Config access | `process.env` in 161 places | `ConfigService`; 3 `process.env` |
| Auth | no global guard; most endpoints rely on something outside the app | global `AuthGuard` + `RolesGuard`, `@Public()` opt-out, `labId` from the JWT |
| `any` | 40 | 69 |

## 3. What we adopt from the reference

1. **Business rules on the entity, with guards.** `report.finalize(finalizedBy, now)` instead of setting
   `status`, `sampleStatus` and `finalizedAt` in the handler. Unlike the reference, the method **checks the current
   state** and throws a named exception (`ReportAlreadyFinalizedException`). The reference's `cancel()` does not
   check, so a reserved application can be cancelled silently.
2. **Intent-revealing names everywhere.** Controller methods are named for the action (`finalize`, `listPatients`).
   Exceptions are named for the rule they protect (`ReportHasNoResultsException`), not `DomainValidationException('…')`.
3. **Every feature has two tests:** a controller test (HTTP status and JSON shape through the real filter and
   validation pipe, using supertest) and a handler test (business rules with mocked repositories). Test data comes from
   builders (the reference's "Object Mothers").
4. **One transaction per command**, declared, not hand-written, and **side effects recorded in the same transaction**
   (see decision D2).
5. **Read side separate from write side.** Repositories load and save aggregates; list and dashboard queries live in the
   feature folder as a named query class (`ListReportsQuery` + `ReportListQueryBuilder`).
6. `ParseUUIDPipe` on every id parameter, and structured field-level validation errors (decision D3).

## 4. What we keep, or do better than the reference

- **Keep** our exception filter and base classes (`EntityNotFoundException`, `EntityConflictException`, …): one class,
  no mapper registry, no internal messages in production. Improve it by adding specific, named subclasses.
- **Keep** global authentication, roles and tenant scoping. The reference has no equivalent to copy.
- **Keep** `ConfigService` plus required-config checks. Do not copy `process.env` in handlers.
- **Keep** `execute()` as the handler method name. It is already consistent in all 86 handlers; renaming to `handle()`
  would be churn with no gain in clarity.
- **Don't copy:** non-null assertions on lookups, snake_case DTO fields leaking into commands, `as any` in repositories,
  per-row queries inside list handlers (N+1), per-exception mapper classes.
- **No command/query bus.** Neither codebase has one, and direct injection is easier to read and navigate.

## 5. Target conventions (the standard every refactored module must meet)

| Item | Convention | Example |
|---|---|---|
| Use-case folder | `features/<aggregate>/<verb-noun>/` | `features/report/finalize-report/` |
| Files | `<verb-noun>.controller / .handler / .command or .query / .dto / .response / .module .ts` | `finalize-report.response.ts` |
| Controller method | the action verb | `finalize(@Param('reportId', ParseUUIDPipe) reportId)` |
| Handler | `execute(command)`; orchestrates only (load → call entity → save → record side effects) | ≤ ~40 lines; longer means logic belongs in the entity or a domain service |
| Entity | state changes only through intent methods that check the current state | `report.finalize(profileId, at)` |
| Domain service | only for a rule that spans aggregates | `SubscriptionActivation` (used by webhook, simulator and manual activation) |
| Exceptions | named per rule, extending a base kind | `ReportAlreadyFinalizedException extends EntityConflictException` |
| Responses | a response DTO per endpoint, built from the entity, **producing the same JSON as today** | `ReportResponse.fromEntity(report)` |
| Repositories | load/save aggregates only; intent-named finders | `findByIdForLab(id, labId)` |
| Reads | query class in the feature folder; paginated where the API already allows it | `ListReportsQueryBuilder` |
| Tests | `<verb-noun>.controller.spec.ts` + `<verb-noun>.handler.spec.ts` next to the code; builders in `test/builders/` | `aReport().withValues().build()` |
| Interface files | `<name>.repository.interface.ts` (today two naming styles are mixed) | or removed entirely, see D1 |

## 6. Decisions needed before starting

- **D1 – Repository interfaces and Symbol tokens.** Every repository has an interface and a token, each with exactly one
  implementation, and every injection needs `@Inject(TOKEN)`. Our entities already depend on TypeORM decorators, so the
  interface does not isolate the domain from the ORM. Tests can mock the concrete class just as easily.
  **Recommendation:** inject the concrete repository classes like the reference, module by module as each one is refactored.
  This removes ~130 `@Inject(...)` lines, ~20 files and 18 Symbols, and "go to definition" lands on real code.
- **D2 – Reliable side effects.** Today `report.finalized` (commission, notification, realtime) is emitted in memory after
  the save, so a crash loses commissions. **Recommendation:** a CLS-based `@Transactional()` (library `typeorm-transactional`,
  compatibility to verify) plus, for side effects that matter (money, notifications), enqueue a pg-boss job **inside the same
  transaction**. Realtime UI events stay in memory. Not RabbitMQ and not a full outbox: too much for our size.
- **D3 – Validation error format.** Structured `{ field, message }` errors make frontend forms simpler, but they change the
  400 response, so the lab app and admin must change in the same step. **Recommendation:** yes, done as its own step
  with the frontend update.
- **D4 – Scope and time box.** Customers will not see a refactor. Its value is fewer bugs and faster changes. **Recommendation:**
  do `reports` (clinical core) and `platform-billing` (money) fully, then stop and ship the pilot. Do the remaining modules
  only when we next touch them.

## 7. Plan, module by module

Each module follows the same steps. Each step ends with tests, build, lint and `tsc` green, and a backlog update.

1. **Pin behaviour.** Controller tests for every endpoint (status codes and the exact JSON keys of today's responses) and
   handler tests for every rule, written against the *current* code. They must pass before anything moves.
2. **Move rules into entities.** Intent methods with state guards and named exceptions; handlers shrink to orchestration.
3. **Name and validate.** Intent controller method names, `ParseUUIDPipe`, HTTP exceptions → domain exceptions.
4. **Response DTOs** that reproduce the current JSON exactly; the step-1 tests prove it.
5. **Reads out of repositories** into query classes (pagination that changes the API is a separate, coordinated step).
6. **Transactions and side effects** (D2).
7. **Remove `any`** and dead code found along the way.

**Order (risk first):**

| # | Module | Why | Notable work |
|---|---|---|---|
| 0 | `shared` foundation | Everything else needs it | CI on every push (build, lint, `tsc`, tests; needs B-005 fixed); SWC in vitest so Nest DI works in tests; controller-test harness sharing `main.ts`'s pipe and filter setup; `@Transactional` + pg-boss-in-transaction spike against a throwaway Postgres (D2). Test-data builders are added with the first module that needs them |
| 1 | `reports` | Clinical core; 17 handlers, 3 tests | `Report.finalize/enterResults/amend`; dashboard query moved out of the repository; prepares B-015 (who finalized) and B-016 (value snapshots), which follow as separate behaviour changes |
| 2 | `platform-billing` | Money; 21 handlers | Subscription activation is copied in 3 handlers (webhook, simulator, manual activation) and trial creation in 4 (B-023). Both become one entity method / domain service |
| 3 | `billing` | Patient money | Invoice/payment rules onto entities; `'Unknown Patient'` + `as any` (B-028) |
| 4 | `labs` | Tenancy | Lab creation + trial in one transaction (B-023) |
| 5–8 | `panels`, `referrals`, `collections`, `notifications` / `websockets` | Lower risk | Only when next touched (D4) |

## 8. Progress

- **Step 0 done 2026-12-22.** CI workflow (`labOS-service/.github/workflows/ci.yml`); `npm run typecheck`; `tsc` now 0 errors (B-005);
  vitest compiles with SWC so Nest DI works in tests; `applyGlobalRequestHandling()` shared by `main.ts` and tests;
  `test/support/create-controller-test-app.ts` + `anAuthenticatedUser()`; first contract test (`finalize-report.controller.spec.ts`, 5 tests).
  D2 proven: `test/integration/transactional-job-enqueue.e2e-spec.ts` shows a row and a pg-boss job commit and roll back together
  (a control run without the adapter fails, so the test is meaningful). `typeorm-transactional` is installed but not yet wired into
  the app; that happens in step 1 with the first handler that uses it.
- **B-030 done 2026-12-22 (behaviour change, its own step).** `@Roles` from named groups (`labs/domain/profile/staff-access.ts`)
  on every endpoint; the policy table `test/access/endpoint-access-policy.spec.ts` covers all 87 routes. First entity
  behaviour method: `Profile.canSignReports()`, used by finalize and amend, which now take the signer's `Profile` in the
  command. First named domain exception: `ReportSignOffNotAllowedException`. These set the pattern for step 1.
- **Next: step 1, `reports`.**

## 9. Risks

- **Changing API behaviour by accident.** Mitigated by step 1. No module is refactored without its contract tests.
- **Mixing refactor with fixes.** Known bugs (B-015, B-016, B-023, pagination) are fixed in their own steps, after the
  refactor of that area, so each change can be reviewed on its own.
- **Time.** The refactor competes with launching. D4 limits it.
