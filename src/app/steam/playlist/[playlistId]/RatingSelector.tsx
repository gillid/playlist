'use client';

import React, { useRef } from 'react';
import useSWRMutation from 'swr/mutation';
import type { RatingValue } from '@/libs/prisma';
import { Button } from '@/ui/button';
import { rateGame } from './_actions/rateGame';
import { ratingMeta } from './RatingIcon';

export const RatingSelector: React.FC<{
  value: RatingValue;
  gameId: string;
}> = ({ value, gameId }) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetWithDelay = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      reset();
    }, 5000);
  };

  const { trigger, error, isMutating, reset } = useSWRMutation(
    'rateGame',
    rateGame,
    {
      onSuccess: () => {
        resetWithDelay();
      },
      onError: () => {
        resetWithDelay();
      },
    }
  );

  const handleOnClick = async (rating: RatingValue) => {
    if (rating === value) return;
    await trigger({ rating, gameId });
  };

  const ratings: RatingValue[] = ['YES', 'MAYBE', 'NO'];

  return (
    <>
      <div
        role='group'
        aria-label='Your rating'
        className='flex justify-center gap-2'
      >
        {ratings.map((rating) => {
          const { Icon, activeVariant } = ratingMeta[rating];
          const isActive = value === rating;

          return (
            <Button
              key={rating}
              type='button'
              variant={isActive ? activeVariant : 'muted'}
              size='pill'
              title={rating}
              aria-pressed={isActive}
              onClick={() => handleOnClick(rating)}
              disabled={isMutating}
            >
              <Icon />
            </Button>
          );
        })}
      </div>
      {!!error && (
        <div className='mt-2 text-sm text-destructive'>{error?.message}</div>
      )}
    </>
  );
};
