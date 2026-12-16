'use client';

import * as React from 'react';
import { Bag, Settings, UserCircle } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';

/** Variants: pill for a panel, line for a page, brand for one big choice, keys and soft for filters. */
export function TabsVariants() {
  return (
    <div className="grid justify-items-center gap-6">
      {(['pill', 'line', 'brand', 'keys', 'soft'] as const).map((variant) => (
        <Tabs key={variant} defaultValue="day">
          <TabsList variant={variant} aria-label={variant}>
            <TabsTrigger value="day">Day</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
          </TabsList>
          <TabsContent value="day" className="sr-only">Day</TabsContent>
          <TabsContent value="week" className="sr-only">Week</TabsContent>
          <TabsContent value="month" className="sr-only">Month</TabsContent>
        </Tabs>
      ))}
    </div>
  );
}

/** Vertical: Set orientation on Tabs. The up and down arrows move between tabs. */
export function TabsVertical() {
  return (
    <Tabs orientation="vertical" defaultValue="profile" className="w-full max-w-md">
      <TabsList variant="line">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="payment">Payment</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="text-sm leading-relaxed text-muted-foreground">Your name and photo, as customers see them.</TabsContent>
      <TabsContent value="payment" className="text-sm leading-relaxed text-muted-foreground">Where we send your money every Sunday.</TabsContent>
      <TabsContent value="team" className="text-sm leading-relaxed text-muted-foreground">Who can see orders and change prices.</TabsContent>
    </Tabs>
  );
}

/** Sizes: Small inside a card, large at the top of a page. */
export function TabsSizes() {
  return (
    <div className="grid justify-items-center gap-5">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Tabs key={size} defaultValue="buy">
          <TabsList size={size} aria-label={size}>
            <TabsTrigger value="buy">Buy</TabsTrigger>
            <TabsTrigger value="sell">Sell</TabsTrigger>
          </TabsList>
          <TabsContent value="buy" className="sr-only">Buy</TabsContent>
          <TabsContent value="sell" className="sr-only">Sell</TabsContent>
        </Tabs>
      ))}
    </div>
  );
}

/** With icons: Put the icon inside the trigger, before the text. */
export function TabsWithIcons() {
  return (
    <Tabs defaultValue="orders">
      <TabsList>
        <TabsTrigger value="orders"><Bag size={16} /> Orders</TabsTrigger>
        <TabsTrigger value="profile"><UserCircle size={16} /> Profile</TabsTrigger>
        <TabsTrigger value="settings"><Settings size={16} /> Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="orders" className="text-center text-sm text-muted-foreground">36 orders this week.</TabsContent>
      <TabsContent value="profile" className="text-center text-sm text-muted-foreground">Name, photo and phone.</TabsContent>
      <TabsContent value="settings" className="text-center text-sm text-muted-foreground">Currency and delivery areas.</TabsContent>
    </Tabs>
  );
}

/** As a filter: Control the value and use it to filter a list. */
export function TabsFilter() {
  const orders = [
    { id: '#1042', status: 'paid' },
    { id: '#1041', status: 'packing' },
    { id: '#1040', status: 'paid' },
  ];
  const [filter, setFilter] = React.useState('all');
  const shown = orders.filter((order) => filter === 'all' || order.status === filter);

  return (
    <Tabs value={filter} onValueChange={setFilter} className="w-full max-w-xs">
      <TabsList className="w-full">
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="paid">Paid</TabsTrigger>
        <TabsTrigger value="packing">Packing</TabsTrigger>
      </TabsList>
      <TabsContent value={filter} className="min-h-36">
        <ul className="divide-y rounded-xl border bg-card px-4 text-sm">
          {shown.map((order) => (
            <li key={order.id} className="flex items-center justify-between py-3">
              {order.id}
              <Badge variant={order.status === 'paid' ? 'success' : 'warning'}>{order.status}</Badge>
            </li>
          ))}
        </ul>
      </TabsContent>
    </Tabs>
  );
}

/** Disabled tab: The arrow keys skip it. */
export function TabsDisabled() {
  return (
    <Tabs defaultValue="month">
      <TabsList>
        <TabsTrigger value="month">Monthly</TabsTrigger>
        <TabsTrigger value="year">Yearly</TabsTrigger>
        <TabsTrigger value="custom" disabled>Custom</TabsTrigger>
      </TabsList>
      <TabsContent value="month" className="text-center text-sm text-muted-foreground">৳ 1,242 each month</TabsContent>
      <TabsContent value="year" className="text-center text-sm text-muted-foreground">৳ 11,920 once a year</TabsContent>
    </Tabs>
  );
}
