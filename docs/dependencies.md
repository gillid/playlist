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
