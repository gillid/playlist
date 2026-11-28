# CLAUDE.md

> Keep this file concise — essential rules and pointers only. Detailed guidance belongs in `AI_GUIDELINES.md`.

@AI_GUIDELINES.md

## Stack

Next.js (App Router) · TypeScript · pnpm · Vercel · Prisma · Better Auth (Steam OpenID) · Tailwind + shadcn/ui · Zod · SWR · pino

## Tools & Commands

**Always use `pnpm` — never `npm` or `yarn`.**

```bash
pnpm dev               # dev server
pnpm build             # production build
pnpm typecheck         # tsc --noEmit
pnpm lint              # ESLint, zero warnings allowed
pnpm format            # Prettier check
pnpm format:write      # Prettier fix
pnpm db:generate       # generate Prisma client
pnpm db:migrate        # create + apply migration
```

**Before committing:** `pnpm lint --fix && pnpm format:write && pnpm typecheck`. The lefthook pre-commit hook runs the same checks, and CI (`.github/workflows/pr-checks.yml`) enforces them on every PR.

## Non-negotiable rules

1. **Server Actions over API routes.** API routes only for external webhooks or public unauthenticated endpoints.
2. **Validate all input with Zod** at system boundaries.
3. **UI primitives come from `@/ui/*`.** No hand-rolled buttons, inputs, or cards.
4. **Respect the libs boundaries.** Raw libs in `src/libs/*` use relative imports only; cross-lib wiring happens in `src/libs/_assembly`. Never import `@/libs-origin/*` outside the assembly.
5. **SteamIDs are strings.** Never parse them into `Number`.
6. **Never commit directly to `main`** — work on a feature branch; commits happen only when explicitly requested.

## PR review

Automated review rules live in `REVIEW.md`.
