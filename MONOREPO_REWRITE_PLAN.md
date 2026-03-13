# sndtrackr Monorepo Rewrite Plan

## 1) Goals and Non-Negotiables

- Rewrite the current Next.js app into a monorepo with:
  - **Backend:** Bun + Elysia
  - **Frontend:** React + TanStack Start
- Preserve current product capabilities (auth, feed, reviews, follows, notifications, admin, integrations).
- Optimize for VPS deployment on **a single Amazon EC2 instance**.
- Compile and ship the application as a **single backend executable** that also serves the frontend.
- Adopt **self-hosted PostgreSQL on the same EC2 instance**.

## 2) Current System Snapshot (What We Are Migrating)

The current app is a Next.js 15 + React 19 project using Prisma/PostgreSQL and server actions.

Core backend/business logic currently lives in:

- `app/actions/auth.ts`
- `app/actions/session.ts`
- `app/actions/review.ts`
- `app/actions/users.ts`
- `app/actions/feed.ts`
- `app/actions/follow.ts`
- `app/actions/notifications.ts`
- `app/api/spotify/search/route.ts`
- `app/api/image-proxy/route.ts`
- `lib/session.ts`
- `prisma/schema.prisma`

Primary features to preserve:

- Registration/login + password reset
- JWT-cookie session auth
- Album search/logging/review flows
- Feed + follow graph
- Notifications
- Admin user management
- Cloudinary uploads, Spotify API integration, Resend email integration

## 3) Proposed Monorepo Architecture

Use Bun workspaces.

```text
sndtrackr/
  apps/
    api/                  # Elysia backend
    web/                  # React + TanStack Start frontend
  packages/
    db/                   # Drizzle schema, migrations, query layer
    contracts/            # Zod schemas + API request/response contracts
    auth/                 # Session/JWT cookie helpers + auth utilities
    config/               # Env parsing/validation and shared constants
    ui/                   # (optional) shared UI primitives/design tokens
  infra/
    systemd/              # systemd units for api + postgres
    nginx/                # optional reverse proxy config
    backup/               # pg_dump/restore scripts and timers
  scripts/
  bunfig.toml
  package.json
```

## 4) Technology Decisions

### Backend

- **Framework:** Elysia
- **Runtime/build:** Bun
- **Validation:** Zod (shared with frontend/contracts)
- **Auth:** Signed session JWT in HttpOnly secure cookies

### Frontend

- **Framework:** React + TanStack Start
- **Data fetching/cache:** TanStack Query
- **Forms/validation:** Zod-compatible validation
- **Build mode goal:** produce a single inlined HTML asset from Vite output and serve it via Elysia `/` route

### Data Layer

- **Chosen:** PostgreSQL + Drizzle ORM + `postgres` driver.
- Why this combo:
  - Relational fit for current models (`User`, `Post`, `Follow`, `Notification`, `PasswordResetTokens`).
  - Strong TypeScript ergonomics and migration tooling.
  - Better compatibility with Bun compile and single-executable packaging than Prisma runtime engine constraints.

## 5) Frontend-in-Single-File Approach

You are correct: the frontend can be bundled into a single HTML file and served from Elysia.

## Approach

1. Build TanStack Start/Vite frontend.
2. Post-process output into one inlined `index.html` (JS/CSS embedded).
3. Load this file in Elysia and serve it on `/` (and optionally route fallback).
4. Compile backend with Bun so the deployable runtime remains one executable plus configuration.

## Implementation Pattern

- Use a Vite single-file strategy (plugin or build pipeline) to inline JS/CSS.
- Keep API routes under `/api/*` in Elysia.
- Serve frontend shell on `/` and SPA fallback routes.
- Add cache-busting/version marker in HTML payload.

## Trade-offs

Pros:

- Very simple runtime topology.
- One service process and minimal file distribution.
- Aligns with single-executable deployment philosophy.

Cons:

- Larger initial HTML payload (slower first paint if app grows).
- Browser caching granularity is worse than split assets.
- Sourcemaps/debugging and CSP policy can be stricter/harder.

Mitigation:

- Keep bundle size budgets and analyze per release.
- Gzip/Brotli at proxy layer.
- Revisit split-asset mode if frontend grows significantly.

## 6) Database Hosting Decision (Locked)

Chosen deployment:

- **Self-hosted PostgreSQL on the same EC2 instance as the app.**

Operational requirements for this choice:

- Dedicated Postgres data volume (EBS) with snapshot policy.
- Automated daily backup (`pg_dump`) + retention window.
- Monthly restore drill to validate backup integrity.
- Explicit upgrade/patch playbook.
- Resource isolation and monitoring (CPU, RAM, disk, IOPS).

Suggested baseline:

- App and DB as separate systemd services (or separate containers) on same host.
- Postgres bound to localhost/private interface only.
- Firewall restrict external DB access.

