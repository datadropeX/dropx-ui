'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CashOnDelivery, ChevronLeft, ChevronRight, Close, DeliveryTruck, FileCsv, Invoice, MobilePayment, MoreHorizontal, OrderCancel, Package, Phone, Plus, Search, TakaSign } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Checkbox } from '@/registry/dropx/ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/registry/dropx/ui/dropdown-menu';
import { Input } from '@/registry/dropx/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableSort } from '@/registry/dropx/ui/table';
import { cn } from '@/registry/dropx/lib/utils';

type Status = 'New' | 'Packed' | 'On the way' | 'Delivered';
type Order = { id: string; customer: string; phone: string; area: string; items: number; total: number; paid: boolean; status: Status; placed: string };

type OrdersTableProps = {
  className?: string;
  orders?: Order[];
  pageSize?: number;
  /** Save the change here. The list has already changed on screen. */
  onAction?: (action: 'pack' | 'courier' | 'invoice' | 'cancel', ids: string[]) => void;
};

const people = [['Nusrat Jahan', 'Dhanmondi'], ['Rafiq Hasan', 'Uttara'], ['Sadia Karim', 'Chattogram'], ['Tanvir Ahmed', 'Sylhet'], ['Mitu Akter', 'Khulna'], ['Imran Hossain', 'Mirpur'], ['Farhana Islam', 'Bogura'], ['Shuvo Das', 'Banani'], ['Lamia Noor', 'Cumilla'], ['Arif Khan', 'Gulshan'], ['Rima Sultana', 'Rajshahi'], ['Hasan Ali', 'Mohammadpur']];
const states: Status[] = ['New', 'New', 'Packed', 'New', 'On the way', 'Packed', 'Delivered', 'New', 'On the way', 'Delivered', 'Delivered', 'On the way'];
const totals = [1970, 1850, 2580, 950, 2800, 3400, 1250, 780, 4150, 1600, 2400, 2950];

const defaultOrders: Order[] = people.map(([customer, area], i) => ({
  id: String(1042 - i), customer, area, phone: `01700 000 ${String(120 + i)}`, items: (i % 3) + 1, total: totals[i], paid: i % 2 === 0, status: states[i], placed: i < 5 ? `${11 - i}:${i % 2 ? '05' : '40'} AM` : 'Yesterday',
}));

const tabs = ['All', 'New', 'Packed', 'On the way', 'Delivered'] as const;
const tone = { New: 'accent', Packed: 'warning', 'On the way': 'info', Delivered: 'success' } as const;

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums"><TakaSign className="mx-[-0.1em] inline size-[1.1em] align-[-0.2em]" strokeWidth={2} />{amount.toLocaleString('en-IN')}</span>;
}

