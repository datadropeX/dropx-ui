'use client';

import * as React from 'react';
import { Bag, Cart, ChartBar, Chat, Home, Package, Plus, Search, Settings } from 'dropx-icons/react';
import { Dock, DockItem, DockSeparator } from '@/registry/dropx/ui/dock';

/** Shop dock: active puts a dot under the open page. count shows what is new. */
export function DockShop() {
  const [page, setPage] = React.useState('Home');
  const pages = [
    { label: 'Home', icon: <Home /> },
    { label: 'Orders', icon: <Bag />, count: 12 },
    { label: 'Products', icon: <Package /> },
    { label: 'Reports', icon: <ChartBar /> },
  ];
  return (
    <Dock aria-label="Shop pages" className="mt-8">
      {pages.map(({ icon, ...item }) => (
        <DockItem key={item.label} {...item} active={page === item.label} onClick={() => setPage(item.label)}>{icon}</DockItem>
      ))}
      <DockSeparator />
      <DockItem label="Settings"><Settings /></DockItem>
    </Dock>
  );
}

/** Variants: variant is the bar, items is the look of each key. */
export function DockVariants() {
  return (
    <div className="grid justify-items-center gap-9 pt-6">
      {([['raised', 'ghost'], ['bezel', 'tile'], ['plain', 'key']] as const).map(([variant, items]) => (
        <Dock key={variant} variant={variant} items={items} aria-label={`${variant} dock`}>
          <DockItem label="Search"><Search /></DockItem>
          <DockItem label="Cart"><Cart /></DockItem>
          <DockItem label="Messages"><Chat /></DockItem>
          <DockItem label="New product"><Plus /></DockItem>
        </Dock>
      ))}
    </div>
  );
}

/** On the side: A vertical dock grows away from the edge, and its names open beside it. */
export function DockVertical() {
  return (
    <Dock orientation="vertical" variant="raised" size={40} aria-label="Tools">
      <DockItem label="Search"><Search /></DockItem>
      <DockItem label="Orders" active><Bag /></DockItem>
      <DockItem label="Messages" count={3}><Chat /></DockItem>
      <DockSeparator />
      <DockItem label="Settings"><Settings /></DockItem>
    </Dock>
  );
}

/** With links: asChild makes a link the item. magnify={1} keeps every item the same size. */
export function DockLinks() {
  return (
    <Dock magnify={1} aria-label="Site" className="mt-8">
      <DockItem label="Home" asChild><a href="#with-links"><Home /></a></DockItem>
      <DockItem label="Cart" asChild><a href="#with-links"><Cart /></a></DockItem>
      <DockItem label="Chat" asChild><a href="#with-links"><Chat /></a></DockItem>
    </Dock>
  );
}
