'use client';

import { Button } from '@/registry/dropx/ui/button';
import { Label } from '@/registry/dropx/ui/label';
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/registry/dropx/ui/sheet';
import { Switch } from '@/registry/dropx/ui/switch';

/** Sides: Right for details, left for menus, bottom for phones, top for search. */
export function SheetSides() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['left', 'top', 'bottom', 'right'] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline" className="capitalize">{side}</Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Order #1042</SheetTitle>
              <SheetDescription>2 items, paid with bKash</SheetDescription>
            </SheetHeader>
            <SheetBody className="pb-5 text-sm">The rider will call before delivery.</SheetBody>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}

/** Variants and widths: floating keeps a gap to the edge. flush fills it. size sets the width. */
export function SheetVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['floating', 'flush', 'glass'] as const).map((variant, i) => (
        <Sheet key={variant}>
          <SheetTrigger asChild><Button variant="outline">{variant}</Button></SheetTrigger>
          <SheetContent variant={variant} size={(['sm', 'lg', 'md'] as const)[i]}>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Show only what you need.</SheetDescription>
            </SheetHeader>
            <SheetBody className="text-sm">
              <Label className="justify-between py-2">In stock <Switch defaultChecked /></Label>
              <Label className="justify-between py-2">Free delivery <Switch /></Label>
            </SheetBody>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}

/** With buttons at the bottom: SheetBody scrolls, SheetFooter stays put. */
export function SheetFilters() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Filters</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Show only what you need.</SheetDescription>
        </SheetHeader>
        <SheetBody className="grid content-start gap-5">
          {['In stock', 'Free delivery', 'On sale'].map((filter) => (
            <Label key={filter} className="justify-between">
              {filter} <Switch />
            </Label>
          ))}
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button className="w-full">Show products</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
