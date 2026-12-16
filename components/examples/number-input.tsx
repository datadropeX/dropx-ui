'use client';

import * as React from 'react';
import { Label } from '@/registry/dropx/ui/label';
import { NumberInput } from '@/registry/dropx/ui/number-input';

/** Variants: plain drops the frame, for a big number in the middle of a card. */
export function NumberInputVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <NumberInput aria-label="Inset" defaultValue={2} />
      <NumberInput aria-label="Outline" variant="outline" defaultValue={2} />
      <NumberInput aria-label="Pill" variant="pill" defaultValue={2} />
      <NumberInput aria-label="Guests" variant="plain" size="lg" defaultValue={2} min={1} />
    </div>
  );
}

/** With limits: The keys switch off at min and max. A typed number is pulled back into range. */
export function NumberInputLimits() {
  const [jars, setJars] = React.useState(1);

  return (
    <div className="grid justify-items-center gap-2">
      <Label htmlFor="jars">Jars of honey</Label>
      <NumberInput id="jars" value={jars} onValueChange={setJars} min={1} max={5} />
      <p className="text-sm text-muted-foreground">{jars === 5 ? 'That is all we have.' : `${5 - jars} more in stock`}</p>
    </div>
  );
}

/** Decimal steps: A step like 0.5 lets people type decimals too. */
export function NumberInputDecimal() {
  return <NumberInput aria-label="Weight in kilograms" defaultValue={1.5} step={0.5} min={0.5} />;
}

/** Sizes: The small one fits in a cart row. */
export function NumberInputSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <NumberInput aria-label="Small quantity" size="sm" defaultValue={2} min={0} />
      <NumberInput aria-label="Quantity" defaultValue={2} min={0} />
      <NumberInput aria-label="Large quantity" size="lg" defaultValue={2} min={0} />
      <NumberInput aria-label="Locked quantity" defaultValue={2} disabled />
    </div>
  );
}
