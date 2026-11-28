import React from 'react';
import {
  ThumbsUpIcon,
  MinusIcon,
  ThumbsDownIcon,
  LoaderIcon,
  type LucideIcon,
} from 'lucide-react';
import type { RatingValue } from '@/libs/prisma';
import { buttonVariants, type ButtonProps } from '@/ui/button';
import { cn } from '@/ui/utils';

export const ratingMeta: Record<
  RatingValue,
  { Icon: LucideIcon; activeVariant: ButtonProps['variant'] }
> = {
  YES: { Icon: ThumbsUpIcon, activeVariant: 'success' },
  MAYBE: { Icon: MinusIcon, activeVariant: 'warning' },
  NO: { Icon: ThumbsDownIcon, activeVariant: 'danger' },
  PENDING: { Icon: LoaderIcon, activeVariant: 'muted' },
};

export const RatingIcon: React.FC<{
  value: RatingValue;
  active?: boolean;
}> = ({ value, active = true }) => {
  const { Icon, activeVariant } = ratingMeta[value];

  return (
    <span
      title={value}
      className={cn(
        buttonVariants({
          variant: active ? activeVariant : 'muted',
          size: 'pill',
        })
      )}
    >
      <Icon />
    </span>
  );
};
