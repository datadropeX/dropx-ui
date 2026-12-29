'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bag, CashOnDelivery, CategoryFashion, Close, Coupon, CreditCard, DeliveryTruck, Lock, MobilePayment, SameDayDelivery, type DropXIcon } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';
import { NumberInput } from '@/registry/dropx/ui/number-input';
import { RadioGroup, RadioGroupItem } from '@/registry/dropx/ui/radio-group';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type Line = { id: string; name: string; note: string; price: number; quantity: number; image?: string; icon: DropXIcon };
type Choice = { id: string; label: string; note: string; price?: number; icon: DropXIcon };

type CheckoutSummaryProps = {
  className?: string;
  lines?: Line[];
  deliveries?: Choice[];
  payments?: Choice[];
  /** Gives the share taken off for a code, like 0.1, or nothing when the code is wrong. */
  checkCode?: (code: string) => number | undefined;
  /** Take the payment here. Throw to show the error state. */
  onPay?: (order: { lines: Line[]; delivery: string; payment: string; total: number; address: Record<string, string> }) => unknown;
};

const defaultLines: Line[] = [
  { id: 'tote', name: 'Canvas tote', note: 'Sand, medium', price: 38, quantity: 2, icon: Bag },
  { id: 'shirt', name: 'Linen shirt', note: 'White, L', price: 74, quantity: 1, icon: CategoryFashion },
];

const defaultDeliveries: Choice[] = [
  { id: 'next', label: 'Tomorrow', note: 'Between 10 AM and 6 PM', price: 3, icon: DeliveryTruck },
  { id: 'same', label: 'Today', note: 'Before 9 PM', price: 6, icon: SameDayDelivery },
];

const defaultPayments: Choice[] = [
  { id: 'wallet', label: 'Mobile wallet', note: 'Approve it in your app', icon: MobilePayment },
  { id: 'card', label: 'Card', note: 'Visa, Mastercard or Amex', icon: CreditCard },
  { id: 'cash', label: 'Cash on delivery', note: 'Pay the rider', icon: CashOnDelivery },
];

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', wide: false },
  { name: 'phone', label: 'Phone', autoComplete: 'tel', wide: false },
  { name: 'address', label: 'House, road and area', autoComplete: 'street-address', wide: true },
];

const wait = () => new Promise((done) => setTimeout(done, 1400));

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">{amount < 0 && '−'}${Math.abs(amount).toLocaleString('en-US')}</span>;
}

function Choices({ name, label, options, value, onChange }: { name: string; label: string; options: Choice[]; value: string; onChange: (value: string) => void }) {
  return (
    <RadioGroup aria-label={label} value={value} onValueChange={onChange} className="mt-4 gap-0 overflow-hidden rounded-2xl border bg-card">
      {options.map(({ id, label: title, note, price, icon: Icon }) => (
        <label key={id} htmlFor={`${name}-${id}`} className={cn('flex cursor-pointer items-center gap-3.5 border-b p-4 transition-colors last:border-0', value === id ? 'bg-muted' : 'hover:bg-muted/50')}>
          <RadioGroupItem id={`${name}-${id}`} value={id} variant="mono" />
          <span className="min-w-0 flex-1"><span className="block font-medium">{title}</span><span className="text-sm text-muted-foreground">{note}</span></span>
          {price !== undefined && <span className="text-sm font-medium"><Money amount={price} /></span>}
          <Icon size={22} className="shrink-0" />
        </label>
      ))}
    </RadioGroup>
  );
}

