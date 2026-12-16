'use client';

import * as React from 'react';
import { Check, Close, DarkMode, LightMode } from 'dropx-icons/react';
import { Label } from '@/registry/dropx/ui/label';
import { Switch } from '@/registry/dropx/ui/switch';

/** Variants: Green for things that are live. glow lights up the surface around it. */
export function SwitchVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {(['brand', 'success', 'mono', 'glow'] as const).map((variant) => (
        <Label key={variant} className="flex-col gap-3">
          <Switch variant={variant} defaultChecked />
          {variant}
        </Label>
      ))}
    </div>
  );
}

/** Sizes and shapes: Small for dense settings, large for one big choice. */
export function SwitchSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Switch size="sm" aria-label="Small" defaultChecked />
      <Switch aria-label="Medium" defaultChecked />
      <Switch size="lg" aria-label="Large" defaultChecked />
      <Switch size="lg" shape="square" variant="mono" aria-label="Square" defaultChecked />
    </div>
  );
}

/** Icons in the thumb: onIcon and offIcon trade places as it moves. */
export function SwitchIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Switch size="lg" variant="mono" aria-label="Dark mode" defaultChecked onIcon={<DarkMode />} offIcon={<LightMode />} />
      <Switch size="lg" variant="success" aria-label="Shop open" onIcon={<Check />} offIcon={<Close />} />
    </div>
  );
}

/** With a description: The label is clickable, so the whole row works as the target. */
export function SwitchWithDescription() {
  return (
    <Label className="flex w-full max-w-sm items-start justify-between gap-6 rounded-xl border bg-card p-4">
      <span className="grid gap-1">
        <span>Cash on delivery</span>
        <span className="font-normal text-muted-foreground">Customers pay the rider when the parcel arrives.</span>
      </span>
      <Switch defaultChecked />
    </Label>
  );
}

/** Controlled: Keep the value in state when other parts of the page depend on it. */
export function SwitchControlled() {
  const [open, setOpen] = React.useState(true);

  return (
    <Label className="gap-3">
      <Switch checked={open} onCheckedChange={setOpen} />
      {open ? 'Shop is open' : 'Shop is closed'}
    </Label>
  );
}

/** Disabled: Works in both positions. */
export function SwitchDisabled() {
  return (
    <div className="flex gap-6">
      <Switch aria-label="Locked off" disabled />
      <Switch aria-label="Locked on" disabled defaultChecked />
    </div>
  );
}
