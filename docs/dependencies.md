# Dependency constraints

Why some dependencies are held back or used in a particular way. Read this before bumping versions.

## TypeScript stays on `~6.0`

typescript-eslint (pulled in by `eslint-config-next`) supports `>=4.8.4 <6.1.0` and crashes at ESLint startup on TypeScript 7 with "typescript-eslint does not support TS 7.0". TypeScript 7 is the native port and no longer exposes the old JS compiler API that typescript-eslint is built on.

Do not bump `typescript` until typescript-eslint ships support. Status is tracked in [typescript-eslint#10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940), and the supported range is listed at <https://typescript-eslint.io/users/dependency-versions>.

## `@types/node` follows the Node runtime

Match the major version in `.node-version` (currently 24), not the latest release.

## ESLint 10 and unmet peer warnings

`eslint-plugin-import`, `eslint-plugin-jsx-a11y` and `eslint-plugin-react` come in through `eslint-config-next` and do not declare ESLint 10 support yet, so pnpm prints unmet-peer warnings. Their rules still run. The warnings go away once those plugins publish ESLint 10 peer ranges.

## `import-x/no-cycle` needs the extensions setting

`eslint-plugin-import-x` only treats `.js` files as modules by default. `eslint.config.mjs` sets `import-x/extensions` so `.ts` and `.tsx` files are scanned. Without it the cycle rule silently does nothing.

## `web-push` 4

The package is ESM with named exports only: use `import * as webpush from 'web-push'`. It ships no types, so `@types/web-push` (3.x) stays.

## `effect` override for Prisma's config package

`@prisma/config` pins `effect` to exactly `3.20.0`, which has a high-severity ReDoS advisory fixed in 3.22.1. `package.json` overrides `effect@<3.22.1` to `^3.22.5` so production audits stay clean. Remove the override once Prisma bumps its own pin, and run `pnpm audit --prod` to confirm.

## Prisma connection modes

The client in `src/libs/prisma/index.ts` picks its connection from the scheme of `PRISMA_DATABASE_URL`: `prisma+postgres://` connects through Prisma Accelerate (`accelerateUrl`), anything else uses `@prisma/adapter-pg`. The CLI reads `DATABASE_URL` in `prisma.config.ts`. Prisma has postponed, but not cancelled, its cutoff for Accelerate connections to Prisma Postgres. Moving to a direct connection later only needs a new `PRISMA_DATABASE_URL`; check the plan's connection limit and the pool size per serverless instance first.

## Vercel build command lives in the repo

`vercel.json` sets `buildCommand` to `pnpm run vercel-build`, which runs `prisma generate && prisma migrate deploy && next build`. Migrations therefore run on every Vercel build, using `DATABASE_URL` via `prisma.config.ts`, so every Vercel environment that builds needs it. Prisma 7 removed `prisma generate --no-engine`, which the old dashboard command used. `pnpm build` stays a plain `next build` so local builds never migrate.
