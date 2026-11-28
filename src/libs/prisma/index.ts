import 'server-only';
import { withAccelerate } from '@prisma/extension-accelerate';
// eslint-disable-next-line no-restricted-imports
import { PrismaClient } from '@generated/prisma/client';
// eslint-disable-next-line no-restricted-imports
import type { LogLevel } from '@generated/prisma/internal/prismaNamespace';

const createPrismaClient = () => {
  const logLevel: LogLevel[] =
    process.env.NODE_ENV === 'development'
      ? ['query', 'error', 'warn']
      : ['error'];

  const prismaClient = new PrismaClient({
    log: logLevel,
  }).$extends(withAccelerate());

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
