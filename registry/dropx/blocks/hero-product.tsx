'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight, CashOnDelivery, ChartLine, DeliveryTruck, Inbox, Inventory, MobilePayment, OrderList, Package, Phone, Search, Settings, TakaSign, UsersGroup, type DropXIcon,
} from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { cn } from '@/registry/dropx/lib/utils';

type Order = {
  id: string;
  name: string;
  area: string;
  items: { name: string; price: number }[];
  payment: 'bKash' | 'Cash on delivery';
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
  { id: '1042', name: 'Nusrat Jahan', area: 'Dhanmondi, Dhaka', items: [{ name: 'Canvas tote', price: 950 }, { name: 'Gift wrap', price: 60 }], payment: 'bKash', status: 'New' },
  { id: '1041', name: 'Rafiq Hasan', area: 'Uttara, Dhaka', items: [{ name: 'Linen shirt, L', price: 1850 }], payment: 'Cash on delivery', status: 'New' },
  { id: '1040', name: 'Sadia Karim', area: 'Agrabad, Chattogram', items: [{ name: 'Desk lamp', price: 2400 }, { name: 'Bulb', price: 180 }], payment: 'bKash', status: 'Packed' },
  { id: '1039', name: 'Tanvir Ahmed', area: 'Zindabazar, Sylhet', items: [{ name: 'Canvas tote', price: 950 }], payment: 'Cash on delivery', status: 'On the way' },
  { id: '1038', name: 'Mitu Akter', area: 'Khalishpur, Khulna', items: [{ name: 'Linen shirt, M', price: 1850 }, { name: 'Canvas tote', price: 950 }], payment: 'bKash', status: 'On the way' },
];

const menu: [DropXIcon, string][] = [[Inbox, 'Inbox'], [OrderList, 'Orders'], [Inventory, 'Stock'], [DeliveryTruck, 'Delivery'], [UsersGroup, 'Customers'], [ChartLine, 'Reports'], [Settings, 'Settings']];
const tone = { New: 'accent', Packed: 'warning', 'On the way': 'success' } as const;
const total = (order: Order) => order.items.reduce((sum, item) => sum + item.price, 0);

/** Change the icon and the locale here for another currency. */
function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums"><TakaSign className="mx-[-0.1em] inline size-[1.1em] align-[-0.2em]" strokeWidth={2} />{amount.toLocaleString('en-IN')}</span>;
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
  const [picked, setPicked] = React.useState(orders[0].id);
  const order = orders.find((item) => item.id === picked) ?? orders[0];
  return (
    <section className={cn('bg-background px-6 pt-16 pb-20 sm:pt-24', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.45fr_1fr] lg:items-end">
          <h1 className="text-4xl leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">{title}</h1>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">{text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" onClick={onStart}>Start free <ArrowRight /></Button>
              <Button size="lg" variant="outline" onClick={onDemo}>Book a demo</Button>
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-[1.75rem] bg-muted p-2 sm:p-3">
          <div className="grid overflow-hidden rounded-2xl border bg-card lg:h-[460px] lg:grid-cols-[190px_1fr_300px]">
            <nav aria-label="Example menu" className="hidden flex-col gap-0.5 border-r p-3 lg:flex">
              {menu.map(([Icon, label]) => (
                <span key={label} className={cn('flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm', label === 'Orders' ? 'bg-muted font-medium' : 'text-muted-foreground')}>
                  <Icon size={17} /> {label}
                  {label === 'Orders' && <span className="ml-auto text-xs tabular-nums">12</span>}
                </span>
              ))}
            </nav>

            <div className="min-w-0">
              <div className="flex h-14 items-center justify-between border-b px-4">
                <p className="font-medium">Orders today</p>
                <span className="text-muted-foreground"><Search size={17} /></span>
              </div>
              <ul>
                {orders.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={item.id === order.id}
                      onClick={() => setPicked(item.id)}
                      className={cn('flex w-full items-center gap-3 border-b px-4 py-3.5 text-left text-sm outline-none transition-colors focus-visible:bg-muted', item.id === order.id ? 'bg-muted' : 'hover:bg-muted/60')}
                    >
                      <Avatar size="sm" ring="none" className="hidden sm:flex"><AvatarFallback name={item.name} /></Avatar>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{item.name}</span>
                        <span className="block truncate text-muted-foreground">{item.area}</span>
                      </span>
                      <Badge variant={tone[item.status]}>{item.status}</Badge>
                      <span className="w-16 text-right font-medium"><Money amount={total(item)} /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t p-5 lg:border-t-0 lg:border-l">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={order.id} className="flex h-full flex-col text-sm" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                  <p className="text-muted-foreground">Order #{order.id}</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight">{order.name}</p>
                  <ul className="mt-5 grid gap-2.5 border-y py-4">
                    {order.items.map((item) => (
                      <li key={item.name} className="flex justify-between gap-3"><span>{item.name}</span><Money amount={item.price} /></li>
                    ))}
                    <li className="flex justify-between gap-3 font-semibold"><span>Total</span><Money amount={total(order)} /></li>
                  </ul>
                  <p className="mt-4 flex items-center gap-2.5">{order.payment === 'bKash' ? <MobilePayment size={17} /> : <CashOnDelivery size={17} />} {order.payment === 'bKash' ? 'Paid with bKash' : 'Collect cash at the door'}</p>
                  <p className="mt-2.5 flex items-center gap-2.5"><DeliveryTruck size={17} /> {order.area}</p>
                  <div className="mt-6 grid grid-cols-[1fr_auto] gap-2 lg:mt-auto">
                    <Button tabIndex={-1}><Package /> {order.status === 'New' ? 'Pack order' : order.status === 'Packed' ? 'Book courier' : 'Track parcel'}</Button>
                    <Button tabIndex={-1} variant="outline" size="icon" aria-label="Call customer"><Phone /></Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
