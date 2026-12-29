'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bag, CategoryElectronics, CategoryFashion, ChartBar, Check, DeliveryTruck, Inventory, OrderList, Package, type DropXIcon } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Progress } from '@/registry/dropx/ui/progress';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { cn } from '@/registry/dropx/lib/utils';

type Feature = { id: string; title: string; text: string; icon: DropXIcon; screen: React.ReactNode };

type FeatureTabsProps = { className?: string; title?: string; features?: Feature[] };

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">${amount.toLocaleString('en-US')}</span>;
}

const row = 'flex items-center gap-3 border-b px-5 py-4 last:border-0';

function OrdersScreen() {
  const orders = [['Nora Jensen', '2 items', 79, 'Paid'], ['Ryan Hayes', '1 item', 74, 'Cash'], ['Sofia Keller', '3 items', 103, 'Paid'], ['Theo Adams', '1 item', 38, 'Paid']] as const;
  return orders.map(([name, items, amount, paid], i) => (
    <Enter key={name} from="left" index={i} duration={0.5} className={row}>
      <span className="min-w-0 flex-1"><span className="block truncate font-medium">{name}</span><span className="text-muted-foreground">{items}</span></span>
      <Badge variant={paid === 'Paid' ? 'success' : 'soft'}>{paid}</Badge>
      <span className="w-16 text-right font-medium"><Money amount={amount} /></span>
      <Button size="sm" variant="outline" className="hidden sm:inline-flex"><Package /> Pack</Button>
    </Enter>
  ));
}

function StockScreen() {
  const products: [string, number, DropXIcon][] = [['Canvas tote', 8, Bag], ['Linen shirt', 46, CategoryFashion], ['Desk lamp', 72, CategoryElectronics], ['Travel bag', 91, Bag]];
  return products.map(([name, left, Icon], i) => (
    <Enter key={name} from="left" index={i} duration={0.5} className={row}>
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted"><Icon size={20} /></span>
      <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
      <Progress value={left} size="sm" variant={left < 20 ? 'warning' : 'mono'} aria-label={`${name} stock`} className="w-24 sm:w-44" />
      <span className="w-14 text-right text-muted-foreground tabular-nums">{left} left</span>
    </Enter>
  ));
}

function DeliveryScreen() {
  const steps = [['Picked up from your shop', '10:20 AM'], ['Sorted in East London', '1:05 PM'], ['With the rider', '3:40 PM'], ['Delivered', 'Before 6 PM']];
  return (
    <ol className="p-5 sm:p-8">
      {steps.map(([title, time], i) => (
        <li key={title} className="relative flex gap-4 pb-8 last:pb-0">
          {i < 3 && <span aria-hidden className="absolute top-7 bottom-0 left-[13px] w-0.5 bg-border">{i < 2 && <motion.span className="block h-full origin-top bg-foreground" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.35, delay: 0.15 + i * 0.3 }} />}</span>}
          <Enter as="span" from="pop" index={i} stagger={0.3} className={cn('relative grid size-7 shrink-0 place-items-center rounded-full', i < 3 ? 'bg-primary text-primary-foreground' : 'border-2 bg-card')}>{i < 2 ? <Check size={15} strokeWidth={2.5} /> : i === 2 && <DeliveryTruck size={15} />}</Enter>
          <span className="flex flex-1 justify-between gap-4 pt-0.5"><span className={cn('font-medium', i === 3 && 'text-muted-foreground')}>{title}</span><span className="text-muted-foreground">{time}</span></span>
        </li>
      ))}
    </ol>
  );
}

function ReportScreen() {
  const products: [string, number, number][] = [['Linen shirt', 1928, 100], ['Desk lamp', 1456, 76], ['Canvas tote', 874, 45], ['Travel bag', 504, 26]];
  return (
    <div className="grid gap-5 p-5 sm:p-8">
      <div><p className="text-muted-foreground">Profit in November</p><p className="mt-1 text-3xl font-semibold tracking-tight"><Money amount={4762} /></p></div>
      {products.map(([name, amount, share], i) => (
        <div key={name} className="grid gap-2">
          <p className="flex justify-between"><span className="font-medium">{name}</span><Money amount={amount} /></p>
          <span className="h-2 overflow-hidden rounded-full bg-muted"><motion.span className="block h-full rounded-full bg-brand" initial={{ width: 0 }} animate={{ width: `${share}%` }} transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }} /></span>
        </div>
      ))}
    </div>
  );
}

const defaultFeatures: Feature[] = [
  { id: 'orders', title: 'Orders', text: 'Accept, pack and hand over from one list.', icon: OrderList, screen: <OrdersScreen /> },
  { id: 'stock', title: 'Stock', text: 'Counts go down by themselves when you sell.', icon: Inventory, screen: <StockScreen /> },
  { id: 'delivery', title: 'Delivery', text: 'You and the customer see the same steps.', icon: DeliveryTruck, screen: <DeliveryScreen /> },
  { id: 'reports', title: 'Reports', text: 'Find out which products earn the most.', icon: ChartBar, screen: <ReportScreen /> },
];

/** Four features across the top, with the real screen for the one you pick. */
export function FeatureTabs({ className, title = 'One screen for each part of the day', features = defaultFeatures }: FeatureTabsProps) {
  const [active, setActive] = React.useState(features[0].id);
  const id = React.useId();
  const current = features.find((feature) => feature.id === active) ?? features[0];

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = features[(features.indexOf(current) + step + features.length) % features.length];
    setActive(next.id);
    document.getElementById(`${id}-${next.id}`)?.focus();
  }

  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto max-w-6xl">
        <TextReveal as="h2" variant="mask" className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</TextReveal>
        <div role="tablist" aria-label={title} onKeyDown={onKeyDown} className="mt-10 grid grid-cols-2 lg:grid-cols-4">
          {features.map(({ id: key, title: label, text, icon: Icon }) => {
            const on = key === current.id;
            return (
              <button
                key={key}
                id={`${id}-${key}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`${id}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(key)}
                className={cn('relative flex flex-col justify-start border-t-2 py-5 pr-5 text-left outline-none transition-colors focus-visible:bg-muted', on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}
              >
                {on && <motion.span layoutId={`${id}-line`} className="absolute inset-x-0 -top-0.5 h-0.5 bg-foreground" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
                <span className="flex items-center gap-2 font-semibold"><Icon size={19} /> {label}</span>
                <span className="mt-1.5 hidden text-sm leading-relaxed text-muted-foreground sm:block">{text}</span>
              </button>
            );
          })}
        </div>
        <Enter from="depth" className="relative isolate rounded-3xl p-3 sm:p-8 lg:px-28 lg:py-12">
          <MeshGradient palette="tide" />
          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${current.id}`} className="min-h-[330px] overflow-hidden rounded-xl border bg-card text-sm">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }}>{current.screen}</motion.div>
            </AnimatePresence>
          </div>
        </Enter>
      </div>
    </section>
  );
}
