'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight, ArrowUpRight, ChartLine, ChevronDown, CodPending, Dashboard, DataExport, DeliveryTruck, Inventory, KpiDown, KpiUp, Menu, Notification, OrderList, Package, ReturnBox, Search, Settings, StockOut, Store, UsersGroup, type DropXIcon,
} from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Sheet, SheetBody, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/registry/dropx/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/registry/dropx/ui/table';
import { Enter } from '@/registry/dropx/ui/enter';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { cn } from '@/registry/dropx/lib/utils';

type Kpi = { label: string; value: number; money?: boolean; suffix?: string; change: number; /** Set when a lower number is the good one. */ lowIsGood?: boolean };
type Day = { label: string; now: number; before: number };
type Task = { title: string; text: string; action: string; icon: DropXIcon };
type Order = { id: string; name: string; area: string; total: number; status: 'New' | 'Packed' | 'On the way' | 'Delivered' };

type DashboardShellProps = { className?: string; shop?: string; user?: string; kpis?: Kpi[]; days?: Day[]; tasks?: Task[]; orders?: Order[] };

const menu: { title?: string; links: { label: string; icon: DropXIcon; count?: number }[] }[] = [
  { links: [{ label: 'Overview', icon: Dashboard }, { label: 'Orders', icon: OrderList, count: 12 }, { label: 'Delivery', icon: DeliveryTruck }, { label: 'Returns', icon: ReturnBox, count: 2 }] },
  { title: 'Shop', links: [{ label: 'Products', icon: Package }, { label: 'Stock', icon: Inventory, count: 3 }, { label: 'Customers', icon: UsersGroup }] },
  { title: 'Business', links: [{ label: 'Reports', icon: ChartLine }, { label: 'Settings', icon: Settings }] },
];

const defaultKpis: Kpi[] = [
  { label: 'Sales', value: 19292, money: true, change: 12.4 },
  { label: 'Orders', value: 284, change: 8.1 },
  { label: 'Average order', value: 68, money: true, change: -2.3 },
  { label: 'Returned', value: 3.1, suffix: '%', change: -0.8, lowIsGood: true },
];

const defaultDays: Day[] = [
  { label: 'Sat', now: 2096, before: 1924 }, { label: 'Sun', now: 2448, before: 2212 }, { label: 'Mon', now: 2356, before: 2408 }, { label: 'Tue', now: 2860, before: 2352 },
  { label: 'Wed', now: 2652, before: 2476 }, { label: 'Thu', now: 3696, before: 2984 }, { label: 'Fri', now: 3184, before: 2804 },
];

const defaultTasks: Task[] = [
  { title: '12 orders to pack', text: 'The courier comes at 4 PM', action: 'Start packing', icon: Package },
  { title: 'Canvas tote runs out today', text: '3 left, you sell about 4 a day', action: 'Order more', icon: StockOut },
  { title: 'Cash not handed in', text: '18 parcels were delivered yesterday', action: 'Ask the courier', icon: CodPending },
];

const defaultOrders: Order[] = [
  { id: '1042', name: 'Nora Jensen', area: 'Shoreditch', total: 79, status: 'New' },
  { id: '1041', name: 'Ryan Hayes', area: 'Camden', total: 74, status: 'New' },
  { id: '1040', name: 'Sofia Keller', area: 'Berlin', total: 103, status: 'Packed' },
  { id: '1039', name: 'Theo Adams', area: 'Paris', total: 38, status: 'On the way' },
  { id: '1038', name: 'Maya Alvarez', area: 'Barcelona', total: 112, status: 'Delivered' },
];

/** One colour family. It fades as the order gets done. */
const dot = { New: 'bg-brand', Packed: 'bg-brand/60', 'On the way': 'bg-brand/30', Delivered: 'bg-muted-foreground/40' } as const;

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">${amount.toLocaleString('en-US')}</span>;
}

