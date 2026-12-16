'use client';

import * as React from 'react';
import Link from 'next/link';
import { AiSparkle, ArrowRight, Cart, Download, Heart, Pause, Play, Plus, Trash } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';

/** Variants: Use one brand or default button per view. Let the rest stay quiet. */
export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Default</Button>
      <Button variant="brand">Brand</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="tint">Tint</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="glass">Glass</Button>
      <Button variant="success">Confirm</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}

/** Real keys: key and key-brand stand on an edge and go all the way down when you press. */
export function ButtonKeys() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 pb-1">
      <Button variant="key" size="icon-lg" aria-label="Pause"><Pause /></Button>
      <Button variant="key-brand" size="lg"><Play /> Start stream</Button>
      <Button variant="key" size="lg">Stop</Button>
    </div>
  );
}

/** Light effects: sheen passes a light across on hover. beam runs one round the edge. Pick one for the main action. */
export function ButtonLight() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button variant="sheen" size="lg">Upgrade to Pro</Button>
      <Button variant="beam" size="lg"><AiSparkle /> Ask AI</Button>
    </div>
  );
}

/** Sizes: Three text sizes and two square ones for icons. An icon button needs an aria-label. */
export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" variant="outline" aria-label="Save to wishlist">
        <Heart />
      </Button>
      <Button size="icon-sm" variant="outline" aria-label="Add">
        <Plus />
      </Button>
    </div>
  );
}

/** With an icon: Put the icon before or after the text. Size and gap are handled for you. */
export function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="brand">
        <Cart /> Add to cart
      </Button>
      <Button variant="outline" className="dx-trigger">
        Next step <ArrowRight animate />
      </Button>
      <Button variant="destructive">
        <Trash /> Remove
      </Button>
    </div>
  );
}

/** Loading: The button keeps its width and can't be pressed twice. Press it to see. */
export function ButtonLoading() {
  const [loading, setLoading] = React.useState(false);

  function download() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1600);
  }

  return (
    <Button variant="brand" loading={loading} onClick={download}>
      <Download /> Download invoice
    </Button>
  );
}

/** As a link: With asChild the link gets the button's style and stays a real link. */
export function ButtonAsLink() {
  return (
    <Button asChild variant="outline">
      <Link href="/components/">
        See all components <ArrowRight />
      </Link>
    </Button>
  );
}

/** Disabled: Say nearby why it can't be pressed yet. */
export function ButtonDisabled() {
  return (
    <div className="grid justify-items-center gap-3">
      <Button disabled>Place order</Button>
      <p className="text-sm text-muted-foreground">Add a delivery address first.</p>
    </div>
  );
}

/** Pill shape: shape="pill" works with every variant and size. Icon buttons turn into circles. */
export function ButtonPill() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button shape="pill" variant="brand" size="xl">Get started <ArrowRight /></Button>
      <Button shape="pill" variant="outline" size="lg">Watch the demo</Button>
      <Button shape="pill" variant="soft" size="icon-lg" aria-label="Add to wishlist"><Heart /></Button>
    </div>
  );
}
