import 'server-only';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { getClientEnv } from '@/libs/env/client';
import { getServerEnv } from '@/libs/env/server';
import { logger } from '@/libs/logger';
import { prisma } from '@/libs/prisma';
import { steam } from '@/libs/steam';
import { steamAuthServer } from './steam-plugin/steamAuthServer';

export const authServer = betterAuth({
  appName: 'Playlist',
  baseURL: getClientEnv('NEXT_PUBLIC_APP_URL'),
  basePath: getClientEnv('NEXT_PUBLIC_AUTH_PATH'),
  secret: getServerEnv('BETTER_AUTH_SECRET'),
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  plugins: [steamAuthServer(prisma, steam, logger), nextCookies()],
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // 1 day (every 1 day the session expiration is updated)
  },
  advanced: {
    cookiePrefix: 'playlist',
  },
});
