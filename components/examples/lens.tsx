'use client';

import { Barcode, ShieldCheck } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dropx/ui/card';
import { Lens } from '@/registry/dropx/ui/lens';
import { Progress } from '@/registry/dropx/ui/progress';

/** Read the small print: Move over the label. zoom sets how much bigger it gets. */
export function LensLabel() {
  return (
    <Lens zoom={2.6} size={180} className="w-full max-w-sm bg-[#f7e7b4] text-[#3d2a08] shadow-dx-3">
      <div className="grid gap-5 p-7">
        <div className="flex items-start justify-between">
          <p className="text-3xl leading-none font-semibold">Sundarban<br />Honey</p>
          <ShieldCheck size={30} variant="duotone" />
        </div>
        <p className="text-[7px] leading-[11px]">
          Raw honey from the mangrove forest, filtered once and never heated. It may turn solid in winter. Stand the jar in warm water for ten minutes and it flows again. Do not give honey to a child under one year.
        </p>
        <div className="flex items-end justify-between border-t border-[#3d2a08]/25 pt-4 text-[7px] leading-[11px]">
          <p>Net 500 g. Batch 1042-B<br />Packed 12 Nov 2026. Best before Nov 2028</p>
          <Barcode size={34} />
        </div>
      </div>
    </Lens>
  );
}

/** Variants: glass has a rim that catches light. ring, bezel and plain are quieter. Each one is fixed in place here. */
export function LensVariants() {
  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-4">
      {(['glass', 'ring', 'bezel', 'plain'] as const).map((variant) => (
        <Lens key={variant} variant={variant} size={104} zoom={1.6} position={{ x: 50, y: 50 }} className="grid h-36 place-items-center border bg-card">
          <p className="grid h-36 place-items-center text-xl font-semibold">{variant}</p>
        </Lens>
      ))}
    </div>
  );
}

/** Over live components: The lens works on anything, not only photos. */
export function LensComponents() {
  return (
    <Lens zoom={1.8} shape="square" size={170} className="w-full max-w-sm">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>London warehouse</CardTitle>
            <Badge variant="success" dot="pulse">Open</Badge>
          </div>
          <CardDescription>1,840 parcels today</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-xs">
          <Progress value={72} aria-label="Packed" />
          <p className="flex justify-between"><span>Packed</span><span className="tabular-nums">1,325</span></p>
          <Progress value={41} variant="success" aria-label="Sent" />
          <p className="flex justify-between"><span>Sent</span><span className="tabular-nums">754</span></p>
        </CardContent>
      </Card>
    </Lens>
  );
}
