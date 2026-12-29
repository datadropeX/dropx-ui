'use client';

import * as React from 'react';
import { DeliveryBike, DeliveryTruck, Store } from 'dropx-icons/react';
import { Label } from '@/registry/dropx/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/registry/dropx/ui/select';

/** Variants: ghost and pill are only as wide as their text, so they fit in a toolbar. */
export function SelectVariants() {
  return (
    <div className="grid w-full max-w-lg gap-5 sm:grid-cols-2">
      {(['raised', 'inset', 'outline', 'soft', 'pill', 'ghost'] as const).map((variant) => (
        <Select key={variant} defaultValue="week">
          <SelectTrigger variant={variant} aria-label={`Period, ${variant}`}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Today</SelectItem>
            <SelectItem value="week">Last 7 days</SelectItem>
            <SelectItem value="month">Last 30 days</SelectItem>
          </SelectContent>
        </Select>
      ))}
    </div>
  );
}

/** Icon and second line: They help people pick, and stay out of the closed field. */
export function SelectRich() {
  return (
    <Select defaultValue="bike">
      <SelectTrigger size="lg" className="max-w-xs" aria-label="Delivery"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="bike" icon={<DeliveryBike />} description="Today, $5">Express</SelectItem>
        <SelectItem value="truck" icon={<DeliveryTruck />} description="2 to 3 days, $2">Standard</SelectItem>
        <SelectItem value="pickup" icon={<Store />} description="Ready in an hour, free">Pick it up</SelectItem>
      </SelectContent>
    </Select>
  );
}

/** Placeholder: Shown until something is picked. Link the label with the id on the trigger. */
export function SelectPlaceholder() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="courier">Courier</Label>
      <Select>
        <SelectTrigger id="courier">
          <SelectValue placeholder="Pick a courier" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pathao">Pathao</SelectItem>
          <SelectItem value="steadfast">Steadfast</SelectItem>
          <SelectItem value="redx">RedX</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

/** Groups: Split a long list with labels and a line. */
export function SelectGroups() {
  return (
    <Select defaultValue="wallet">
      <SelectTrigger className="max-w-xs" aria-label="Payment method">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Mobile</SelectLabel>
          <SelectItem value="wallet">Wallet</SelectItem>
          <SelectItem value="bank">Bank transfer</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Other</SelectLabel>
          <SelectItem value="card">Card</SelectItem>
          <SelectItem value="cod">Cash on delivery</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

/** Controlled: onValueChange gives you the value itself. */
export function SelectControlled() {
  const [sort, setSort] = React.useState('new');

  return (
    <div className="grid w-full max-w-xs gap-3">
      <Select value={sort} onValueChange={setSort}>
        <SelectTrigger aria-label="Sort products">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="new">Newest first</SelectItem>
          <SelectItem value="low">Price, low to high</SelectItem>
          <SelectItem value="high">Price, high to low</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground">Value: {sort}</p>
    </div>
  );
}

/** Disabled options: Keep an option in view when it is sold out for now. */
export function SelectDisabledOption() {
  return (
    <Select defaultValue="m">
      <SelectTrigger className="max-w-xs" aria-label="Size">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="s">Small</SelectItem>
        <SelectItem value="m">Medium</SelectItem>
        <SelectItem value="l" disabled>
          Large, sold out
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
