'use client';

import * as React from 'react';
import { AiSparkle, ArrowUp, Close, Link as LinkIcon, Mail, Search } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';

/** Variants: inset is the default. underline suits short, calm forms. beam is for the one field that matters. */
export function InputVariants() {
  return (
    <div className="grid w-full max-w-2xl gap-x-6 gap-y-5 sm:grid-cols-2">
      {(['inset', 'outline', 'soft', 'raised', 'underline', 'beam'] as const).map((variant) => (
        <div key={variant} className="grid gap-2">
          <Label htmlFor={`input-${variant}`}>{variant}</Label>
          <Input id={`input-${variant}`} variant={variant} placeholder="name@shop.com" startAdornment={<Mail />} />
        </div>
      ))}
    </div>
  );
}

/** Sizes: Icons and the space around them grow with the field. */
export function InputSizes() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input size="sm" aria-label="Small search" placeholder="Filter rows" startAdornment={<Search />} />
      <Input aria-label="Medium search" placeholder="Search products" startAdornment={<Search />} />
      <Input size="lg" aria-label="Large search" placeholder="What are you looking for?" startAdornment={<Search />} />
    </div>
  );
}

/** Ask AI: A large beam field with a button inside makes a prompt bar. */
export function InputPrompt() {
  return (
    <Input
      size="lg"
      variant="beam"
      className="max-w-md rounded-full"
      aria-label="Ask about your shop"
      placeholder="Ask about your shop"
      startAdornment={<AiSparkle />}
      endAdornment={
        <Button size="icon" shape="pill" variant="brand" aria-label="Ask"><ArrowUp /></Button>
      }
    />
  );
}

/** With label and help text: Point aria-describedby at the help text so screen readers read it too. */
export function InputWithLabel() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="shop-name">Shop name</Label>
      <Input id="shop-name" placeholder="Nusrat's kitchen" aria-describedby="shop-name-help" />
      <p id="shop-name-help" className="text-sm text-muted-foreground">
        Customers see this on their receipt.
      </p>
    </div>
  );
}

/** Error: Set aria-invalid for the red ring, and say how to fix it. */
export function InputError() {
  const [phone, setPhone] = React.useState('0171');
  const wrong = !/^01\d{9}$/.test(phone);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="phone">Phone</Label>
      <Input
        id="phone"
        type="tel"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        aria-invalid={wrong}
        aria-describedby="phone-error"
      />
      <p id="phone-error" className="min-h-5 text-sm text-destructive">
        {wrong && 'Use 11 digits, starting with 01.'}
      </p>
    </div>
  );
}

/** Text and buttons inside: startAdornment is for show. endAdornment can hold a button. */
export function InputAdornments() {
  const [query, setQuery] = React.useState('honey');

  return (
    <div className="grid w-full max-w-xs gap-3">
      <Input
        aria-label="Search products"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        startAdornment={<Search />}
        endAdornment={
          query && (
            <Button variant="ghost" size="icon-sm" aria-label="Clear search" onClick={() => setQuery('')}>
              <Close />
            </Button>
          )
        }
      />
      <Input aria-label="Price" inputMode="decimal" defaultValue="625" startAdornment="৳" />
      <Input aria-label="Shop link" defaultValue="dropx.shop/nusrat" startAdornment={<LinkIcon />} readOnly />
    </div>
  );
}

/** Disabled: The value stays readable but can't be changed. */
export function InputDisabled() {
  return <Input className="max-w-xs" aria-label="Order number" defaultValue="#1042" disabled />;
}
