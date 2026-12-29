'use client';

import * as React from 'react';
import { Cart, DeliveryTruck, Package, Star } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Enter } from '@/registry/dropx/ui/enter';

const steps = [[Cart, 'Ordered'], [Package, 'Packed'], [DeliveryTruck, 'On the way'], [Star, 'Rated']] as const;

/** Siblings: Give each one its index and they follow one another. */
export function EnterSiblings() {
  const [round, setRound] = React.useState(0);
  return (
    <div className="grid justify-items-center gap-6">
      <ul key={round} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {steps.map(([Icon, label], i) => (
          <Enter as="li" key={label} from="depth" index={i} stagger={0.12} className="grid w-28 justify-items-center gap-3 rounded-xl border bg-card py-6 text-sm font-medium"><Icon size={24} /> {label}</Enter>
        ))}
      </ul>
      <Button variant="outline" size="sm" onClick={() => setRound(round + 1)}>Play again</Button>
    </div>
  );
}

/** Directions: Press one to see it. */
export function EnterDirections() {
  const [from, setFrom] = React.useState<'below' | 'left' | 'right' | 'depth' | 'open' | 'pop'>('open');
  return (
    <div className="grid justify-items-center gap-8">
      <Enter key={from} from={from} className="grid h-36 w-64 place-items-center rounded-xl bg-primary text-lg font-semibold text-primary-foreground">from=&quot;{from}&quot;</Enter>
      <div className="flex flex-wrap justify-center gap-2">
        {(['below', 'left', 'right', 'depth', 'open', 'pop'] as const).map((name) => (
          <Button key={name} size="sm" variant={name === from ? 'default' : 'soft'} onClick={() => setFrom(name)}>{name}</Button>
        ))}
      </div>
    </div>
  );
}
