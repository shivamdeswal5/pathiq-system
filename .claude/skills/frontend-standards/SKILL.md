---
name: frontend-standards
description: The default structure, naming and coding standards for every LabOS frontend (labOS-app, labOS-admin, labOS-web). Use for ANY frontend task - a new page, route, component, form, API call or hook, a refactor, or a review of Next.js code in these apps.
---

# LabOS frontend standards

Adopted 2026-12-22 from `residency-frontend` (read-only reference; never modify it), adapted to our stack. The why is
in `docs/decision-log.md` ("Frontend structure follows residency-frontend…"). When code and this file disagree, the
code is out of date unless the decision log says otherwise.

Stack: Next.js 16 (read `node_modules/next/dist/docs/` before using a Next API; `middleware.ts` is now `proxy.ts`),
React 19, TanStack Query, React Hook Form + Zod, Tailwind, axios, Supabase Auth. **No Redux**: server data lives in
TanStack Query, UI state in the component, shareable view state (filters, search, page, tab) in the URL.

## 1. Folder layout

```
src/
  app/
    (public)/<route>/page.tsx            no sign-in needed: login, signup, auth/*, v/[token]
    (protected)/layout.tsx               renders AppShell once; pages never wrap themselves in it
    (protected)/<route>/page.tsx         thin: reads params, checks access, composes _components
    (protected)/<route>/_components/<component-name>/
        index.tsx                        the component (named export)
        <component-name>.interface.ts    its props and local types
        <component-name>.schema.ts       Zod schema, if it is a form
        <component-name>.constants.ts    options, labels, column definitions
        _components/<child-name>/…       children used only by this component, same shape, any depth
  components/
    ui/<primitive>/index.tsx             unstyled-logic primitives: button, input, modal, badge
    form/<field>/index.tsx               React Hook Form fields (see §4)
    layout/…                             app shell, top bar, bottom bar (phone), PageHero, WorkSheet
    shared/<component-name>/…            UI used by two or more routes (empty state, confirm dialog, report document)
  config/api-client.ts                   the one axios instance (+ supabase-browser.ts)
  features/<area>/                       API only, mirroring the backend use cases 1:1
    <area>.query-keys.ts                 the single query-key factory for this area
    <area>.interface.ts                  types shared by several slices of this area
    <verb-noun>/
        <verb-noun>.service.ts           the HTTP call: one exported async function
        <verb-noun>.interface.ts         request/response types for this call
        use-<verb-noun>.ts               the TanStack Query hook (useQuery or useMutation)
  hooks/                                 cross-cutting hooks (use-url-state)
  lib/                                   pure helpers: formatters, csv, cn
  providers/                             React context providers
```

- A component used by **one** route lives under that route's `_components`. When a **second** route needs it, move it
  to `components/shared/` in the same change. Never import one route's `_components` from another route.
- `features/` holds no JSX. A frontend slice name matches the backend slice:
  `features/reports/finalize-report/` ↔ `labOS-service/src/modules/reports/features/report/finalize-report/`.
- An app without an API (labOS-web) has no `features/`; its sections live in the route's `_components`, or in
  `components/shared/` when two routes use them.
- Keep related files together; do not create `types/`, `schemas/` or `utils/` drawers inside a feature.

## 2. Naming

- Files and folders: kebab-case. Components: PascalCase. Hooks: `useX`. Constants: UPPER_SNAKE.
- Mechanical mapping, so a name tells you where the file is:
  `features/billing/list-invoices/list-invoices.service.ts` exports `listInvoices()`;
  `use-list-invoices.ts` exports `useListInvoices()`. Mutations the same: `useFinalizeReport()`.
- Use the domain words (Report, Panel, Parameter, Patient, Referring Doctor, Accession, Lab). Name by intent:
  `ResultEntryTable`, not `DataGrid2`; `handleFinalizeReport`, not `onClick2`.
- Named exports only, except the files Next requires as default exports (`page`, `layout`, `error`, `loading`,
  `not-found`, `template`).
- Booleans read as questions: `isLoading`, `hasSignature`, `canFinalize`.

## 3. API calls

```ts
// features/billing/list-invoices/list-invoices.service.ts
export const listInvoices = (filter: InvoiceFilter): Promise<Invoice[]> =>
  api.get<Invoice[]>('/invoices', { params: toInvoiceQuery(filter) });

// features/billing/list-invoices/use-list-invoices.ts
export const useListInvoices = (filter: InvoiceFilter) =>
  useQuery({ queryKey: billingQueryKeys.invoices(filter), queryFn: () => listInvoices(filter) });
```

- Only `config/api-client.ts` talks to axios. It attaches the Supabase token, unwraps `data` and turns every failure
  into `ApiError`. Services return typed promises; no `as unknown as`, no `any`.
- **Never hide an error.** No `catch { return [] }`, no fallback or demo data. Errors reach the component, which shows
  an error state with a retry. A 404 that genuinely means "none" is mapped to `null` in the service, with a comment.