## 7) Migration Plan (Phased)

## Phase 0 - Prep and Baseline

- Freeze feature scope for parity migration.
- Capture current env vars/secrets map.
- Define acceptance SLOs (auth latency, feed response, error rate).
- Decide bundle budget target for single-file frontend.

Deliverables:

- Migration checklist
- Environment contract document
- Risk register

## Phase 1 - Contracts First

- Extract shared Zod schemas and request/response shapes into `packages/contracts`.
- Define explicit API endpoints replacing server action coupling.
- Standardize success/error response envelope.

Deliverables:

- Versioned contracts package
- Endpoint matrix (old action -> new route)

## Phase 2 - Backend Foundation (Elysia)

- Bootstrap `apps/api` with middleware/plugins:
  - Request id / logging
  - Error mapping
  - Cookie/session handling
  - Auth guard / role guard
- Implement health/readiness routes.

Deliverables:

- Running API skeleton with auth middleware
- Observability baseline

## Phase 3 - Database Migration (Prisma -> Drizzle)

- Recreate schema in Drizzle preserving indexes/constraints.
- Build migration chain + seed scripts.
- Implement repositories/services for core entities.

Deliverables:

- `packages/db` schema + migrations
- Typed data access layer

## Phase 4 - Business Modules Port

- Port in this order:
  1. Auth/session/password reset
  2. Users/profile/admin
  3. Reviews/log/feed
  4. Follow + notifications
  5. Spotify/image proxy/integrations
- Keep behavior parity with current actions/routes.

Deliverables:

- Functional Elysia endpoints for all capabilities

## Phase 5 - Frontend Rewrite (TanStack Start)

- Bootstrap `apps/web` route tree matching current UX structure.
- Replace server-action imports with typed API client.
- Integrate TanStack Query for cache/invalidation.
- Preserve i18n and validation behavior.

Deliverables:

- Feature-complete frontend against new API

## Phase 6 - Single-Artifact Packaging + EC2 Deploy

- Build frontend as single inlined HTML.
- Wire Elysia route(s) to serve embedded frontend shell.
- Compile API with Bun.
- Configure EC2 runtime:
  - systemd for app service
  - systemd for postgres service
  - optional Nginx/Caddy for TLS and compression
  - backup timers/jobs

Deliverables:

- Deployment runbook (single-host)
- One-command deploy script/pipeline
- Backup/restore runbook

## Phase 7 - Cutover and Stabilization

- Stage with production-like data.
- Perform controlled release.
- Monitor app metrics + DB health + disk growth.
- Validate rollback and restore procedures.

Deliverables:

- Production cutover report
- Post-migration hardening backlog

## 8) Endpoint Mapping Template

Use this mapping during migration:

- `app/actions/auth.ts` -> `/api/auth/*`
- `app/actions/session.ts` -> `/api/session/*`
- `app/actions/users.ts` -> `/api/users/*`
- `app/actions/review.ts` -> `/api/reviews/*`
- `app/actions/feed.ts` -> `/api/feed/*`
- `app/actions/follow.ts` -> `/api/follows/*`
- `app/actions/notifications.ts` -> `/api/notifications/*`
- `app/api/spotify/search/route.ts` -> `/api/spotify/search`
- `app/api/image-proxy/route.ts` -> `/api/image-proxy`

## 9) Security and Ops Requirements

- Enforce strict env validation at startup.
- Rotate/scope all provider keys (Spotify, Cloudinary, Resend).
- Secure cookies (`HttpOnly`, `Secure`, `SameSite`).
- Add rate limits on auth/public endpoints.
- Structured logs with request correlation IDs.
- Postgres hardening on single host:
  - local bind/private network only
  - least-privilege DB user
  - WAL/archive strategy aligned to RPO target

## 10) CI/CD and Quality Gates

- Monorepo checks:
  - typecheck all packages/apps
  - lint all packages/apps
  - build API + web
  - verify frontend single-file artifact generation
  - validate migrations in CI environment
- Deploy gates:
  - health check pass
  - migration success
  - smoke tests (auth, create review, feed fetch)

## 11) Success Criteria

- Feature parity with current production scope.
- Backend runs as Bun-compiled executable.
- Frontend served as single inlined HTML route from Elysia.
- Stable single-EC2 deployment with self-hosted PostgreSQL.
- Backups/restores are automated and tested.
- No critical regressions in auth, reviews, feed, notifications, admin.

## 12) Recommended Immediate Next Steps

1. Start Phase 1 with `packages/contracts` + endpoint matrix.
2. Scaffold `apps/api` and `apps/web` in Bun workspaces.
3. Implement single-file frontend build proof-of-concept and serve via Elysia `/`.
4. Create EC2 bootstrap scripts for Postgres install, hardening, backups, and systemd units.
