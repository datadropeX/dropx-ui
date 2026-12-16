'use client';

import { Button } from '@/registry/dropx/ui/button';
import { Spotlight } from '@/registry/dropx/ui/spotlight';

/** Light up a grid: The lines glow near the pointer. Without one, the light wanders by itself. */
export function SpotlightGrid() {
  return (
    <Spotlight variant="grid" strength={0.7} className="w-full rounded-2xl border bg-card px-6 py-16 text-center">
      <h3 className="text-3xl font-semibold tracking-tight">Stock you can see</h3>
      <p className="mx-auto mt-3 max-w-sm text-muted-foreground">Every shelf in every branch, counted as it sells.</p>
      <Button className="mt-6">See a live count</Button>
    </Spotlight>
  );
}

/** Variants: soft is the calmest. stage hangs a lamp from the top. */
export function SpotlightVariants() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      {(['soft', 'dots', 'stage'] as const).map((variant) => (
        <Spotlight key={variant} variant={variant} size={260} className="grid h-56 place-items-center rounded-2xl border bg-card font-medium">
          {variant}
        </Spotlight>
      ))}
    </div>
  );
}

/** Your colour: color takes any CSS colour. strength goes from 0 to 1. */
export function SpotlightColour() {
  return (
    <Spotlight variant="stage" color="#ffb454" strength={0.9} size={420} className="grid h-72 w-full place-items-end justify-center rounded-2xl bg-[#14110c] pb-10 text-center text-white">
      <div>
        <p className="text-3xl font-semibold tracking-tight">Opening night</p>
        <p className="mt-2 text-white/70">18 December, Gulshan 2</p>
      </div>
    </Spotlight>
  );
}
