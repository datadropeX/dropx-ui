'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';

/** Up and down: Digits roll the way the number goes. tint colours the change for a moment. */
export function RollingNumberSales() {
  const [total, setTotal] = React.useState(128490);
  return (
    <div className="grid justify-items-center gap-6">
      <RollingNumber value={total} prefix="৳ " tint className="text-5xl font-semibold tracking-tight" />
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setTotal(total - 2750)}>Refund</Button>
        <Button onClick={() => setTotal(total + 3220)}>New sale</Button>
      </div>
    </div>
  );
}

/** Counts up on screen: from is where it starts when people first see it. */
export function RollingNumberStats() {
  return (
    <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-center">
      <div><RollingNumber from={0} value={1840} className="text-4xl font-semibold" /><p className="text-sm text-muted-foreground">Parcels today</p></div>
      <div><RollingNumber from={0} value={0.982} format={{ style: 'percent', minimumFractionDigits: 1 }} className="text-4xl font-semibold" /><p className="text-sm text-muted-foreground">On time</p></div>
    </div>
  );
}

/** A countdown in Bangla: locale sets the digits. tiles puts each one on its own card. */
export function RollingNumberCountdown() {
  const [left, setLeft] = React.useState(59);
  React.useEffect(() => {
    const timer = setInterval(() => setLeft((now) => (now === 0 ? 59 : now - 1)), 1000);
    return () => clearInterval(timer);
  }, []);
  return <RollingNumber variant="tiles" locale="bn-BD" value={left} format={{ minimumIntegerDigits: 2 }} suffix=" সেকেন্ড" className="text-4xl font-semibold" />;
}
