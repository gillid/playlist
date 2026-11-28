# REVIEW.md

> Review rules for automated PR review. Sourced from `CLAUDE.md` and `AI_GUIDELINES.md`. Flag violations as blocking findings unless noted otherwise.

## Non-negotiable rules

1. **Server Actions over API routes.** New mutations/queries triggered from the UI must be Server Actions. Flag new routes under `src/app/api/**` unless they serve an external webhook or a public unauthenticated endpoint.
2. **Validate input with Zod.** Flag Server Actions or route handlers that use user input without schema validation.
3. **UI primitives from `@/ui/*`.** Flag raw `<button>`, `<input>`, or bespoke bordered containers where `Button`, `Input`, or `Card` apply.
4. **Libs boundaries.** Flag `@/libs-origin/*` imports outside `src/libs/_assembly`, `@/libs/*` imports inside raw libs, and `@/libs/*` imports inside the assembly.
5. **SteamIDs stay strings.** Flag any `Number(...)`, `parseInt`, or numeric typing of a SteamID64.
6. **pnpm only.** Flag any `npm`/`yarn` usage, lockfile, or install instructions.

## Privacy & security

- Flag new logging or error reporting that could leak tokens, secrets, or private Steam profile data.
- Flag Steam API calls made from client code; they must run server-side.
- Flag new third-party data flows or new categories of stored personal data for explicit review.

## Database

- Schema changes need a migration under `src/libs/prisma/migrations`. Flag schema edits without one.
- Authorization and business rules belong in Server Actions; invariants belong in DB constraints.

## General code quality (non-blocking unless severe)

- No unrequested abstractions or speculative generality.
- Validate only at system boundaries; no defensive handling for conditions that cannot occur.
- Comments explain a non-obvious "why", not what the code does.

## Out of scope

- Formatting and lint issues auto-fixable by `pnpm lint --fix && pnpm format:write`.
- Documentation nitpicks unless a doc contradicts a rule above.
