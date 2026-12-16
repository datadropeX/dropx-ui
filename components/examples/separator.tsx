'use client';

import { Separator } from '@/registry/dropx/ui/separator';

/** Variants: groove looks pressed into the page. fade ends softly on both sides. */
export function SeparatorVariants() {
  return (
    <div className="grid w-full max-w-sm gap-6 text-sm text-muted-foreground">
      {(['line', 'dashed', 'fade', 'groove', 'brand'] as const).map((variant) => (
        <div key={variant} className="grid grid-cols-[4rem_1fr] items-center gap-4">
          {variant}
          <Separator variant={variant} />
        </div>
      ))}
    </div>
  );
}

/** Between rows: A plain line across the full width. */
export function SeparatorRows() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="flex justify-between"><span>Subtotal</span><span>৳ 2,430</span></div>
      <div className="flex justify-between"><span>Delivery</span><span>৳ 60</span></div>
      <Separator />
      <div className="flex justify-between font-semibold"><span>Total</span><span>৳ 2,490</span></div>
    </div>
  );
}

/** With text: Anything you put inside sits in the middle of the line. */
export function SeparatorText() {
  return <Separator className="max-w-xs">Yesterday</Separator>;
}

/** Vertical: The parent needs a height. */
export function SeparatorVertical() {
  return (
    <div className="flex h-10 items-center gap-6 text-center text-sm">
      <span><b className="block">248</b> Orders</span>
      <Separator orientation="vertical" />
      <span><b className="block">4.9</b> Rating</span>
      <Separator orientation="vertical" />
      <span><b className="block">2 days</b> Delivery</span>
    </div>
  );
}

/** Text at one end: align moves the text to the start or the end. */
export function SeparatorAlign() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Separator align="start">Today</Separator>
      <Separator variant="fade">Yesterday</Separator>
      <Separator variant="dashed" align="end">Last week</Separator>
    </div>
  );
}
