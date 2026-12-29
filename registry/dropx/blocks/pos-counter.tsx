'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Bag, Barcode, CashIn, CategoryBeauty, CategoryElectronics, CategoryFashion, CategoryHome, Check, CreditCard, FreshProduce, Gift, GroceryBasket, MobilePayment, Receipt, Trash, type DropXIcon } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Enter } from '@/registry/dropx/ui/enter';
import { Input } from '@/registry/dropx/ui/input';
import { NumberInput } from '@/registry/dropx/ui/number-input';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { cn } from '@/registry/dropx/lib/utils';

type PosProduct = { code: string; name: string; price: number; group: string; stock: number; image?: string; icon?: DropXIcon };
type PosSale = { lines: { product: PosProduct; quantity: number }[]; total: number; tax: number; method: string; given?: number; change?: number };

type PosCounterProps = {
  className?: string;
  shop?: string;
  cashier?: string;
  products?: PosProduct[];
  /** Tax already inside the prices, like 0.05. */
  tax?: number;
  /** Save the sale here. Throw to keep it open. */
  onSale?: (sale: PosSale) => unknown;
};

const p = (code: string, name: string, price: number, group: string, stock: number, icon: DropXIcon): PosProduct => ({ code, name, price, group, stock, icon });
const defaultProducts: PosProduct[] = [
  p('1001', 'Oat milk, 1 L', 2.4, 'Food', 42, GroceryBasket), p('1002', 'Tomatoes, 500 g', 1.9, 'Food', 18, FreshProduce), p('1003', 'Coffee beans', 9.5, 'Food', 7, Bag),
  p('2001', 'Canvas tote', 12, 'Fashion', 31, Bag), p('2002', 'Cotton tee', 18, 'Fashion', 24, CategoryFashion), p('3001', 'Linen sofa cover', 34, 'Home', 5, CategoryHome),
  p('3002', 'Candle, fig', 14, 'Home', 0, Gift), p('4001', 'Lip colour', 7.5, 'Beauty', 26, CategoryBeauty), p('5001', 'Laptop stand', 28, 'Tech', 16, CategoryElectronics),
];
const methods = [{ id: 'cash', label: 'Cash', icon: CashIn }, { id: 'card', label: 'Card', icon: CreditCard }, { id: 'phone', label: 'Phone', icon: MobilePayment }];
const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'Back'];
const money = (amount: number) => `$${amount.toFixed(2)}`;
const wait = () => new Promise((done) => setTimeout(done, 700));
const ring = 'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40';

/** The notes people hand over: the exact sum, then the next round ones. */
const notesFor = (total: number) => [...new Set([total, Math.ceil(total / 5) * 5, Math.ceil(total / 10) * 10, ...[20, 50, 100].filter((note) => note >= total)])].sort((a, b) => a - b).slice(0, 4);

