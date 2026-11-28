import path from 'node:path';
import { defineConfig } from 'prisma/config';

// CLI commands (migrate, studio) need the direct connection; the runtime
// client may use a prisma+postgres:// Accelerate URL instead.
const databaseUrl = process.env.DATABASE_URL;

export default defineConfig({
  schema: path.join('src/libs/prisma'),
  datasource: databaseUrl ? { url: databaseUrl } : undefined,
  migrations: {
    path: path.join('src/libs/prisma', 'migrations'),
    seed: `pnpm tsx --conditions=react-server ${path.join('src/libs/prisma', 'seed')}`,
  },
  views: {
    path: path.join('src/libs/prisma', 'views'),
  },
  typedSql: {
    path: path.join('src/libs/prisma', 'queries'),
  },
});
