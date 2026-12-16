'use client';

import * as React from 'react';
import { Trash } from 'dropx-icons/react';
import { HoldButton } from '@/registry/dropx/ui/hold-button';

/** Hold to delete: A quick press does nothing but show a hint. Space and Enter work too. */
export function HoldButtonDelete() {
  const [left, setLeft] = React.useState(24);
  return (
    <div className="grid justify-items-center gap-4">
      <HoldButton size="lg" onHold={() => setLeft((now) => Math.max(0, now - 1))} doneText="Deleted">
        <Trash /> Hold to delete
      </HoldButton>
      <p className="text-sm text-muted-foreground tabular-nums">{left} products left</p>
    </div>
  );
}

/** Ring: effect="ring" runs a line around the edge and keeps the middle calm. */
export function HoldButtonRing() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <HoldButton effect="ring" tone="brand" size="lg" shape="pill">Hold to publish</HoldButton>
      <HoldButton effect="ring" tone="destructive" size="icon-lg" shape="pill" aria-label="Hold to delete" doneText="" hint={<Trash />}><Trash /></HoldButton>
    </div>
  );
}

/** Tones: tone sets the colour. duration sets the wait, in milliseconds. */
export function HoldButtonTones() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['destructive', 'brand', 'success', 'mono'] as const).map((tone) => (
        <HoldButton key={tone} tone={tone} duration={800}>{tone}</HoldButton>
      ))}
    </div>
  );
}