- Query keys come from `<area>.query-keys.ts`; mutations invalidate through the same factory, never a hand-typed array.
- Independent requests run in parallel (`Promise.all`, or separate queries).
- **Long lists come in pages** _(2026-12-24)_: `Page<T>` from `lib/page.ts`, `usePageParams()`, `keepPreviousData`, and counts from the backend.
  Never load a whole list to filter or count it in the browser. Exports use `fetchAllPages` on click.
- **Ask for each thing once.** Share the query, not the service call (`profileQuery`). A pop-up that loads data is mounted only when open.
  A search uses `useSearchParam()`, which waits until typing stops. After a save, refresh only what changed.
- Request bodies and responses use the backend DTO field names exactly. Do not change an API contract from the
  frontend; record the need in `docs/refactoring-backlog.md`.

### Errors (founder's rule, 2026-12-24)

- `config/api-error.ts` puts every failed request into words, once. Screens show `error.message`; they do not write their own text per status.
- A rule the backend refused (400, 403, 409, 422): show the backend's own message. No connection, signed out, too many tries, server fault: our words.
- **A save without an answer is not a failed save.** The message says it may have been saved and to check first.
- Reads are tried once more, only after a lost connection or a server fault. **Saves are never sent again by themselves,** also not when the connection
  returns (`retry: false`, `networkMode: 'always'` in `query-provider.tsx`). Never override this for payments, signing or registration.
- Forms call `reset()` only in `onSuccess`. The error stands next to the button, and the typed data stays.
- A page that does not exist: `notFound()`. A crash while drawing: `error.tsx`; inside the shell, so the menu keeps working. `global-error.tsx` is the last net.
- Data already on screen stays when a refresh fails, with a line saying it may be old.

## 4. Forms

- Every form: React Hook Form + `zodResolver` + a `<form-name>.schema.ts` beside it. No `useState` per field.
- Inputs come from `components/form/` (`TextField`, `NumberField`, `TextareaField`, `SelectField`, `CheckboxField`,
  `DateField`, `SearchField`). Each wraps `Controller`, shows the label, required mark, hint and the Zod error the
  same way. Raw `<input>/<select>/<textarea>` belong only in `components/ui` and `components/form`.
- Convert between API shape and form shape in `<form-name>.formatter.ts` (`toFormValues`, `toPayload`) when they differ.
- Disable submit while submitting; show server errors (`ApiError.message`) at the top of the form.

## 5. Components

- One job per component. Split when a component fetches, lays out and handles several interactions at once; there is
  no line limit, but a file past ~250 lines usually hides two components.
- Pages are thin. Prefer server components; add `'use client'` at the lowest component that needs it.
- Every query-backed view handles loading (`LoadingState` around `Skeleton` shapes laid out like the real page), empty (`EmptyState`) and error (message + retry).
- Reuse before creating: check `components/` and the route's `_components` first. Do not add an abstraction until a
  second real use exists.
- No `useMemo`/`useCallback`/`React.memo` without a measured re-render problem.
- Styling: Tailwind with `cn()`; tokens from `globals.css`. No inline style objects except computed values.
- Print/PDF/letterhead views may use plain `<img>` (one-line lint disable with the reason).

### Patterns we use (added 2026-12-23)

Founder's rule (2026-12-24): use a pattern where it makes the code better, never because it was mentioned. Before adding one, name the problem in
today's code that it removes. If you cannot, write the plain version. Two cases are a simple condition, not a pattern.

- **One typed table per status or type**, `Record<Status, {…}>`, holding its words, colours and what it allows. TypeScript then
  refuses a missing case. No `switch`, and no `status === …` scattered over screens. Examples: `lib/report-status.ts`, `plan-badge`.
- **Strategy** when each type needs its own logic: one function per type behind one shape. Example: `lib/range-checker.ts`.
- **Registry** when new kinds keep being added: one entry per kind in one file. Example: the live events table.
- **Split a list from its row**: the list fetches and holds state, the row gets data and callbacks. Example: `accession-table`.
- **State** when a thing moves through steps and each step allows different actions: a typed table of steps (see "One typed table"), not classes.
- **Singleton** is just a module: `config/api-client.ts` exports one instance. Never write a `getInstance()`.
- **No needless fallbacks.** The backend contract is known: a required field is typed as required and used directly. Handle only what can really be
  missing (typed `| null`), and say what is missing in words.
- **Logic out of the component**: calculations and filters are pure functions in a file beside it, with a unit test when a wrong
  answer would hurt someone (results, ages, money).
- Files in `components/`, `hooks/` and `lib/` copied between the apps must stay equal (labOS-web's `components/` once it has the new design): change `labOS-app` first, copy, then run `python3 scripts/check-shared-files.py`.

## 6. Access

- Role checks use `useRBAC()` (`features/auth/hooks/use-rbac.ts`); the role comes from the backend profile and is
  `null` while loading, which must deny. The backend is the real guard; the UI only hides what would be refused.

## 7. Done gate (per change)

`npm run lint` (no new warnings), `npx tsc --noEmit`, `npm run build`, `npx vitest run` where tests exist. For UI
changes, open the affected routes in a browser against the local stack (README "Local development") and check the
loading, empty, error and success paths.
