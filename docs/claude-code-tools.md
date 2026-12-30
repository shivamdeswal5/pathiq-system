# Claude Code tools for LabOS

Our capability registry: which tools do which job, how they work together, setup, limits, and what we left out and why.
It is grouped by job. It does not copy every installed skill, because Claude already sees that list. Update it whenever a tool is added,
removed or rejected (`CLAUDE.md` rule 13).

_Last checked: 2026-12-23_

## How it works

The founder describes the goal; Claude picks the tools. Installed tools are used without asking. Claude asks before installing a tool,
changing settings, or doing anything risky outside this computer. Community skills are read in full before they are installed.

## Which tools for which job

Built-in Claude Code features come first. An outside tool is used only where it does something the built-in ones cannot.

| Job | Built in | Added skills and tools | How they work together |
|---|---|---|---|
| Designing a screen | Read, edit, run | See **Order for design work** below | Each skill has one job, so they do not argue |
| Checking a design | Chrome screenshots | `design:design-critique`, `design:accessibility-review`, `design:ux-copy` | Look at the real screen first, then review it |
| Design files | Claude Design canvas | Figma plugin, `stitch-prompt` | Canvas is the master. Stitch only for extra ideas. Figma **not signed in**: only if a designer joins |
| Patient data and privacy | `/security-review` | `healthcare-phi-compliance` | Read before any work on patient data, logs, links or access |
| Logo and brand | SVG files written by Claude | Canva or Figma, **not signed in** | Claude draws options as SVG; a designer can finish the chosen one |
| Backend and code quality | Tests, type checks, `/code-review`, `/simplify`, `/security-review` | `code-audit`, `typescript-lsp` | `code-audit` sets the method; the rest find problems |
| Database | Migrations, local Supabase | Supabase MCP | Local for work; MCP only reads the cloud project |
| Market and competitors | Web search, page reading | `deep-research`, `product-management:competitive-brief` | Search first, open the sources, then write into `docs/` |
| Product decisions | Plan mode | `product-management:write-spec`, `product-management:product-brainstorming` | Result goes into the PRD and the decision log |
| Finding and emailing labs | Web search | `small-business:lead-finder`, `small-business:outreach-composer`, Gmail | Claude drafts; the founder approves every send |
| Contracts and rules | Web search | `legal:compliance-check`, `legal:review-contract` | Prepares questions; a lawyer decides |
| Remembering | `CLAUDE.md`, `PROGRESS.md`, memory | `handoff` | Rules, status and facts, in that order |

## Order for design work

Claude follows this without being asked. If two skills disagree: the founder's rules, then `frontend-standards`, then the order below.

1. **Research:** `ui-research`. Use the real product, record how each fact is known, end with one recommendation. Never create accounts.
2. **Direction:** `interface-design` (made for management apps: domain, medical colours, one signature element). `frontend-design` only for the
   marketing site, login and first-run screens. The approved direction is saved in `docs/product/`, not in `.interface-design/`.
3. **Safety:** `healthcare-emr-patterns` for any screen with results: critical values, signing, locked reports.
4. **Usability rules:** `ui-ux-pro-max`, `--domain ux` and `--stack` searches only. **Never take its colours or style:** on 2026-12-23 it answered
   "medical laboratory management dashboard" with `#0D9488`, the teal the app already had, from its education palette.
5. **Build:** `shadcn` parts in our theme, `frontend-a11y`, `vercel-react-best-practices` for speed, `mobile-native` for phones.
6. **Movement:** `animate`. Its first question is whether to animate at all; result entry and keyboard actions get none. Uses plain CSS first.
7. **Try to break it:** `break-ui` with long names, missing values, zero and 1,000 rows. Made-up patients only.
8. **Check before showing the founder:** `web-design-guidelines` (code), `design:design-critique` and `design:accessibility-review` (real screen),
   `design:ux-copy`.

## In use

Every outside skill is a copy inside this project's `.claude/skills/`, with its source and commit in `SOURCE.md`. None runs by itself.

| Tool | Used for | Setup and limits |
|---|---|---|
| Project skills in `.claude/skills/` | Frontend standards, code audit, handoff | Ours. They win over any outside skill. |
| `shadcn` skill | Finding, adding and restyling UI components | Copied from shadcn-ui/ui (MIT) with two changes, listed at the top of its file. Copy by hand to update. Only `labOS-app` has a `components.json`. |
| `interface-design` | Design direction for management apps | From Dammyjay93 (MIT). |
| `ui-research`, `break-ui`, `mobile-native`, `animate` | Research, stress test, phone details, movement | From Emil Kowalski (MIT). |
| `web-design-guidelines`, `vercel-react-best-practices` | Checking UI code, React and Next.js speed | From Vercel (MIT). Our rules win: TanStack Query, not SWR. |
| `healthcare-emr-patterns`, `healthcare-phi-compliance`, `frontend-a11y` | Clinical safety, patient privacy, accessibility | From ECC (MIT). |
| `ui-ux-pro-max` | Searching usability rules | Copied (MIT). Runs locally with Python, no internet use found in its search scripts. |
| `stitch-prompt` | Writing a good prompt for Google Stitch | Copied from Google's Stitch skills (Apache 2.0). Works without a Stitch connection. |
| `typescript-lsp` plugin | Finding definitions, usages and type errors | On each computer: `npm install -g typescript-language-server@6.1.0 typescript@6.0.3`. |
| Supabase MCP | Reading the cloud project | Read-only. Sign in on each computer. |
| Claude in Chrome | Checking web pages and dashboards | Uses the founder's signed-in browser. |

Design, review and research skills also come from the founder's Claude account.

## Add later

| Tool | When | Condition |
|---|---|---|
| Playwright | The complete test | Browser tests for the main flows |
| Error tracking (such as Sentry) | The pilot lab | No patient data sent |
| Usage analytics (such as PostHog) | The pilot lab | No patient data sent |
| YouTube skill | When a video task comes up | None is installed; choose one then |

## Left out

| Tool | Why |
|---|---|
| The rest of ECC | 329 skills and 72 agents, mostly for other work (its "taste" skills are for music videos). Its hooks run scripts by themselves on most actions and would compete with our rules |
| UI UX Pro Max's other skills (brand, slides, banners, logos) | Overlap with what we have; several need paid image services |
| Impeccable | Good and popular, but it downloads a separate program into the home folder and adds hooks that run by themselves. The skills above cover the job |
| ECC `frontend-design-direction`, `motion-foundations`, `motion-patterns` | Installed for a short time on 2026-12-23, then replaced by `interface-design` and `animate`, which fit a daily work tool better |
| Emil Kowalski's other skills, Vercel's other skills | Swift, React Native, gestures, deployment: not our work today |
| MotionSites | Paid prompts that other buyers also get; `labOS-web` already has animation libraries |
| Stitch connection | Not connected: used only after the direction is approved. The founder adds the key in their own terminal, for this project only; never in a file or in chat. Its `taste-design` skill makes every component move all the time, wrong for a lab |
| Superpowers | Pushes tests first, against standing rule 11 |
| Context7 | Next.js docs are already in `node_modules` |

React Bits: marketing site only, one or two pieces at most. Free inside a product; its parts may not be resold on their own.
