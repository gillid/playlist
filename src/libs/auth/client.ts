import { createAuthClient } from 'better-auth/react';
import { getClientEnv } from '@/libs/env/client';
import { steamAuthClient } from './steam-plugin/steamAuthClient';

const baseURL = getClientEnv('NEXT_PUBLIC_APP_URL');
const basePath = getClientEnv('NEXT_PUBLIC_AUTH_PATH');

export const authClient = createAuthClient({
  appName: 'Playlist',
  baseURL,
  basePath,
  plugins: [steamAuthClient(baseURL, basePath)],
});
