'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { Skeleton, SkeletonText } from '@/registry/dropx/ui/skeleton';

/** Variants: brand tints the sweep. Use it while AI is writing. */
export function SkeletonVariants() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      {(['shimmer', 'pulse', 'brand', 'still'] as const).map((variant) => (
        <div key={variant} className="grid grid-cols-[5rem_1fr] items-center gap-4 text-sm">
          {variant}
          <Skeleton variant={variant} className="h-8" />
        </div>
      ))}
    </div>
  );
}

/** Text: SkeletonText draws a paragraph with a short last line. */
export function SkeletonParagraph() {
  return (
    <div className="w-full max-w-sm">
      <SkeletonText lines={4} variant="brand" />
    </div>
  );
}

/** Product card: Copy the shape of the real content so nothing jumps when it arrives. */
export function SkeletonProduct() {
  return (
    <div className="grid w-60 gap-4 rounded-2xl border bg-card p-4">
      <Skeleton className="h-36 rounded-xl" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/3" />
      </div>
      <Skeleton className="h-10" />
    </div>
  );
}

/** Swap with content: Skeletons are hidden from screen readers, so mark the area with aria-busy. */
export function SkeletonSwap() {
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="grid w-full max-w-xs gap-4">
      <div aria-busy={loading} className="grid h-12 content-center gap-2">
        {loading ? (
          <>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3.5 w-1/2" />
          </>
        ) : (
          <div className="text-sm">
            <p className="font-medium">Nusrat Jahan</p>
            <p className="text-muted-foreground">12 orders this year</p>
          </div>
        )}
      </div>
      <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setLoading(!loading)}>
        {loading ? 'Show content' : 'Show skeleton'}
      </Button>
    </div>
  );
}