function SideMenu({ shop, user }: { shop: string; user: string }) {
  return (
    <div className="flex h-full flex-col">
      <button type="button" className="flex items-center gap-2.5 rounded-xl p-2 text-left outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
        <span className="dx-brand-gradient grid size-9 place-items-center rounded-lg text-brand-foreground"><Store size={19} /></span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold">{shop}</span>
        <ChevronDown size={16} />
      </button>
      <nav aria-label="Main" className="mt-4 grid gap-5">
        {menu.map(({ title, links }) => (
          <div key={title ?? 'main'}>
            {title && <p className="px-2.5 pb-1.5 text-xs font-medium text-muted-foreground">{title}</p>}
            {links.map(({ label, icon: Icon, count }) => {
              const on = label === 'Overview';
              return (
                <a key={label} href="#" aria-current={on ? 'page' : undefined} className={cn('flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', on ? 'bg-accent font-medium text-accent-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground')}>
                  <Icon size={18} variant={on ? 'solid' : 'outline'} /> <span className="flex-1">{label}</span>
                  {count && <span className="text-xs tabular-nums">{count}</span>}
                </a>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="mt-auto flex items-center gap-2.5 border-t px-2 pt-4">
        <Avatar size="sm" ring="none"><AvatarFallback name={user} /></Avatar>
        <span className="min-w-0 text-sm"><span className="block truncate font-medium">{user}</span><span className="text-xs text-muted-foreground">Owner</span></span>
      </div>
    </div>
  );
}

/** Sales by day against the week before. Move over it, or use the arrow keys, to read a day. */
function SalesChart({ days }: { days: Day[] }) {
  const [at, setAt] = React.useState<number>();
  const top = Math.ceil(Math.max(...days.flatMap((day) => [day.now, day.before])) / 1000) * 1000;
  const x = (i: number) => (i / (days.length - 1)) * 100;
  const y = (value: number) => 100 - (value / top) * 100;
  const path = (key: 'now' | 'before') => days.map((day, i) => `${i ? 'L' : 'M'}${x(i)} ${y(day[key])}`).join(' ');
  const day = at === undefined ? undefined : days[at];

  return (
    <div className="mt-6 grid grid-cols-[2.5rem_1fr] gap-x-2">
      <div aria-hidden className="relative h-56 text-right text-xs text-muted-foreground tabular-nums">
        {[top, top / 2, 0].map((value) => <span key={value} className="absolute right-1 -translate-y-1/2" style={{ top: `${y(value)}%` }}>{value ? `${value / 1000}k` : 0}</span>)}
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Sales by day"
        aria-valuemin={1}
        aria-valuemax={days.length}
        aria-valuenow={(at ?? days.length - 1) + 1}
        aria-valuetext={day ? `${day.label}: ${day.now} this week, ${day.before} last week` : 'Use the arrow keys to read each day'}
        className="relative h-56 cursor-crosshair touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          setAt(Math.min(days.length - 1, Math.max(0, Math.round(((event.clientX - box.left) / box.width) * (days.length - 1)))));
        }}
        onPointerLeave={() => setAt(undefined)}
        onBlur={() => setAt(undefined)}
        onKeyDown={(event) => {
          const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
          if (!step) return;
          event.preventDefault();
          setAt((i) => (i === undefined ? (step > 0 ? 0 : days.length - 1) : Math.min(days.length - 1, Math.max(0, i + step))));
        }}
      >
        {[0, 50, 100].map((line) => <span key={line} aria-hidden className="absolute inset-x-0 border-t" style={{ top: `${line}%` }} />)}
        <motion.svg data-chart viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden initial={{ clipPath: 'inset(-10% 100% -10% 0%)' }} whileInView={{ clipPath: 'inset(-10% -2% -10% 0%)' }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}>
          <motion.path d={`${path('now')} L100 100 L0 100 Z`} fill="url(#dash-fill)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.9 }} />
          <path d={path('before')} fill="none" className="stroke-muted-foreground/50" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          <path d={path('now')} fill="none" className="stroke-brand" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <defs><linearGradient id="dash-fill" x2="0" y2="1"><stop stopColor="var(--brand)" stopOpacity="0.22" /><stop offset="1" stopColor="var(--brand-2)" stopOpacity="0" /></linearGradient></defs>
        </motion.svg>
        {day && at !== undefined && (
          <>
            <span aria-hidden className="absolute inset-y-0 w-px bg-foreground/25" style={{ left: `${x(at)}%` }} />
            <span aria-hidden className="absolute size-3 -translate-1/2 rounded-full bg-brand ring-2 ring-card" style={{ left: `${x(at)}%`, top: `${y(day.now)}%` }} />
            <div aria-hidden className={cn('pointer-events-none absolute top-0 z-10 grid w-40 gap-1 rounded-xl border bg-popover p-3 text-xs shadow-dx-2', at > days.length / 2 ? '-translate-x-[calc(100%+12px)]' : 'translate-x-3')} style={{ left: `${x(at)}%` }}>
              <span className="font-medium">{day.label}</span>
              <span className="flex justify-between"><span className="text-muted-foreground">This week</span><Money amount={day.now} /></span>
              <span className="flex justify-between"><span className="text-muted-foreground">Last week</span><Money amount={day.before} /></span>
            </div>
          </>
        )}
      </div>
      <div aria-hidden className="relative col-start-2 mt-2 h-4 text-xs text-muted-foreground">
        {days.map((item, i) => <span key={item.label} className={cn('absolute', i === days.length - 1 ? '-translate-x-full' : i > 0 && '-translate-x-1/2')} style={{ left: `${x(i)}%` }}>{item.label}</span>)}
      </div>
    </div>
  );
}

/** The first screen of the day: what needs doing, how the week goes, and the latest orders. */
export function DashboardShell({ className, shop = 'Tara Home', user = 'Adam Hughes', kpis = defaultKpis, days = defaultDays, tasks = defaultTasks, orders = defaultOrders }: DashboardShellProps) {
  return (
    <div className={cn('overflow-x-clip grid min-h-[860px] bg-background lg:grid-cols-[232px_1fr]', className)}>
      <aside className="hidden border-r p-3 lg:block"><SideMenu shop={shop} user={user} /></aside>
      <div className="min-w-0">
        <header className="flex h-16 items-center gap-3 border-b px-4 sm:px-6">
          <Sheet>
            <SheetTrigger asChild><Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Open menu"><Menu /></Button></SheetTrigger>
            <SheetContent side="left" size="sm"><SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader><SheetBody className="py-4"><SideMenu shop={shop} user={user} /></SheetBody></SheetContent>
          </Sheet>
          <Input type="search" variant="soft" aria-label="Search" placeholder="Search orders, products, people" startAdornment={<Search />} className="max-w-sm" />
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Notifications, 2 new"><Notification /><span className="absolute top-2 right-2.5 size-2 rounded-full bg-destructive ring-2 ring-background" /></Button>
            <Button variant="outline" className="hidden sm:inline-flex"><DataExport /> Export</Button>
          </div>
        </header>

        <main className="grid grid-cols-1 gap-6 p-4 sm:p-6">
          <h1 className="text-2xl font-semibold tracking-tight">This week</h1>

          <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {kpis.map(({ label, value, money, suffix, change, lowIsGood }, i) => {
              const good = change > 0 !== !!lowIsGood;
              return (
                <Enter key={label} index={i} className={cn('relative isolate rounded-2xl border bg-card p-4 sm:p-5', !i && '[--muted-foreground:color-mix(in_oklab,var(--foreground)_78%,transparent)] border-transparent')}>
                  {!i && <MeshGradient palette="iris" />}
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl"><RollingNumber value={value} from={0} prefix={money && '$'} suffix={suffix} /></dd>
                  <dd className={cn('mt-2 flex items-center gap-1.5 text-sm', good ? 'text-foreground' : 'text-destructive')}>{change > 0 ? <KpiUp size={15} /> : <KpiDown size={15} />} {Math.abs(change)}%<span className="hidden text-muted-foreground sm:inline">from last week</span></dd>
                </Enter>
              );
            })}
          </dl>

          <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <section aria-labelledby="dash-sales" className="min-w-0 rounded-2xl border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <h2 id="dash-sales" className="font-semibold">Sales by day</h2>
                <p className="flex gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-brand" /> This week</span><span className="flex items-center gap-1.5"><span className="w-4 border-t-2 border-dashed border-muted-foreground/50" /> Last week</span></p>
              </div>
              <SalesChart days={days} />
            </section>

            <section aria-labelledby="dash-tasks" className="rounded-2xl border bg-card p-5">
              <h2 id="dash-tasks" className="font-semibold">Needs you today</h2>
              <ul className="mt-2 divide-y">
                {tasks.map(({ title, text, action, icon: Icon }, i) => (
                  <Enter as="li" key={title} from="right" index={i} stagger={0.12} delay={0.2} className="flex gap-3.5 py-4 last:pb-0">
                    <Icon size={20} className="mt-0.5 shrink-0 text-brand" />
                    <div className="text-sm"><p className="font-medium">{title}</p><p className="mt-0.5 text-muted-foreground">{text}</p><button type="button" className="group mt-2 flex items-center gap-1 rounded font-medium text-accent-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">{action} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" /></button></div>
                  </Enter>
                ))}
              </ul>
            </section>
          </div>

          <section aria-labelledby="dash-orders">
            <div className="mb-3 flex items-center justify-between"><h2 id="dash-orders" className="font-semibold">Latest orders</h2><a href="#" className="flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline">All orders <ArrowUpRight size={14} /></a></div>
            <Table containerClassName="rounded-2xl shadow-none">
              <TableHeader><TableRow><TableHead className="hidden sm:table-cell">Order</TableHead><TableHead>Customer</TableHead><TableHead className="hidden sm:table-cell">Area</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Total</TableHead></TableRow></TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="hidden text-muted-foreground tabular-nums sm:table-cell">#{order.id}</TableCell>
                    <TableCell className="font-medium">{order.name}</TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">{order.area}</TableCell>
                    <TableCell><span className="flex items-center gap-2"><span className={cn('size-1.5 rounded-full', dot[order.status])} />{order.status}</span></TableCell>
                    <TableCell className="text-right font-medium"><Money amount={order.total} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>
        </main>
      </div>
    </div>
  );
}