/** A whole checkout on one page: address, delivery, payment, a discount code and a total that keeps up. */
export function CheckoutSummary({
  className,
  lines: start = defaultLines,
  deliveries = defaultDeliveries,
  payments = defaultPayments,
  checkCode = (code) => (code === 'WELCOME10' ? 0.1 : undefined),
  onPay = wait,
}: CheckoutSummaryProps) {
  const [lines, setLines] = React.useState(start);
  const [delivery, setDelivery] = React.useState(deliveries[0].id);
  const [payment, setPayment] = React.useState(payments[0].id);
  const [code, setCode] = React.useState('');
  const [off, setOff] = React.useState<{ code: string; share: number }>();
  const [codeError, setCodeError] = React.useState(false);
  const [missing, setMissing] = React.useState<string[]>([]);
  const form = React.useRef<HTMLFormElement>(null);

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const discount = off ? -Math.round(subtotal * off.share) : 0;
  const fee = deliveries.find((item) => item.id === delivery)?.price ?? 0;
  const total = subtotal + discount + fee;

  function applyCode() {
    const clean = code.trim().toUpperCase();
    const share = checkCode(clean);
    setCodeError(!share);
    if (share) setOff({ code: clean, share });
  }

  async function pay() {
    const address = Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
    const empty = fields.filter((field) => !address[field.name]?.trim()).map((field) => field.name);
    setMissing(empty);
    if (empty.length) {
      form.current?.querySelector<HTMLElement>(`[name=${empty[0]}]`)?.focus();
      throw new Error('address');
    }
    await onPay({ lines, delivery, payment, total, address });
  }

  return (
    <section className={cn('overflow-x-clip bg-background px-4 py-10 sm:px-6 sm:py-14', className)}>
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
          <form ref={form} noValidate onSubmit={(event) => event.preventDefault()} className="mt-8">
            <h2 className="text-lg font-semibold tracking-tight">Where should it go?</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {fields.map(({ name, label, autoComplete, wide }) => {
                const bad = missing.includes(name);
                return (
                  <div key={name} className={cn('grid content-start gap-2', wide && 'sm:col-span-2')}>
                    <Label htmlFor={`checkout-${name}`}>{label}</Label>
                    <Input id={`checkout-${name}`} name={name} autoComplete={autoComplete} type={name === 'phone' ? 'tel' : 'text'} aria-invalid={bad} aria-describedby={bad ? `checkout-${name}-error` : undefined} onChange={() => bad && setMissing(missing.filter((item) => item !== name))} />
                    {bad && <p id={`checkout-${name}-error`} className="text-sm text-destructive">The rider needs this</p>}
                  </div>
                );
              })}
            </div>
          </form>
          <h2 className="mt-10 text-lg font-semibold tracking-tight">When?</h2>
          <Choices name="delivery" label="Delivery" options={deliveries} value={delivery} onChange={setDelivery} />
          <h2 className="mt-10 text-lg font-semibold tracking-tight">How do you pay?</h2>
          <Choices name="payment" label="Payment" options={payments} value={payment} onChange={setPayment} />
        </div>

        <Enter as="aside" from="right" duration={0.8} aria-label="Your order" className="h-fit rounded-3xl bg-muted p-5 sm:p-7 lg:sticky lg:top-8">
          <h2 className="text-lg font-semibold tracking-tight">Your order</h2>
          <ul className="mt-2">
            <AnimatePresence initial={false}>
              {lines.map(({ id, name, note, price, quantity, image, icon: Icon }) => (
                <motion.li key={id} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                  <div className="flex items-center gap-3.5 border-b border-foreground/8 py-4">
                    <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-card">{image ? <img src={image} alt="" className="size-full object-cover" /> : <Icon size={30} strokeWidth={1.2} />}</span>
                    <div className="min-w-0 flex-1">
                      <p className="flex justify-between gap-3 font-medium"><span className="truncate">{name}</span><Money amount={price * quantity} /></p>
                      <p className="text-sm text-muted-foreground">{note}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <NumberInput size="sm" variant="outline" aria-label={`Quantity of ${name}`} min={1} max={10} value={quantity} onValueChange={(value) => setLines(lines.map((line) => (line.id === id ? { ...line, quantity: value } : line)))} className="w-26" />
                        <button type="button" onClick={() => setLines(lines.filter((line) => line.id !== id))} className="rounded text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring">Remove</button>
                      </div>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {!lines.length && <p className="py-8 text-center text-muted-foreground">Your cart is empty.</p>}

          {off ? (
            <p className="mt-5 flex h-10 items-center gap-2 rounded-lg bg-card px-3 text-sm font-medium"><Coupon size={17} /> <span className="flex-1">{off.code}, {Math.round(off.share * 100)}% off</span><button type="button" aria-label="Remove the code" onClick={() => { setOff(undefined); setCode(''); }} className="grid size-7 place-items-center rounded-md outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"><Close size={15} /></button></p>
          ) : (
            <form className="mt-5 flex gap-2" onSubmit={(event) => { event.preventDefault(); applyCode(); }}>
              <Input aria-label="Discount code" placeholder="Discount code" aria-invalid={codeError} startAdornment={<Coupon />} value={code} onChange={(event) => { setCode(event.target.value); setCodeError(false); }} />
              <Button type="submit" variant="outline" disabled={!code.trim()}>Apply</Button>
            </form>
          )}
          <p role="status" className="text-sm text-destructive">{codeError && <span className="mt-2 block">That code does not work. Try WELCOME10.</span>}</p>

          <dl className="mt-5 grid gap-2.5 text-[15px]">
            <div className="flex justify-between"><dt className="text-muted-foreground">Products</dt><dd><Money amount={subtotal} /></dd></div>
            {off && <div className="flex justify-between"><dt className="text-muted-foreground">Discount</dt><dd><Money amount={discount} /></dd></div>}
            <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd><Money amount={fee} /></dd></div>
            <div className="mt-2 flex items-baseline justify-between border-t border-foreground/8 pt-4"><dt className="font-medium">Total</dt><dd className="text-2xl font-semibold tracking-tight"><Money amount={total} /></dd></div>
          </dl>
          <ActionButton size="lg" className="mt-5 w-full" disabled={!lines.length} action={pay} pendingText="Placing the order" successText="Order placed" errorText={missing.length ? 'Fill in the address' : 'Payment failed, try again'}>
            <Lock /> {payment === 'cash' ? 'Place the order' : <span>Pay <Money amount={total} /></span>}
          </ActionButton>
          <p className="mt-3 text-center text-sm text-muted-foreground">You can send it back within 7 days.</p>
        </Enter>
      </div>
    </section>
  );
}
