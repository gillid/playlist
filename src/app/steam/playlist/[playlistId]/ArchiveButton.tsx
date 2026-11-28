'use client';

import React from 'react';
import { ArchiveIcon, ArchiveRestoreIcon } from 'lucide-react';
import useSWRMutation from 'swr/mutation';
import { Button } from '@/ui/button';
import { setGameArchived } from './_actions/setGameArchived';

export const ArchiveButton: React.FC<{
  gameId: string;
  archived: boolean;
}> = ({ gameId, archived }) => {
  const { trigger, isMutating } = useSWRMutation(
    'setGameArchived',
    setGameArchived
  );

  const label = archived ? 'Unarchive game' : 'Archive game';

  return (
    <Button
      type='button'
      variant='secondary'
      className='h-auto rounded border border-transparent bg-muted px-2 py-1 text-muted-foreground shadow-none hover:bg-muted/80 [&_svg]:size-5'
      title={label}
      aria-label={label}
      disabled={isMutating}
      onClick={() => trigger({ gameId, archived: !archived })}
    >
      {archived ? <ArchiveRestoreIcon /> : <ArchiveIcon />}
    </Button>
  );
};
