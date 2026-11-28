import 'server-only';
import { PrismaPg } from '@prisma/adapter-pg';
import { getServerEnv } from '@/libs/env/server';
// eslint-disable-next-line no-restricted-imports
import { PrismaClient } from '@generated/prisma/client';
// eslint-disable-next-line no-restricted-imports
import type { LogLevel } from '@generated/prisma/internal/prismaNamespace';

const createPrismaClient = () => {
  const logLevel: LogLevel[] =
    process.env.NODE_ENV === 'development'
      ? ['query', 'error', 'warn']
      : ['error'];

  const databaseUrl = getServerEnv('PRISMA_DATABASE_URL');
  // Production connects through Prisma Accelerate; local dev uses a direct connection.
  const prismaClient = new PrismaClient({
    log: logLevel,
    ...(databaseUrl.startsWith('prisma+')
      ? { accelerateUrl: databaseUrl }
      : { adapter: new PrismaPg({ connectionString: databaseUrl }) }),
  });

  if (prismaClient && process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prismaClient;
  }

  return prismaClient;
};

// ensure only one instance of Prisma, even during hot-reloading in development.
const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// eslint-disable-next-line no-restricted-imports
export type {
  Prisma,
  User,
  Session,
  SteamProfile,
  SteamPlaylist,
  SteamPlaylistGame,
  SteamPlaylistGameRating,
  SteamPlaylistUpdate,
  RatingValue,
} from '@generated/prisma/client';