/** A shop counter: scan or tap, take cash, card or phone, and it counts the change. Works with a barcode scanner. */
export function PosCounter({ className, shop = 'Corner Store', cashier = 'Nora', products = defaultProducts, tax = 0.05, onSale = wait }: PosCounterProps) {
  const reduce = useReducedMotion();
  const scan = React.useRef<HTMLInputElement>(null);
  const [text, setText] = React.useState('');
  const [group, setGroup] = React.useState('');
  const [cart, setCart] = React.useState<Record<string, number>>(() => Object.fromEntries(products.filter((item) => item.stock).slice(0, 2).map((item, i) => [item.code, 2 - i])));
  const [step, setStep] = React.useState<'order' | 'pay' | 'done'>('order');
  const [method, setMethod] = React.useState('cash');
  const [given, setGiven] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [note, setNote] = React.useState('');
  const groups = [...new Set(products.map((item) => item.group))];
  const lines = products.filter((item) => cart[item.code]).map((product) => ({ product, quantity: cart[product.code] }));
  const total = Math.round(lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0) * 100) / 100;
  const inside = total - total / (1 + tax);
  const paid = method === 'cash' ? Number(given || 0) : total;
  const change = Math.round((paid - total) * 100) / 100;
  const word = text.trim().toLowerCase();
  const shown = products.filter((item) => (!group || item.group === group) && (!word || item.name.toLowerCase().includes(word) || item.code.startsWith(word)));

  function add(item: PosProduct) {
    const now = cart[item.code] ?? 0;
    setNote(now >= item.stock ? `Only ${item.stock} of ${item.name} left.` : '');
    if (now < item.stock) setCart({ ...cart, [item.code]: now + 1 });
    if (step !== 'order') setStep('order');
  }
  // A scanner types the code and presses Enter.
  function onScan(event: React.FormEvent) {
    event.preventDefault();
    const hit = products.find((item) => item.code === text.trim()) ?? (shown.length === 1 ? shown[0] : undefined);
    if (hit) { add(hit); setText(''); } else setNote(word ? `Nothing with "${text.trim()}".` : '');
  }
  function press(key: string) {
    setGiven((value) => (key === 'Back' ? value.slice(0, -1) : key === '.' && value.includes('.') ? value : /\.\d\d$/.test(value) || value.length > 6 ? value : value + key));
  }
  async function pay() {
    setBusy(true);
    setNote('');
    try {
      await onSale({ lines, total, tax: inside, method, ...(method === 'cash' ? { given: paid, change } : {}) });
      setStep('done');
    } catch {
      setNote('The sale was not saved. Try again.');
    }
    setBusy(false);
  }
  function next() {
    setCart({});
    setGiven('');
    setMethod('cash');
    setStep('order');
    scan.current?.focus();
  }

  return (
    <section className={cn('bg-muted p-3 lg:p-5', className)}>
      <div className="mx-auto grid max-w-[1320px] gap-3 lg:h-[780px] lg:grid-cols-[1fr_400px] lg:gap-4">
        <div className="flex min-h-0 min-w-0 flex-col">
          <div className="flex items-center gap-3 px-1 pb-3">
            <h2 className="text-xl font-semibold tracking-tight">{shop}</h2>
            <p className="ml-auto text-sm text-muted-foreground">{cashier} at the till</p>
          </div>
          <form onSubmit={onScan}>
            <Input ref={scan} size="lg" variant="raised" aria-label="Scan a barcode or search" placeholder="Scan a barcode, or type a name" autoComplete="off" startAdornment={<Barcode />} value={text} onChange={(event) => { setText(event.target.value); setNote(''); }} />
          </form>
          <div role="group" aria-label="Shelf" className="mt-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
            {['', ...groups].map((name) => <button key={name} type="button" aria-pressed={group === name} onClick={() => setGroup(name)} className={cn('h-11 shrink-0 rounded-lg px-4 text-sm font-medium transition-colors', group === name ? 'bg-primary text-primary-foreground' : 'hover:bg-card', ring)}>{name || 'All'}</button>)}
          </div>
          <ul className="-mx-1 mt-2 grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-2.5 overflow-y-auto p-1 sm:grid-cols-3 [scrollbar-width:thin]">
            {shown.map((item, i) => {
              const Icon = item.icon ?? Bag;
              const count = cart[item.code] ?? 0;
              const out = count >= item.stock;
              return (
                <Enter as="li" key={item.code} index={i} stagger={0.03} duration={0.5} className="grid">
                  <button type="button" disabled={!item.stock} onClick={() => add(item)} className={cn('relative grid gap-3 rounded-xl bg-card p-3 text-left shadow-dx-1 transition-[transform,box-shadow] enabled:hover:shadow-dx-2 enabled:active:scale-[0.97] disabled:opacity-50', ring)}>
                    <span className="grid h-[88px] place-items-center overflow-hidden rounded-lg bg-muted">{item.image ? <img src={item.image} alt="" className="size-full object-cover" /> : <Icon size={38} strokeWidth={1.2} />}</span>
                    <span><span className="block truncate font-medium">{item.name}</span><span className="flex justify-between text-sm"><span className="font-semibold tabular-nums">{money(item.price)}</span><span className={cn('tabular-nums', item.stock - count < 6 && item.stock ? 'text-warning' : 'text-muted-foreground')}>{!item.stock ? 'Sold out' : out ? 'All in' : `${item.stock - count} left`}</span></span></span>
                    <AnimatePresence>{count > 0 && <motion.span key={count} initial={reduce ? false : { scale: 0.4 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 520, damping: 20 }} className="absolute top-2 right-2 grid h-7 min-w-7 place-items-center rounded-lg bg-primary px-1.5 text-sm font-semibold text-primary-foreground tabular-nums">{count}</motion.span>}</AnimatePresence>
                  </button>
                </Enter>
              );
            })}
            {!shown.length && <li className="col-span-full py-16 text-center text-muted-foreground">Nothing on this shelf matches.</li>}
          </ul>
          <p role="alert" className="min-h-6 px-1 text-sm text-destructive">{note}</p>
        </div>

        <div className="flex min-h-[560px] flex-col overflow-hidden rounded-2xl bg-card shadow-dx-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} initial={{ opacity: 0, x: reduce ? 0 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduce ? 0 : -24 }} transition={{ duration: 0.18 }} className="flex min-h-0 flex-1 flex-col p-5">
              {step === 'order' && (
                <>
                  <div className="flex items-center justify-between"><h3 className="text-lg font-semibold tracking-tight">This sale</h3>{lines.length > 0 && <Button variant="ghost" size="sm" onClick={() => setCart({})}><Trash /> Clear</Button>}</div>
                  <ul className="-mx-2 mt-2 min-h-0 flex-1 overflow-y-auto px-2 [scrollbar-width:thin]">
                    <AnimatePresence initial={false}>
                      {lines.map(({ product, quantity }) => (
                        <motion.li key={product.code} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                          <div className="flex items-center gap-3 border-b py-3">
                            <p className="min-w-0 flex-1"><span className="block truncate font-medium">{product.name}</span><span className="text-sm text-muted-foreground tabular-nums">{money(product.price * quantity)}</span></p>
                            <NumberInput aria-label={`Quantity of ${product.name}`} variant="inset" min={0} max={product.stock} value={quantity} onValueChange={(value) => setCart({ ...cart, [product.code]: value })} />
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                    {!lines.length && <li className="grid justify-items-center gap-3 py-20 text-center text-muted-foreground"><Barcode size={40} strokeWidth={1.2} /> Scan something to start</li>}
                  </ul>
                  <p className="mt-4 flex justify-between text-sm text-muted-foreground"><span>Tax inside</span> <span className="tabular-nums">{money(inside)}</span></p>
                  <Button size="lg" className="mt-3 h-16 w-full justify-between px-6 text-lg" disabled={!lines.length} onClick={() => { setGiven(''); setStep('pay'); }}><span>Take payment</span> <span className="tabular-nums">$<RollingNumber value={total} format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} /></span></Button>
                </>
              )}
              {step === 'pay' && (
                <>
                  <div className="flex items-start justify-between"><div><p className="text-sm text-muted-foreground">To pay</p><p className="text-4xl font-semibold tracking-tight tabular-nums">{money(total)}</p></div><Button variant="ghost" size="sm" onClick={() => setStep('order')}>Back</Button></div>
                  <div role="group" aria-label="How they pay" className="mt-5 grid grid-cols-3 gap-2">
                    {methods.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-pressed={method === id} onClick={() => setMethod(id)} className={cn('grid h-16 place-items-center content-center gap-1 rounded-xl text-sm font-medium transition-colors', method === id ? 'bg-accent text-accent-foreground shadow-[inset_0_0_0_1.5px_var(--brand)]' : 'bg-muted hover:bg-secondary', ring)}><Icon size={20} /> {label}</button>)}
                  </div>
                  {method === 'cash' ? (
                    <div className="mt-4 flex flex-1 flex-col">
                      <div className="grid grid-cols-4 gap-2">{notesFor(total).map((sum) => <button key={sum} type="button" onClick={() => setGiven(String(sum))} className={cn('h-11 rounded-lg text-sm font-semibold tabular-nums transition-colors', Number(given) === sum ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-secondary', ring)}>{sum === total ? 'Exact' : `$${sum}`}</button>)}</div>
                      <p className="mt-4 flex items-baseline justify-between"><span className="text-muted-foreground">They gave</span> <span aria-live="polite" className="text-2xl font-semibold tabular-nums">${given || '0'}</span></p>
                      <div className="mt-3 grid flex-1 grid-cols-3 gap-2">{keys.map((key) => <button key={key} type="button" onClick={() => press(key)} className={cn('min-h-12 rounded-lg bg-muted text-lg font-medium tabular-nums transition-[background-color,transform] hover:bg-secondary active:scale-95', ring)}>{key}</button>)}</div>
                    </div>
                  ) : (
                    <div className="grid flex-1 place-items-center content-center gap-4 text-center text-muted-foreground">
                      <motion.span animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} className="text-foreground">{method === 'card' ? <CreditCard size={64} strokeWidth={1} /> : <MobilePayment size={64} strokeWidth={1} />}</motion.span>
                      {method === 'card' ? 'Ask them to tap or insert the card' : 'Ask them to hold the phone near the reader'}
                    </div>
                  )}
                  <Button size="lg" className="mt-4 h-16 w-full text-lg" loading={busy} disabled={paid < total} onClick={pay}>{method !== 'cash' ? 'Payment arrived' : paid < total ? `${money(total - paid)} to go` : change ? `Give ${money(change)} back` : 'Exact, done'}</Button>
                </>
              )}
              {step === 'done' && (
                <div role="status" className="flex flex-1 flex-col items-center justify-center text-center">
                  <motion.span initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 320, damping: 16 }} className="grid size-20 place-items-center rounded-2xl bg-success text-white"><Check size={42} strokeWidth={2.4} /></motion.span>
                  <p className="mt-6 text-2xl font-semibold tracking-tight">{method === 'cash' && change > 0 ? `${money(change)} change` : 'Paid'}</p>
                  <p className="mt-1 text-muted-foreground tabular-nums">{money(total)} by {methods.find((item) => item.id === method)?.label.toLowerCase()}</p>
                  <div className="mt-8 grid w-full gap-2"><Button size="lg" onClick={next}>Next customer</Button><Button size="lg" variant="outline" onClick={() => window.print()}><Receipt /> Print the receipt</Button></div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
