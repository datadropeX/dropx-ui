'use client';

import { Button } from '@/registry/dropx/ui/button';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';

/** Palettes: Each has its own colours for light and dark. */
export function MeshGradientPalettes() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      {(['iris', 'dawn', 'tide', 'ink'] as const).map((palette) => (
        <div key={palette} className="relative isolate flex h-36 items-end rounded-xl p-4 font-medium">
          <MeshGradient palette={palette} />
          {palette}
        </div>
      ))}
    </div>
  );
}

/** Behind glass: Put a dx-glass panel on top and the colours show through. */
export function MeshGradientGlass() {
  return (
    <div className="relative isolate grid w-full max-w-2xl place-items-center rounded-2xl p-10 sm:p-16">
      <MeshGradient palette="tide" />
      <div className="dx-glass [--muted-foreground:color-mix(in_oklab,var(--foreground)_78%,transparent)] grid w-full max-w-xs justify-items-start gap-4 rounded-2xl border p-6">
        <p className="text-xl font-semibold tracking-tight">Your table is held</p>
        <p className="text-sm text-muted-foreground">Friday at 7:30 PM, for four people.</p>
        <Button>Add to calendar</Button>
      </div>
    </div>
  );
}

/** Your own colours: Two to six hex values. They stay the same in both themes, so set the text colour too. */
export function MeshGradientColors() {
  return (
    <div className="relative isolate grid h-48 w-full max-w-2xl place-items-center rounded-2xl text-2xl font-semibold text-white">
      <MeshGradient colors={['#1d2b16', '#4d7a2e', '#a8842c', '#23563f']} speed={0.6} />
      Grown on the hill
    </div>
  );
}
