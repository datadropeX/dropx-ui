'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { Label } from '@/registry/dropx/ui/label';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/dropx/ui/popover';
import { Slider } from '@/registry/dropx/ui/slider';

/** Variants: PopoverTitle and PopoverDescription take the right colours on every look. */
export function PopoverVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['default', 'bezel', 'glass', 'invert'] as const).map((variant) => (
        <Popover key={variant}>
          <PopoverTrigger asChild><Button variant="outline">{variant}</Button></PopoverTrigger>
          <PopoverContent variant={variant} sideOffset={14}>
            <PopoverTitle>Delivery fee</PopoverTitle>
            <PopoverDescription>৳ 60 in Dhaka and ৳ 120 outside. Free over ৳ 1,000.</PopoverDescription>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}

/** Product tour: The invert look with an arrow. PopoverClose shuts it from a button inside. */
export function PopoverTour() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button>Show me around</Button></PopoverTrigger>
      <PopoverContent variant="invert" arrow side="top">
        <PopoverTitle>Your orders live here</PopoverTitle>
        <PopoverDescription>New ones land at the top with a sound.</PopoverDescription>
        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="tabular-nums">1 of 4</span>
          <PopoverClose asChild><Button size="sm" variant="outline">Got it</Button></PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Filter panel: Control open to close it when people press Apply. */
export function PopoverFilter() {
  const [open, setOpen] = React.useState(false);
  const [price, setPrice] = React.useState([1000]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">Under ৳ {price[0]}</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="grid gap-5">
          <Label>Highest price</Label>
          <Slider aria-label="Highest price" value={price} onValueChange={setPrice} max={2000} step={100} />
          <Button size="sm" onClick={() => setOpen(false)}>Apply</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Side and alignment: side picks the edge, align slides it along that edge. */
export function PopoverSides() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Popover>
        <PopoverTrigger asChild><Button variant="outline">Top, start</Button></PopoverTrigger>
        <PopoverContent side="top" align="start" arrow className="text-sm">Lined up with the left edge.</PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger asChild><Button variant="outline">Bottom, end</Button></PopoverTrigger>
        <PopoverContent align="end" arrow className="text-sm">Lined up with the right edge.</PopoverContent>
      </Popover>
    </div>
  );
}
