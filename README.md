# sndtrackr

Monorepo migration in progress:

- Legacy app: Next.js (root `app/`)
- Rewrite app: Bun + Elysia API (`apps/api`) and Vite React web (`apps/web`)

## Bun-first setup

```bash
bun install
```

## Development

### Rewrite stack (recommended)

Runs web and API together with dev defaults:

```bash
bun run dev:rewrite
```

- Web: `http://localhost:3000`
- API: `http://localhost:3001`
- In development, API non-`/api/*` requests redirect to web dev server.

Optional env overrides before starting:

```bash
export APP_ORIGIN="http://localhost:3000"
export API_ORIGIN="http://localhost:3001"
export SESSION_SECRET="replace-with-32+-chars"
export DATABASE_URL="postgres://postgres:postgres@localhost:5432/sndtrackr"
bun run dev:rewrite
```

### Legacy app

```bash
bun run dev:legacy
```

## Useful commands

```bash
bun run lint
bun run typecheck
bun run build:web
bun run build:api
```

## Notes

- Use `bun run --cwd <path> <script>` for workspace scripts (for example: `bun run --cwd apps/api dev`).
