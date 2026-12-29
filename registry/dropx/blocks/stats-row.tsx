import * as React from 'react';
import { CourierHub, OrderList, SameDayDelivery, Store, type DropXIcon } from 'dropx-icons/react';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type Stat = { value: number; suffix?: string; label: string; text: string; icon: DropXIcon };

type StatsRowProps = { className?: string; title?: string; stats?: Stat[] };

const defaultStats: Stat[] = [
  { value: 2400, label: 'Shops', text: 'In 30 countries', icon: Store },
  { value: 3.8, suffix: ' million', label: 'Orders a year', text: 'Busiest in the week before Christmas', icon: OrderList },
  { value: 94, suffix: '%', label: 'Delivered first try', text: 'Addresses are checked before pickup', icon: CourierHub },
  { value: 26, suffix: ' hours', label: 'Order to doorstep', text: 'Average inside the city', icon: SameDayDelivery },
];

/** Four numbers that roll up when they come into view, each with the fact behind it. */
export function StatsRow({ className, title = 'What a year of Shopfront looks like', stats = defaultStats }: StatsRowProps) {
  return (
    <section className={cn('bg-background px-6 py-16 sm:py-20', className)}>
      <div className="mx-auto max-w-6xl">
        <TextReveal as="h2" variant="mask" className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</TextReveal>
        <dl className="mt-8 grid gap-x-8 border-t sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, suffix, label, text, icon: Icon }, i) => (
            <Enter key={label} index={i} stagger={0.12} className="flex flex-col border-b py-7 lg:border-b-0">
              <dt className="order-2 mt-3 flex items-center gap-2 font-medium"><Icon size={18} /> {label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl"><RollingNumber value={value} from={0} locale="en-US" suffix={suffix} /></dd>
              <dd className="order-3 mt-1 text-sm text-muted-foreground">{text}</dd>
            </Enter>
          ))}
        </dl>
      </div>
    </section>
  );
}
