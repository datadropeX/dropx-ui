'use client';

import * as React from 'react';
import { Label } from '@/registry/dropx/ui/label';
import {
  RadioCard,
  RadioChip,
  RadioGroup,
  RadioGroupItem,
  RadioSwatch,
} from '@/registry/dropx/ui/radio-group';

/** Variants: Three looks and three sizes. Keep one of each in a group. */
export function RadioVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-10">
      {(['brand', 'mono', 'outline'] as const).map((variant, i) => (
        <RadioGroup key={variant} defaultValue="a" aria-label={variant}>
          <Label><RadioGroupItem variant={variant} size={(['sm', 'md', 'lg'] as const)[i]} value="a" /> {variant}</Label>
          <Label><RadioGroupItem variant={variant} size={(['sm', 'md', 'lg'] as const)[i]} value="b" /> Other</Label>
        </RadioGroup>
      ))}
    </div>
  );
}

/** Product options: RadioSwatch for colours, RadioChip for sizes. A disabled chip is struck through. */
export function RadioProduct() {
  const [color, setColor] = React.useState('Indigo');

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <p className="text-sm font-medium">Colour <span className="font-normal text-muted-foreground">{color}</span></p>
        <RadioGroup value={color} onValueChange={setColor} aria-label="Colour" className="flex gap-4">
          <RadioSwatch value="Indigo" aria-label="Indigo" color="#4f5bd5" />
          <RadioSwatch value="Clay" aria-label="Clay" color="#c96f4a" />
          <RadioSwatch value="Moss" aria-label="Moss" color="#5f7d4f" />
          <RadioSwatch value="Sand" aria-label="Sand" color="#d8c3a0" />
        </RadioGroup>
      </div>
      <RadioGroup defaultValue="M" aria-label="Size" className="flex flex-wrap gap-2">
        <RadioChip value="S">S</RadioChip>
        <RadioChip value="M">M</RadioChip>
        <RadioChip value="L">L</RadioChip>
        <RadioChip value="XL" disabled>XL</RadioChip>
      </RadioGroup>
    </div>
  );
}

/** Small radios: For short options. Each one goes inside a Label. */
export function RadioGroupSmall() {
  return (
    <RadioGroup defaultValue="cod" aria-label="Payment" className="flex flex-wrap gap-6">
      <Label>
        <RadioGroupItem value="cod" /> Cash on delivery
      </Label>
      <Label>
        <RadioGroupItem value="bkash" /> bKash
      </Label>
      <Label>
        <RadioGroupItem value="card" /> Card
      </Label>
    </RadioGroup>
  );
}

/** Cards side by side: Good when each option needs a price or a detail. */
export function RadioGroupCards() {
  const [plan, setPlan] = React.useState('growth');

  return (
    <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan" className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <RadioCard value="starter">
        <span className="font-medium">Starter</span>
        <span className="text-muted-foreground">Free, up to 50 orders</span>
      </RadioCard>
      <RadioCard value="growth">
        <span className="font-medium">Growth</span>
        <span className="text-muted-foreground">৳ 1,242 a month</span>
      </RadioCard>
    </RadioGroup>
  );
}

/** Disabled option: The arrow keys skip over it. */
export function RadioGroupDisabled() {
  return (
    <RadioGroup defaultValue="courier" aria-label="Delivery" className="w-full max-w-xs">
      <RadioCard value="courier">
        <span className="font-medium">Courier</span>
        <span className="text-muted-foreground">Arrives tomorrow</span>
      </RadioCard>
      <RadioCard value="pickup" disabled>
        <span className="font-medium">Pick up from shop</span>
        <span className="text-muted-foreground">Closed on Fridays</span>
      </RadioCard>
    </RadioGroup>
  );
}
