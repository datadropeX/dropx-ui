'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight, CashOnDelivery, ChartLine, CreditCard, DeliveryTruck, Inventory, OrderList, UsersGroup, type DropXIcon,
} from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Button } from '@/registry/dropx/ui/button';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { cn } from '@/registry/dropx/lib/utils';

type Order = {
  id: string;
  name: string;
  area: string;
  items: { name: string; price: number }[];
  payment: 'Card' | 'Cash on delivery';
  status: 'New' | 'Packed' | 'On the way';
};

type HeroProductProps = {
  className?: string;
  title?: string;
  text?: string;
  orders?: Order[];
  onStart?: () => void;
  onDemo?: () => void;
};

const defaultOrders: Order[] = [
  { id: '1042', name: 'Nora Jensen', area: 'Shoreditch, London', items: [{ name: 'Canvas tote', price: 38 }, { name: 'Gift wrap', price: 2 }], payment: 'Card', status: 'New' },
  { id: '1041', name: 'Ryan Hayes', area: 'Camden, London', items: [{ name: 'Linen shirt, L', price: 74 }], payment: 'Cash on delivery', status: 'New' },
  { id: '1040', name: 'Sofia Keller', area: 'Kreuzberg, Berlin', items: [{ name: 'Desk lamp', price: 96 }, { name: 'Bulb', price: 7 }], payment: 'Card', status: 'Packed' },
  { id: '1039', name: 'Theo Adams', area: 'Le Marais, Paris', items: [{ name: 'Canvas tote', price: 38 }], payment: 'Cash on delivery', status: 'On the way' },
  { id: '1038', name: 'Maya Alvarez', area: 'Gracia, Barcelona', items: [{ name: 'Linen shirt, M', price: 74 }, { name: 'Canvas tote', price: 38 }], payment: 'Card', status: 'On the way' },
];

const menu: [DropXIcon, string][] = [[OrderList, 'Orders'], [Inventory, 'Stock'], [UsersGroup, 'Customers'], [ChartLine, 'Reports']];
/** One colour family. The dot fills up as the order moves on. */
const dot = { New: 'bg-brand', Packed: 'bg-brand/50', 'On the way': 'bg-muted-foreground/40' } as const;
const total = (order: Order) => order.items.reduce((sum, item) => sum + item.price, 0);

/** Change the icon and the locale here for another currency. */
function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">${amount.toLocaleString('en-US')}</span>;
}

/** A hero that shows the product itself: a small order screen that visitors can click through. */
export function HeroProduct({
  className,
  title = 'Every order in one place, from the first message to the doorstep.',
  text = 'Shopfront collects your Facebook, website and counter sales, takes the payment and books the courier.',
  orders = defaultOrders,
  onStart,
  onDemo,
}: HeroProductProps) {
  const uid = React.useId();
  const [picked, setPicked] = React.useState(orders[0].id);
  const order = orders.find((item) => item.id === picked) ?? orders[0];
  return (
    <section className={cn('bg-background px-6 pt-16 pb-20 sm:pt-24', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.45fr_1fr] lg:items-end">
          <TextReveal as="h1" variant="mask" className="text-4xl leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">{title}</TextReveal>
          <Enter delay={0.25}>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">{text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" variant="brand" onClick={onStart}>Start free <ArrowRight /></Button>
              <Button size="lg" variant="outline" onClick={onDemo}>Book a demo</Button>
            </div>
          </Enter>
        </div>

        <Enter from="depth" delay={0.3} duration={1.1} className="relative isolate mt-14 rounded-3xl p-2.5 sm:p-7">
          <MeshGradient palette="iris" />
          <div className="grid overflow-hidden rounded-2xl border bg-card lg:h-[472px] lg:grid-cols-[176px_1fr_290px]">
            <nav aria-label="Example menu" className="hidden flex-col gap-0.5 border-r p-3 lg:flex">
              {menu.map(([Icon, label]) => (
                <span key={label} className={cn('flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm', label === 'Orders' ? 'bg-accent font-medium text-accent-foreground' : 'text-muted-foreground')}>
                  <Icon size={17} /> {label}
                  {label === 'Orders' && <span className="ml-auto text-xs tabular-nums">12</span>}
                </span>
              ))}
            </nav>

            <div className="min-w-0">
              <div className="flex h-14 items-center justify-between border-b px-5">
                <p className="font-medium">Orders today</p>
                <span className="text-sm text-muted-foreground tabular-nums">12 open</span>
              </div>
              <ul>
                {orders.map((item, i) => (
                  <Enter as="li" key={item.id} from="left" index={i} delay={0.75}>
                    <button
                      type="button"
                      aria-pressed={item.id === order.id}
                      onClick={() => setPicked(item.id)}
                      className={cn('relative isolate flex w-full items-center gap-3.5 border-b px-5 py-4 text-left text-sm outline-none transition-colors focus-visible:bg-muted', item.id !== order.id && 'hover:bg-muted/60')}
                    >
                      {item.id === order.id && <motion.span aria-hidden layoutId={`${uid}-row`} className="absolute inset-0 -z-10 border-l-2 border-brand bg-brand/6" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                      <Avatar size="sm" ring="none" className="hidden sm:flex"><AvatarFallback name={item.name} /></Avatar>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{item.name}</span>
                        <span className="block truncate text-muted-foreground">{item.area}</span>
                      </span>
                      <span className="flex items-center gap-2 text-muted-foreground sm:w-28"><span className={cn('size-1.5 rounded-full', dot[item.status])} />{item.status}</span>
                      <span className="w-16 text-right font-medium"><Money amount={total(item)} /></span>
                    </button>
                  </Enter>
                ))}
              </ul>
            </div>

            <div className="border-t p-5 lg:border-t-0 lg:border-l">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={order.id} className="flex h-full flex-col text-sm" initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}>
                  <p className="text-muted-foreground">Order #{order.id}</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight">{order.name}</p>
                  <ul className="mt-5 grid gap-2.5 border-y py-4">
                    {order.items.map((item) => (
                      <li key={item.name} className="flex justify-between gap-3"><span>{item.name}</span><Money amount={item.price} /></li>
                    ))}
                    <li className="flex justify-between gap-3 font-semibold"><span>Total</span><Money amount={total(order)} /></li>
                  </ul>
                  <p className="mt-4 flex items-center gap-2.5">{order.payment === 'Card' ? <CreditCard size={17} /> : <CashOnDelivery size={17} />} {order.payment === 'Card' ? 'Paid by card' : 'Collect cash at the door'}</p>
                  <p className="mt-2.5 flex items-center gap-2.5"><DeliveryTruck size={17} /> {order.area}</p>
                  <div className="mt-6 grid lg:mt-auto">
                    <Button tabIndex={-1}>{order.status === 'New' ? 'Pack order' : order.status === 'Packed' ? 'Book courier' : 'Track parcel'}</Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Enter>
      </div>
    </section>
  );
}
