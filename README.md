# Pathiq (working name of the repository: LabOS) — software for small diagnostic labs

> An enterprise-grade, multi-tenant operating system designed for India's independent diagnostic laboratories, delivering clinical precision, real-time phlebotomy workflows, automated B2B GST Rule 46 billing, and NABL/ISO 15189 compliance.

---

## 🏛️ Ecosystem Architecture & Submodules

LabOS is organized as an umbrella platform coordinating 4 dedicated applications:

| Submodule / Service | Repository | Tech Stack | Role & Purpose |
| :--- | :--- | :--- | :--- |
| **`labOS-service`** | [github.com/shivamdeswal5/labOS-service](https://github.com/shivamdeswal5/labOS-service) | NestJS, TypeORM, PostgreSQL | Core Modular Monolith API across 8 DDD bounded contexts. |
| **`labOS-app`** | [github.com/shivamdeswal5/labOS-app](https://github.com/shivamdeswal5/labOS-app) | Next.js (App Router), Tailwind, shadcn/ui | Laboratory Workstation (accessions, result entry, patient portal). |
| **`labOS-admin`** | [github.com/shivamdeswal5/pathiq-admin](https://github.com/shivamdeswal5/pathiq-admin) | Next.js, TanStack Query | Super Admin Operations Cockpit (onboarding, billing, UTR verification). |
| **`labOS-web`** | [github.com/shivamdeswal5/pathiq](https://github.com/shivamdeswal5/pathiq) | Next.js, Tailwind, three.js | The public website: how it works, sample report, pricing, contact. |

---

## 📐 Master Architecture & System Documentation

- **[System Architecture](docs/architecture/system-design.md)**: Hexagonal architecture, CQRS vertical slices, CloudEvents real-time gateway.
- **[Data Model & Schema](docs/architecture/data-model.md)**: Comprehensive relational schema, integer enum transformers, database access rules.
- **[Entity Relationship Diagram (ERD)](docs/architecture/erd.md)**: Visual Mermaid diagram and code-verified DBML ([dbdiagram.io Live](https://dbdiagram.io/d/PathIQ-6ad1b1b3064322c8696969c9) · [Eraser.io Live](https://app.eraser.io/workspace/hJc9cXMMs4DR3jCNpgR6?origin=share)).
- **[Billing & Payments Architecture](docs/architecture/billing-and-payments.md)**: JIT gateway settlement, duplicate hold policy, proration engine.
- **[Product Requirements Document (PRD)](docs/product/prd.md)**: Target market, clinical standards, and product roadmap.

---

## 🚀 Quickstart & Local Orchestration

### Prerequisites
- Node.js 20+ & npm 10+
- Docker
- No cloud account is needed for development: the local Supabase stack below provides Postgres, Auth, Storage and
  a mail catcher on your machine.

### Local development (recommended)
```bash
# 1. Start the local Supabase stack (first run downloads Docker images)
npx supabase@2 start -x imgproxy,vector,logflare,supavisor

# 2. Point the apps at it. Copy the values printed by `npx supabase@2 status -o env` into:
#    labOS-service/.env : SUPABASE_URL=<API_URL>  SUPABASE_ANON_KEY=<PUBLISHABLE_KEY>  SUPABASE_SERVICE_ROLE_KEY=<SECRET_KEY>
#                         DATABASE_HOST=127.0.0.1  DATABASE_PORT=54322  DATABASE_USERNAME=postgres  DATABASE_PASSWORD=postgres
#                         APP_PUBLIC_URL=http://localhost:3000  SUPER_ADMIN_EMAILS=<your email>
#    labOS-app/.env and labOS-admin/.env : NEXT_PUBLIC_SUPABASE_URL=<API_URL>  NEXT_PUBLIC_SUPABASE_ANON_KEY=<PUBLISHABLE_KEY>
#    These local keys only work against your own machine. Never use them, or keys found online, anywhere else.

# 3. Create the schema and the global test templates
cd labOS-service && npm run migration:run && npm run seed:run:panels

# 4. Run the backend (:8080) and the lab app (:3000)
npm run start:dev                     # in labOS-service
npm run dev                           # in labOS-app

# 5. Optional end-to-end smoke test (from the repo root, backend running)
python3 -I scripts/smoke-local-staff-signing.py
```
- Supabase Studio (browse tables and users): http://127.0.0.1:54323. Mail catcher: http://127.0.0.1:54324.
- **Schema changes during development edit the existing migrations** (CLAUDE.md rule 10). After pulling one, recreate
  the database: `npx supabase@2 db reset`, then step 3 again.
- Stop the stack: `npx supabase@2 stop`.

### Clone with Submodules
```bash
git clone --recurse-submodules https://github.com/shivamdeswal5/labOS-platform.git
cd labOS-platform
```

### Start Database & Backend Services
```bash
docker compose up -d
```
