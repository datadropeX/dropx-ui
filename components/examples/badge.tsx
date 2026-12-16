'use client';

import * as React from 'react';
import Link from 'next/link';
import { KpiUp, Star } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';

/** Variants: Soft is the default. Keep brand for the one thing that is new. */
export function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Soft</Badge>
      <Badge variant="default">Default</Badge>
      <Badge variant="brand">Brand</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="glass">Glass</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="beam">Beam</Badge>
      <Badge variant="sheen">Sheen</Badge>
    </div>
  );
}

/** Sizes and shapes: Square corners suit version numbers and codes. */
export function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge size="sm" variant="accent">Small</Badge>
      <Badge variant="accent">Medium</Badge>
      <Badge size="lg" variant="accent">Large</Badge>
      <Badge shape="square" variant="outline">v2.4.0</Badge>
      <Badge shape="square" size="lg" variant="success-solid">Paid</Badge>
      <Badge shape="square" size="lg" variant="destructive-solid">Failed</Badge>
    </div>
  );
}

/** Filters you can remove: onRemove adds a cross with its own name for screen readers. */
export function BadgeFilters() {
  const [filters, setFilters] = React.useState(['Honey', 'Under ৳ 700', 'In stock']);

  return (
    <div className="flex min-h-8 flex-wrap items-center justify-center gap-2">
      {filters.map((filter) => (
        <Badge key={filter} size="lg" variant="outline" onRemove={() => setFilters(filters.filter((f) => f !== filter))}>
          {filter}
        </Badge>
      ))}
      {!filters.length && (
        <button type="button" className="text-sm font-medium text-brand" onClick={() => setFilters(['Honey', 'Under ৳ 700', 'In stock'])}>
          Bring them back
        </button>
      )}
    </div>
  );
}

/** Status: Colour alone is easy to miss, so the word carries the meaning. dot="pulse" is for live things. */
export function BadgeStatus() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success" dot="pulse">Rider on the way</Badge>
      <Badge variant="success" dot>Delivered</Badge>
      <Badge variant="warning" dot>Packing</Badge>
      <Badge variant="destructive" dot>Returned</Badge>
    </div>
  );
}

/** With an icon: Icons shrink to fit the badge. */
export function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success"><KpiUp /> 12.4%</Badge>
      <Badge variant="outline"><Star /> 4.9</Badge>
    </div>
  );
}

/** As a link: Use asChild when the badge goes somewhere. */
export function BadgeAsLink() {
  return (
    <Badge asChild variant="accent">
      <Link href="/blocks/">28 blocks</Link>
    </Badge>
  );
}
