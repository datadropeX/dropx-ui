'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { Checkbox } from '@/registry/dropx/ui/checkbox';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableSort,
} from '@/registry/dropx/ui/table';

/** Looks and density: Try each one. The rows stay the same. */
export function TableLooks() {
  const [variant, setVariant] = React.useState<'framed' | 'bezel' | 'striped' | 'cards' | 'plain'>('cards');

  return (
    <div className="grid w-full max-w-xl grid-cols-[minmax(0,1fr)] gap-6">
      <div className="flex flex-wrap justify-center gap-2">
        {(['framed', 'bezel', 'striped', 'cards', 'plain'] as const).map((name) => (
          <Button key={name} size="sm" variant={name === variant ? 'tint' : 'ghost'} onClick={() => setVariant(name)}>{name}</Button>
        ))}
      </div>
      <div className="p-2">
        <Table variant={variant} density="compact">
          <TableHeader>
            <TableRow><TableHead>Order</TableHead><TableHead>Customer</TableHead><TableHead className="text-right">Total</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            <TableRow><TableCell>#1042</TableCell><TableCell>Nusrat Jahan</TableCell><TableCell className="text-right tabular-nums">৳ 1,250</TableCell></TableRow>
            <TableRow><TableCell>#1041</TableCell><TableCell>Rafi Ahmed</TableCell><TableCell className="text-right tabular-nums">৳ 640</TableCell></TableRow>
            <TableRow><TableCell>#1040</TableCell><TableCell>Tania Akter</TableCell><TableCell className="text-right tabular-nums">৳ 2,180</TableCell></TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

/** Sort and sticky header: TableSort tells screen readers the order. The header stays while the rows scroll. */
export function TableSorting() {
  const [direction, setDirection] = React.useState<'asc' | 'desc'>('desc');
  const stock = [
    { name: 'Organic honey', left: 42 },
    { name: 'Mustard oil, 5 L', left: 7 },
    { name: 'Black cumin', left: 118 },
    { name: 'Dates, 1 kg', left: 64 },
    { name: 'Puffed rice', left: 0 },
    { name: 'Red lentils', left: 23 },
  ].sort((a, b) => (direction === 'asc' ? a.left - b.left : b.left - a.left));

  return (
    <div className="w-full max-w-md">
      <Table stickyHeader containerClassName="max-h-56">
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableSort className="text-right" direction={direction} onSort={() => setDirection(direction === 'asc' ? 'desc' : 'asc')}>
              In stock
            </TableSort>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stock.map((item) => (
            <TableRow key={item.name}>
              <TableCell>{item.name}</TableCell>
              <TableCell className="text-right tabular-nums">{item.left}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** With a total: Align money to the right and use tabular-nums so the digits line up. */
export function TableWithTotal() {
  const items = [
    { name: 'Organic honey', quantity: 2, price: 1250 },
    { name: 'Mustard oil, 5 L', quantity: 1, price: 1180 },
    { name: 'Black cumin', quantity: 3, price: 540 },
  ];
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="w-full max-w-lg">
      <Table>
        <TableCaption>Order #1042, paid with bKash</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="text-right">Quantity</TableHead>
            <TableHead className="text-right">Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.name}>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
              <TableCell className="text-right tabular-nums">৳ {item.price.toLocaleString('en-US')}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right tabular-nums">৳ {total.toLocaleString('en-US')}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}

/** Selectable rows: data-state="selected" tints the row. */
export function TableSelectable() {
  const orders = ['#1042', '#1041', '#1040'];
  const [picked, setPicked] = React.useState(['#1041']);
  const all = picked.length === orders.length ? true : picked.length ? 'indeterminate' : false;

  return (
    <div className="w-full max-w-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox aria-label="Select all orders" checked={all} onCheckedChange={(on) => setPicked(on === true ? orders : [])} />
            </TableHead>
            <TableHead>{picked.length ? `${picked.length} selected` : 'Order'}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order} data-state={picked.includes(order) ? 'selected' : undefined}>
              <TableCell className="w-10">
                <Checkbox
                  aria-label={`Select order ${order}`}
                  checked={picked.includes(order)}
                  onCheckedChange={(on) => setPicked(on === true ? [...picked, order] : picked.filter((o) => o !== order))}
                />
              </TableCell>
              <TableCell className="font-medium">{order}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
