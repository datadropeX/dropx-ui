import * as React from 'react';
import { cn } from '@/registry/dropx/lib/utils';

const looks = {
  shimmer:
    'bg-[linear-gradient(90deg,var(--muted)_25%,color-mix(in_oklab,var(--muted)_55%,var(--card))_50%,var(--muted)_75%)] bg-[length:200%_100%] animate-dx-shimmer',
  pulse: 'animate-pulse bg-secondary',
  /** The sweep takes your brand colour. Good while AI is writing. */
  brand:
    'bg-[linear-gradient(90deg,var(--muted)_25%,color-mix(in_oklab,var(--brand)_30%,var(--muted))_50%,var(--muted)_75%)] bg-[length:200%_100%] animate-dx-shimmer',
  still: 'bg-secondary',
};

type SkeletonProps = React.ComponentProps<'div'> & { variant?: keyof typeof looks };

function Skeleton({ className, variant = 'shimmer', ...props }: SkeletonProps) {
  return <div data-slot="skeleton" aria-hidden className={cn('rounded-lg motion-reduce:animate-none', looks[variant], className)} {...props} />;
}

const widths = ['w-full', 'w-11/12', 'w-full', 'w-4/5'];

/** A paragraph of lines. The last one is short, like real text. */
function SkeletonText({ lines = 3, variant, className, ...props }: SkeletonProps & { lines?: number }) {
  return (
    <div data-slot="skeleton-text" aria-hidden className={cn('grid w-full gap-2.5', className)} {...props}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} variant={variant} className={cn('h-3.5 rounded-md', i === lines - 1 && lines > 1 ? 'w-3/5' : widths[i % widths.length])} />
      ))}
    </div>
  );
}

export { Skeleton, SkeletonText };
