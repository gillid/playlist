'use server';

import { refresh } from 'next/cache';
import { z } from 'zod';
import { prisma } from '@/libs/prisma';
import { getSteamProfile } from '../../../_functions/getSteamProfile';

const argSchema = z.object({
  gameId: z.string(),
  archived: z.boolean(),
});

export const setGameArchived = async (
  key: 'setGameArchived',
  { arg }: { arg: { gameId: string; archived: boolean } }
) => {
  const steamProfile = await getSteamProfile();

  const { gameId, archived } = argSchema.parse(arg);

  const game = await prisma.steamPlaylistGame.findFirst({
    where: {
      id: gameId,
      playlist: {
        OR: [
          { ownerId: steamProfile.id },
          { participants: { some: { id: steamProfile.id } } },
        ],
      },
    },
  });

  if (!game) {
    throw new Error('Game not found or access denied');
  }

  await prisma.steamPlaylistGame.update({
    where: { id: gameId },
    data: { archived },
  });

  refresh();
};
