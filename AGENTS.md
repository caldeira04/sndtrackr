# AGENTS.md

Operational guide for coding agents working in `sndtrackr`.

## 1) Project Snapshot
- Stack: Next.js 15 (App Router), React 19, TypeScript (strict), Prisma, Zod, Tailwind CSS v4, shadcn/ui.
- Package manager: npm (`package-lock.json` present).
- Module alias: `@/*` maps to repo root (`tsconfig.json`).
- Linting: ESLint with `next/core-web-vitals` and `next/typescript`.
- Tests: no test framework configured yet (no Jest/Vitest/Playwright deps or scripts).

## 2) Important Directories
- `app/`: Next.js routes, layouts, server actions (`app/actions/*`), API routes (`app/api/*`).
- `components/`: UI and feature components.
- `components/ui/`: shadcn/ui primitives.
- `hooks/`: client hooks for search/feed behavior.
- `lib/`: utilities, i18n helpers, validation schemas.
- `lib/validations/`: Zod schemas used for form/server validation.
- `prisma/`: Prisma schema.

## 3) Build, Lint, and Test Commands

### Install and local dev
- `npm install` - install dependencies.
- `npm run dev` - run Next dev server with Turbopack.
- `npm run start` - run production server (after build).

### Quality checks
- `npm run lint` - run ESLint across the project.
- `npm run build` - create production build with Turbopack.

### Database / Prisma helpers (used when schema changes)
- `npx prisma generate` - regenerate Prisma client.
- `npx prisma migrate dev` - apply and create local migration.
- `npx prisma studio` - inspect local data.

### Test status and guidance
- There is currently no `test` script and no test runner configured.
- If you are asked to "run tests", report that automated tests are not set up in this repo yet.
- Validate changes with `npm run lint` and, when relevant, `npm run build`.

### Single-test execution (when a runner is added)
- Vitest single file: `npx vitest run path/to/file.test.ts`.
- Vitest single case: `npx vitest run -t "test name"`.
- Jest single file: `npx jest path/to/file.test.ts`.
- Jest single case: `npx jest -t "test name"`.
- Playwright single spec: `npx playwright test tests/example.spec.ts`.

## 4) Environment and Secrets
- `.env*` files are gitignored; never commit secrets.
- Expected envs include database and cloud/email provider credentials used by server actions.
- Prisma datasource uses `DATABASE_URL_UNPOOLED` in `prisma/schema.prisma`.
- Cloudinary and Resend values are referenced by auth/user server actions.

## 5) Coding Rules for This Repository

### TypeScript and typing
- Keep `strict` TypeScript compatibility; avoid introducing `any`.
- Prefer explicit types for public interfaces, action return payloads, and hook returns.
- Use `zod` schemas for validating external/form input.
- Derive types from schemas when practical (`z.infer<typeof schema>`).
- Narrow nullable values before use; do not rely on unsafe non-null assertions.

### Imports
- Prefer root alias imports (`@/path`) over long relative paths.
- Group imports by source type: framework, third-party, internal.
- Keep import style consistent with the file you are editing (some files use semicolons, some do not).
- Use `import type` for type-only imports where reasonable.

### Formatting and layout
- Follow existing formatting in the touched file; do not mass-reformat unrelated code.
- Keep component props and complex object literals multi-line for readability.
- Use descriptive names over abbreviations except common UI shorthand (`cn`, `res`, etc.).
- Avoid adding comments unless the logic is non-obvious.
- Keep files ASCII unless a file already uses localized text requiring Unicode.

### Naming conventions
- Components and exported React functions: `PascalCase`.
- Hooks: `useSomething`.
- Variables and function params: `camelCase`.
- Constants: `camelCase` for local constants; use `UPPER_SNAKE_CASE` only for true constants shared broadly.
- Schema/type names: `PascalCase` or `<name>Schema` as already used.

### React / Next.js patterns
- Place `"use client"` or `"use server"` at top when needed.
- Default to server components/actions for data fetching and mutations.
- Use client components/hooks only when interactivity/browser APIs are required.
- In forms, validate with Zod before DB or external side effects.
- Keep route and component concerns separated (UI in `components/`, orchestration in `app/`).

### Server actions and API routes
- Validate request/form inputs first.
- Return structured payloads (`{ success: true, data }` or `{ errors: ... }`) consistently.
- Check session/authorization early and fail fast.
- Use Prisma selects/includes intentionally; avoid over-fetching.
- Do not leak secrets or provider error internals to client-facing messages.

### Error handling
- Wrap external I/O (DB/network/provider) in `try/catch` where failure is expected.
- Log useful context for debugging via `console.error` (current project pattern).
- Return user-facing, localized-friendly error messages from actions.
- Prefer recoverable error returns in actions over throwing, unless exceptional.
- Avoid swallowing errors silently.

### i18n and user text
- Reuse translation helpers (`getTranslation`) for UI/action messages.
- Keep new user-visible strings translatable.
- Preserve existing locale file structure under `lib/locales/`.

### UI and styling
- Reuse existing UI primitives in `components/ui/`.
- Use `cn` helper from `lib/utils` for class composition.
- Keep Tailwind classes readable; avoid deeply duplicated class strings.
- Respect existing visual patterns instead of introducing a new design language per page.

### Data model awareness
- Core models: `User`, `Post`, `Follow`, `Notification`, `PasswordResetTokens`.
- Primary key types differ by model (`String` UUID for `User`, `Int` for some others).
- Preserve relation integrity assumptions when editing Prisma queries.

## 6) Lint and Quality Expectations for Agents
- Before finishing substantial changes, run `npm run lint`.
- Run `npm run build` for routing/config/server-action sensitive edits.
- If a command cannot be run, state exactly why and what should be run by a human.
- Do not claim tests passed when no test runner exists.

## 7) Git and Change Scope
- Keep diffs focused; avoid unrelated cleanup.
- Do not commit `.env` or generated build artifacts.
- Respect existing uncommitted changes in the workspace.
- Prefer minimal, reversible edits.

## 8) Repository-Specific Rule Files Check
- Checked for Cursor/Copilot agent instruction files:
  - `.cursorrules`: not present.
  - `.cursor/rules/`: not present.
  - `.github/copilot-instructions.md`: not present.
- If any of these files are added later, treat them as higher-priority repository guidance and update this document.

## 9) Practical Execution Order for Agents
- 1. Read nearby files to copy local patterns before editing.
- 2. Implement the smallest change that satisfies the request.
- 3. Validate with lint/build as appropriate.
- 4. Report what changed, what was run, and any gaps (especially test limitations).