/** An order list for daily work: tabs, search, sorting, pages, and one press for many orders. */
export function OrdersTable({ className, orders: start = defaultOrders, pageSize = 8, onAction }: OrdersTableProps) {
  const [orders, setOrders] = React.useState(start);
  const [tab, setTab] = React.useState<(typeof tabs)[number]>('All');
  const [query, setQuery] = React.useState('');
  const [sort, setSort] = React.useState<'asc' | 'desc'>();
  const [page, setPage] = React.useState(0);
  const [picked, setPicked] = React.useState<string[]>([]);

  const words = query.trim().toLowerCase();
  const found = orders.filter((order) => (tab === 'All' || order.status === tab) && `${order.id} ${order.customer} ${order.area} ${order.phone}`.toLowerCase().includes(words));
  if (sort) found.sort((a, b) => (sort === 'asc' ? a.total - b.total : b.total - a.total));
  const pages = Math.max(1, Math.ceil(found.length / pageSize));
  const shown = found.slice(page * pageSize, (page + 1) * pageSize);
  const all = shown.length > 0 && shown.every((order) => picked.includes(order.id));

  function look(change: () => void) {
    change();
    setPage(0);
    setPicked([]);
  }
  function act(action: Parameters<NonNullable<typeof onAction>>[0], ids = picked) {
    const next = ({ pack: 'Packed', courier: 'On the way' } as Record<string, Status>)[action];
    if (next) setOrders(orders.map((order) => (ids.includes(order.id) ? { ...order, status: next } : order)));
    if (action === 'cancel') setOrders(orders.filter((order) => !ids.includes(order.id)));
    onAction?.(action, ids);
    setPicked([]);
    setPage(0);
  }

  return (
    <section className={cn('relative bg-background px-4 py-8 sm:px-6 sm:py-10', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
          <div className="flex gap-2"><Button variant="outline"><FileCsv /> Export</Button><Button><Plus /> New order</Button></div>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Status" className="-mx-4 flex min-w-0 gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
            {tabs.map((name) => (
              <button key={name} type="button" aria-pressed={tab === name} onClick={() => look(() => setTab(name))} className={cn('flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', tab === name ? 'bg-secondary font-medium' : 'text-muted-foreground hover:bg-muted')}>
                {name} <span className="text-xs text-muted-foreground tabular-nums">{name === 'All' ? orders.length : orders.filter((order) => order.status === name).length}</span>
              </button>
            ))}
          </div>
          <div className="shrink-0 lg:w-72"><Input type="search" aria-label="Search orders" placeholder="Name, phone, area or number" startAdornment={<Search />} value={query} onChange={(event) => look(() => setQuery(event.target.value))} /></div>
        </div>

        <Table className="mt-0" containerClassName="mt-4 rounded-2xl shadow-none">
          <TableHeader>
            <TableRow>
              <TableHead><Checkbox size="sm" variant="mono" aria-label="Pick every order on this page" checked={all ? true : picked.length ? 'indeterminate' : false} onCheckedChange={() => setPicked(all ? [] : shown.map((order) => order.id))} /></TableHead>
              <TableHead className="hidden sm:table-cell">Order</TableHead><TableHead>Customer</TableHead><TableHead className="hidden sm:table-cell">Status</TableHead><TableHead className="hidden md:table-cell">Payment</TableHead>
              <TableSort direction={sort} onSort={() => setSort(sort === 'desc' ? 'asc' : 'desc')} className="text-right">Total</TableSort>
              <TableHead><span className="sr-only">More</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((order) => {
              const on = picked.includes(order.id);
              return (
                <TableRow key={order.id} data-state={on ? 'selected' : undefined}>
                  <TableCell><Checkbox size="sm" variant="mono" aria-label={`Pick order ${order.id}`} checked={on} onCheckedChange={() => setPicked(on ? picked.filter((id) => id !== order.id) : [...picked, order.id])} /></TableCell>
                  <TableCell className="hidden sm:table-cell"><span className="block font-medium tabular-nums">#{order.id}</span><span className="text-xs text-muted-foreground">{order.placed}</span></TableCell>
                  <TableCell><span className="block font-medium">{order.customer}</span><span className="text-xs text-muted-foreground"><span className="sm:hidden">#{order.id}, </span>{order.area}</span></TableCell>
                  <TableCell className="hidden sm:table-cell"><Badge variant={tone[order.status]}>{order.status}</Badge></TableCell>
                  <TableCell className="hidden md:table-cell"><span className="flex items-center gap-2 text-muted-foreground">{order.paid ? <MobilePayment size={17} /> : <CashOnDelivery size={17} />} {order.paid ? 'Paid' : 'Cash to collect'}</span></TableCell>
                  <TableCell className="text-right"><span className="block font-medium"><Money amount={order.total} /></span><Badge variant={tone[order.status]} className="mt-1 sm:hidden">{order.status}</Badge><span className="hidden text-xs text-muted-foreground sm:inline">{order.items} {order.items === 1 ? 'item' : 'items'}</span></TableCell>
                  <TableCell className="w-12 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm" aria-label={`More for order ${order.id}`}><MoreHorizontal /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem icon={<Package />} onSelect={() => act('pack', [order.id])}>Mark as packed</DropdownMenuItem>
                        <DropdownMenuItem icon={<DeliveryTruck />} onSelect={() => act('courier', [order.id])}>Book a courier</DropdownMenuItem>
                        <DropdownMenuItem icon={<Invoice />} onSelect={() => act('invoice', [order.id])}>Print the invoice</DropdownMenuItem>
                        <DropdownMenuItem icon={<Phone />}>Call {order.phone}</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem icon={<OrderCancel />} variant="destructive" onSelect={() => act('cancel', [order.id])}>Cancel the order</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {!shown.length && (
          <div className="grid justify-items-center rounded-b-2xl py-16 text-center">
            <Search size={28} />
            <p className="mt-3 font-medium">No order matches that</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => look(() => { setQuery(''); setTab('All'); })}>Show all orders</Button>
          </div>
        )}

        <div className="mt-4 flex min-h-10 items-center justify-between text-sm">
          <p role="status" className="text-muted-foreground tabular-nums">{found.length ? `${page * pageSize + 1} to ${Math.min(found.length, (page + 1) * pageSize)} of ${found.length}` : 'No orders'}</p>
          <div className="flex gap-1.5">
            <Button variant="outline" size="icon-sm" aria-label="Page before" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft /></Button>
            <Button variant="outline" size="icon-sm" aria-label="Next page" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}><ChevronRight /></Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {picked.length > 0 && (
          <motion.div role="toolbar" aria-label="Picked orders" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 34 }} className="sticky bottom-4 z-20 mx-auto mt-2 flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-2xl bg-[#16171c] p-1.5 text-sm whitespace-nowrap text-white shadow-dx-3">
            <span className="px-3 font-medium tabular-nums">{picked.length} picked</span>
            {([['pack', Package, 'Packed'], ['courier', DeliveryTruck, 'Courier'], ['invoice', Invoice, 'Invoices']] as const).map(([action, Icon, label]) => (
              <button key={action} type="button" onClick={() => act(action)} className="flex h-9 items-center gap-2 rounded-xl px-3 outline-none transition-colors hover:bg-white/12 focus-visible:bg-white/12"><Icon size={17} /> {label}</button>
            ))}
            <button type="button" aria-label="Clear" onClick={() => setPicked([])} className="grid size-9 shrink-0 place-items-center rounded-xl outline-none transition-colors hover:bg-white/12 focus-visible:bg-white/12"><Close size={16} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
