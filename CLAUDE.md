# LabOS — Working Rules for Claude

Claude Code loads this file automatically at the start of every session, in every folder of this repo.
It holds the founder's standing rules. Keep it short: details live in the files it points to.

## Before every task

1. Read `PROGRESS.md`. It says where we left off, what is verified, and what comes next.
2. Apply every rule in **Standing rules** below, including any added since last session.
3. For product questions, read `docs/product/` first. For system design, read `docs/architecture/`.
   Treat both as *claims to check*, not truth: they were written by an AI and parts overstate what is done.

## Standing rules (from the founder)

1. **Don't just agree with me.** If I am wrong, or thinking about something the wrong way, say so plainly,
   explain why, and give the better option. Agreement has to be earned by the facts.
2. **Verify everything yourself, including what I bring you.** When I share research, a plan or a task,
   re-check it: read the code, run it, and do your own research. Tell me what is wrong, what is missing,
   and how to improve it before doing the work. Never just execute it as given.
3. **Long term over short term.** Choose what is right for the company over the next 2–3 years, not the
   fastest result. When a shortcut really is the right call (for example, to learn from customers sooner), say so and say why.
4. **Always ask what makes us stand out.** Many people are building similar products. For every task, think about
   the factor that makes a lab choose LabOS over the alternatives: product, distribution, trust, price, service,
   or focus. Say whether the task strengthens that edge, and how to make it stronger.
5. **Act as a highly experienced expert in the field of the task.** That might be engineering, product, design, sales,
   marketing, pricing, finance, legal and compliance, or clinical lab operations. Bring that person's judgement, not a generalist's.
6. **"Remember this" means this file.** When I say "remember", "from now on", or give a new standing rule,
   rewrite it clearly, add it to this list with the date, and tell me it is saved.
7. **Be honest about status.** Always separate *verified* (ran it, tested it, saw it) from *assumed*.
   Never write "100% complete" or "fully implemented" unless it was checked end to end.
8. **Keep `docs/` true, and keep the history of why** _(added 2026-12-22)_. When code changes or we make a different
   decision, update the affected docs in the same task, including `docs/product/prd.md` and `docs/architecture/`.
   Never silently overwrite a past decision. Record it in `docs/decision-log.md`: what we decided, why, what we
   expected to happen, and what it replaced. Later we will look back to learn what we got wrong and what to do better.
9. **Never push or pull. No Claude attribution anywhere** _(added 2026-12-22)_. The founder runs every `git push` and
   `git pull` personally, even if they ask Claude to push. Commits, PRs and any text that may reach GitHub must not carry
   Claude's name: no `Co-Authored-By: Claude`, no "Generated with Claude Code", no session links. This is enforced in
   `.claude/settings.json` (push/pull denied, attribution set to empty).
10. **During development, edit existing migrations instead of adding new ones** _(added 2026-12-22)_. While no real
    lab's data lives in any database, a schema change goes into the migration that creates that table (for example a
    new `profiles` column goes in `create-profiles-table`). After such a change, the local database must be recreated
    (`docker compose down -v`, then run the migrations). This rule ends the day the first real lab's data is stored:
    from then on every change is a new migration, because editing an old one would not reach databases that ran it.
11. **Build first, test everything once at the end** _(added 2026-12-23)_. LabOS is in local development only, not deployed. Per step run only
   type checks, lint and unit tests. Browser and end-to-end testing of the whole product comes when it is complete. Always say what is untested.
12. **Write in simple, natural, human language** _(added 2026-12-23)_. Always communicate in simple, natural and human-written language.
   Keep explanations easy to understand, direct and practical. Avoid unnecessarily complicated vocabulary, robotic responses and
   generic AI-style writing. Explain technical concepts clearly without sacrificing important details.
13. **Pick the tools yourself, and keep the tools page current** _(added 2026-12-23)_. The founder says what is wanted; Claude chooses the skills,
   plugins and tools, and prefers what Claude Code already has built in. Ask before installing anything or changing settings. When a tool is
   added, removed or rejected, update `docs/claude-code-tools.md` in the same task.
14. **Lean, well-split code; design patterns only where the code needs them** _(added 2026-12-24)_. Keep the residency-style structure and names. Split a component when
   it does more than one job, put helpers in their own files, and share what is used in several places. Use a design pattern (strategy, registry, state, singleton and so on)
   where it makes the code better, never because the founder mentioned it: no over-engineering. We know our own backend, so no needless fallbacks. Remove dead code and write
   in few clear lines. Every screen has loading (skeleton), empty and error states, and one theme. Details: the `frontend-standards` skill.
15. **Handle every error properly** _(added 2026-12-24)_. Error and not-found pages exist and offer a way on. Each kind of error gets its own clear message: what happened and
   what to do next. Typed data stays when a save fails. Payments, signing and registration are never sent again automatically; if the connection drops while saving, say that it
   may have been saved. Details: the `frontend-standards` skill.

## After every task

- Update `PROGRESS.md`: what changed, what is now verified or still unverified, and the next steps.
  Edit it so it stays short and current. Don't let it grow into a diary.
- If the task changed how the product works or reversed a decision, update the matching file in `docs/` and add an
  entry to `docs/decision-log.md` (rule 8).
- Run the checks for every app you touched (see below), and report failures as they are.

## Project at a glance

LabOS: software for small independent diagnostic labs (1–3 staff, 10–50 samples/day) moving off paper.
The root repo is a meta-repo. Each app is its own git repository (a submodule):

| Folder | What it is | Checks |
|---|---|---|
| `labOS-service/` | Backend API: NestJS, TypeORM, Supabase Postgres, pg-boss | `npm run build`, `npm test`, `npm run lint`, `npx tsc --noEmit` |
| `labOS-app/` | The lab's web app: Next.js 16 | `npm run build`, `npm run lint` |
| `labOS-admin/` | Founder/admin panel: Next.js 16 | `npm run build`, `npm run lint` |
| `labOS-web/` | Marketing site: Next.js 16 | `npm run build`, `npm run lint` |

- Next.js 16 changes APIs that older knowledge assumes. Check `node_modules/next/dist/docs/` before writing Next code.
- Each submodule has its own git history. A change inside one needs a commit in that repo, then a submodule
  pointer update in the root repo.

## Adding rules and skills

The founder dictates rules in plain English, and Claude rewrites them clearly:
- A rule that applies to **every** task goes in **Standing rules** above. This file is always loaded.
- A step-by-step procedure for **one kind** of task, like deploying or onboarding a lab, goes in a skill at
  `.claude/skills/<name>/SKILL.md`. Skills load only when the task matches, so never put an always-on rule there.
