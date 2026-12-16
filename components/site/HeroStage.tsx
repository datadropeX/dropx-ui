'use client';

import { DeliveryTruck, KpiUp, Notification, PaymentSuccess } from 'dropx-icons/react';
import { TiltCard, TiltLayer } from '@/registry/dropx/ui/tilt-card';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Switch } from '@/registry/dropx/ui/switch';

const bars = [34, 48, 40, 62, 55, 78, 64, 88, 72, 96, 84, 100];
const orders = [
  ['Nusrat J.', 'Organic honey, 2 jars', '৳ 1,250', 'Paid'],
  ['Rafiq H.', 'Mustard oil, 5 L', '৳ 1,180', 'Packing'],
];

export function HeroStage() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] pt-6 pb-8">
      <div aria-hidden className="absolute inset-x-6 bottom-0 h-24 rounded-full bg-brand/25 blur-3xl" />
      <TiltCard maxTilt={9} hoverScale={1.015} className="rounded-[28px] bg-[linear-gradient(160deg,var(--card)_30%,var(--muted))] p-6 pb-10">
        <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[28px]">
          <div className="absolute -top-24 -right-20 size-72 rounded-full dx-brand-gradient opacity-20 blur-3xl" />
        </div>
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Store revenue, December</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight">৳ 12,48,900</p>
          </div>
          <Badge variant="success" className="mt-4">
            <KpiUp /> 18.2%
          </Badge>
        </div>
        <div className="relative mt-6 flex h-36 items-end gap-2">
          {bars.map((h, i) => (
            <span key={i} className="flex-1 rounded-t-lg dx-brand-gradient" style={{ height: `${h}%`, opacity: 0.3 + i * 0.06 }} />
          ))}
        </div>
        <div className="relative mt-5 grid gap-2">
          {orders.map(([name, item, amount, status]) => (
            <div key={name} className="flex items-center gap-3 rounded-2xl bg-card px-4 py-[9px] shadow-dx-1">
              <span className="grid size-8 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
                {name[0]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{name}</p>
                <p className="truncate text-xs text-muted-foreground">{item}</p>
              </div>
              <span className="text-sm font-medium">{amount}</span>
              <Badge variant={status === 'Paid' ? 'success' : 'warning'} dot>
                {status}
              </Badge>
            </div>
          ))}
          <label className="flex items-center justify-between rounded-2xl bg-card px-4 py-3 text-sm font-medium shadow-dx-1">
            Auto payouts
            <Switch defaultChecked />
          </label>
        </div>

        <TiltLayer depth={70} className="absolute top-28 -left-12">
          <div className="flex items-center gap-3 rounded-2xl dx-glass border px-4 py-3 shadow-dx-3">
            <span className="grid size-9 place-items-center rounded-xl dx-brand-gradient text-white shadow-dx-brand">
              <PaymentSuccess size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold">Payment received</p>
              <p className="text-xs text-muted-foreground">৳ 2,450 via bKash</p>
            </div>
          </div>
        </TiltLayer>
        <TiltLayer depth={50} className="absolute -top-6 right-8">
          <div className="flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-medium shadow-dx-2">
            <DeliveryTruck size={18} /> Out for delivery
          </div>
        </TiltLayer>
        <TiltLayer depth={90} className="absolute -bottom-5 left-1/2 -translate-x-1/2">
          <Button variant="brand">
            <Notification /> Notify customers
          </Button>
        </TiltLayer>
      </TiltCard>
    </div>
  );
}
