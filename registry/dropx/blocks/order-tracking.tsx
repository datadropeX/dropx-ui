'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Bag, CashOnDelivery, CategoryFashion, Check, Copy, CourierHub, DeliveryAddress, DeliveryRider, Package, ParcelHandover, PaymentSuccess, Phone, type DropXIcon } from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type Step = { title: string; note: string; time: string; icon: DropXIcon };
type Line = { name: string; note: string; price: number; icon: DropXIcon };

type OrderTrackingProps = {
  className?: string;
  order?: string;
  title?: string;
  steps?: Step[];
  /** The step the parcel is at now, counted from 0. */
  current?: number;
  lines?: Line[];
  rider?: { name: string; note: string; phone: string };
  address?: string;
};

const defaultSteps: Step[] = [
  { title: 'We got your order', note: 'Cash on delivery', time: '10:12 AM', icon: PaymentSuccess },
  { title: 'Packed', note: 'One parcel, 1.2 kg', time: '11:40 AM', icon: Package },
  { title: 'Left the sorting hub', note: 'East London', time: '1:25 PM', icon: CourierHub },
  { title: 'On the way to you', note: 'Three stops before yours', time: '2:05 PM', icon: DeliveryRider },
  { title: 'At your door', note: 'Keep the cash ready', time: 'By 5 PM', icon: ParcelHandover },
];

const defaultLines: Line[] = [
  { name: 'Canvas tote', note: 'Sand, medium', price: 38, icon: Bag },
  { name: 'Linen shirt', note: 'White, L', price: 74, icon: CategoryFashion },
];

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">${amount.toLocaleString('en-US')}</span>;
}

/** Where a parcel is now, who carries it, and what is inside. */
export function OrderTracking({
  className,
  order = '1042',
  title = 'Arrives today before 5 PM',
  steps = defaultSteps,
  current = 3,
  lines = defaultLines,
  rider = { name: 'Kai Morgan', note: 'Your rider, on a red bicycle', phone: '+442079460123' },
  address = '12 Mill Road, Shoreditch, London',
}: OrderTrackingProps) {
  const [copied, setCopied] = React.useState(false);
  const total = lines.reduce((sum, line) => sum + line.price, 0);

  async function copy() {
    await navigator.clipboard?.writeText(order);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section className={cn('overflow-x-clip bg-background px-4 py-10 sm:px-6 sm:py-14', className)}>
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <button type="button" onClick={copy} className="-ml-2 flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">Order #{order} {copied ? <Check size={15} /> : <Copy size={15} />}<span role="status" className="sr-only">{copied && 'Copied'}</span></button>
            <TextReveal as="h1" variant="mask" className="mt-1.5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</TextReveal>
          </div>
          <Badge variant="success" size="lg" dot="pulse">On the way</Badge>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <ol className="rounded-3xl border bg-card p-6 sm:p-8">
            {steps.map(({ title: name, note, time, icon: Icon }, i) => {
              const done = i < current;
              const now = i === current;
              return (
                <li key={name} aria-current={now ? 'step' : undefined} className="relative flex gap-4 pb-9 last:pb-0">
                  {i < steps.length - 1 && (
                    <span aria-hidden className="absolute top-10 bottom-0 left-[19px] w-0.5 bg-border">
                      {done && <motion.span className="block h-full origin-top bg-foreground" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.22, ease: 'easeOut' }} />}
                    </span>
                  )}
                  <Enter as="span" from="pop" index={i} stagger={0.22} className={cn('relative grid size-10 shrink-0 place-items-center rounded-full', done && 'bg-primary text-primary-foreground', now && 'bg-brand text-brand-foreground', !done && !now && 'border bg-card text-muted-foreground')}>
                    {done ? <Check size={19} strokeWidth={2.2} /> : <Icon size={20} className={cn(now && 'animate-dx-float')} />}
                  </Enter>
                  <span className="flex min-w-0 flex-1 justify-between gap-4">
                    <span><span className={cn('block font-medium', !done && !now && 'text-muted-foreground')}>{name}</span><span className="text-sm text-muted-foreground">{note}</span></span>
                    <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{time}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="grid content-start gap-4">
            <Enter from="right" delay={0.2} className="flex items-center gap-3.5 rounded-3xl bg-muted p-5">
              <Avatar size="lg" ring="none"><AvatarFallback name={rider.name} /></Avatar>
              <div className="min-w-0 flex-1"><p className="font-medium">{rider.name}</p><p className="text-sm text-muted-foreground">{rider.note}</p></div>
              <Button asChild size="icon-lg" shape="pill"><a href={`tel:${rider.phone}`} aria-label={`Call ${rider.name}`}><Phone /></a></Button>
            </Enter>
            <Enter from="right" delay={0.32} className="rounded-3xl border bg-card p-5 sm:p-6">
              <ul className="grid gap-4">
                {lines.map(({ name, note, price, icon: Icon }) => (
                  <li key={name} className="flex items-center gap-3.5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-muted"><Icon size={24} strokeWidth={1.3} /></span>
                    <span className="min-w-0 flex-1"><span className="block truncate font-medium">{name}</span><span className="text-sm text-muted-foreground">{note}</span></span>
                    <Money amount={price} />
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid gap-3.5 border-t pt-5 text-[15px]">
                <p className="flex items-center gap-3"><CashOnDelivery size={20} /><span className="flex-1">Cash to pay</span><span className="font-semibold"><Money amount={total} /></span></p>
                <p className="flex items-start gap-3"><DeliveryAddress size={20} className="mt-0.5 shrink-0" />{address}</p>
              </div>
            </Enter>
            <div className="grid grid-cols-2 gap-2"><Button variant="outline">Change the time</Button><Button variant="outline">Get help</Button></div>
          </div>
        </div>
      </div>
    </section>
  );
}
