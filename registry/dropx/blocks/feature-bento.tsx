'use client';

import * as React from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Bag, CategoryElectronics, CategoryFashion, Check, Chat, DeliveryBike, DeliveryTruck, DeliveryVan, OrderList, type DropXIcon } from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { cn } from '@/registry/dropx/lib/utils';

type FeatureBentoProps = { className?: string; title?: string; text?: string };

const stock: { name: string; left: number; icon: DropXIcon }[] = [
  { name: 'Canvas tote', left: 3, icon: Bag },
  { name: 'Linen shirt, L', left: 5, icon: CategoryFashion },
  { name: 'Desk lamp', left: 28, icon: CategoryElectronics },
];

const couriers: { name: string; when: string; price: number; icon: DropXIcon }[] = [
  { name: 'Same day', when: 'By 8 PM', price: 5, icon: DeliveryBike },
  { name: 'Next day', when: 'Tomorrow', price: 3, icon: DeliveryTruck },
  { name: 'Outside the city', when: '2 to 3 days', price: 5, icon: DeliveryVan },
];

const team = [['Maya Alvarez', 'Packs orders'], ['Ryan Hayes', 'Sees reports'], ['Sofia Keller', 'Full access']];
const days = [32, 44, 38, 61, 52, 78, 70];
const names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const panel = 'rounded-xl border bg-card';

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">${amount.toLocaleString('en-US')}</span>;
}

/** Counts up while the piece is on screen, so a small scene can play step by step. Holds at the end for reduced motion. */
function useScene(steps: number, every: number, rest = 0) {
  const ref = React.useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    if (!seen || reduce) return;
    const timer = setTimeout(() => setStep((now) => (now >= steps + rest ? 0 : now + 1)), every);
    return () => clearTimeout(timer);
  }, [seen, reduce, step, steps, every, rest]);
  return [ref, reduce ? steps : step] as const;
}

const said = [
  { mine: false, text: 'Is the black tote still there?' },
  { mine: true, text: 'Yes, three left. How many?' },
  { mine: false, text: 'Two please, to Shoreditch' },
];

/** The chat types itself, and the order beside it fills in as the customer answers. */
function ChatScene() {
  const [ref, beat] = useScene(5, 1000, 3);
  const step = beat + 1;
  const shown = (from: number) => ({ initial: false, animate: step >= from ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } });
  const waiting = step < 3;
  return (
    <div ref={ref} className="grid gap-3 sm:grid-cols-[1fr_0.9fr]">
      <div className={cn(panel, 'flex min-h-56 flex-col gap-2.5 p-4 text-sm')}>
        <p className="flex items-center gap-2 text-muted-foreground"><Chat size={16} /> Nora Jensen</p>
        {said.map(({ mine, text }, i) => (
          <motion.p
            key={text}
            className={cn('w-fit max-w-[85%] rounded-xl px-3.5 py-2', mine ? 'dx-brand-gradient ml-auto rounded-br-sm text-brand-foreground' : 'rounded-bl-sm bg-muted')}
            style={{ transformOrigin: mine ? '100% 100%' : '0% 100%' }}
            initial={false}
            animate={step >= i + 1 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.7, y: 10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          >
            {text}
          </motion.p>
        ))}
        <span aria-hidden className={cn('mt-auto flex gap-1 pl-1 transition-opacity', !waiting && 'opacity-0')}>
          {[0, 1, 2].map((dot) => <motion.span key={dot} className="size-1.5 rounded-full bg-muted-foreground" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.14 }} />)}
        </span>
      </div>
      <div className={cn(panel, 'p-4 text-sm')}>
        <p className="flex items-center gap-2 font-medium"><OrderList size={16} /> New order</p>
        <dl className="mt-4 grid gap-3">
          <motion.div {...shown(4)} className="flex justify-between"><dt className="text-muted-foreground">Canvas tote × 2</dt><dd><Money amount={76} /></dd></motion.div>
          <motion.div {...shown(5)} className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd><Money amount={3} /></dd></motion.div>
          <div className="flex justify-between border-t pt-3 font-semibold"><dt>Total</dt><dd><RollingNumber value={step >= 5 ? 79 : step >= 4 ? 76 : 0} prefix="$" /></dd></div>
        </dl>
        <motion.p className="mt-4 flex items-center gap-2 rounded-lg bg-accent px-3 py-2 font-medium text-accent-foreground" initial={false} animate={step >= 6 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }} transition={{ type: 'spring', stiffness: 420, damping: 20 }}><Check size={16} strokeWidth={2} /> Payment link sent</motion.p>
      </div>
    </div>
  );
}

/** Goods sell one by one, and the badge changes when little is left. */
function StockScene() {
  const [ref, step] = useScene(4, 1500);
  return (
    <div ref={ref}>
      <ul className={cn(panel, 'divide-y text-sm')}>
        {stock.map(({ name, left, icon: Icon }, i) => {
          const now = left + (i === 1 ? 4 - step : i === 2 ? 0 : 0);
          return (
            <li key={name} className="flex items-center gap-3 p-3.5">
              <Icon size={20} className="text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
              <RollingNumber value={now} suffix=" left" className={cn('transition-colors duration-500', now < 7 ? 'font-medium text-brand' : 'text-muted-foreground')} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The choice moves on by itself until someone picks one. */
function CourierScene() {
  const id = React.useId();
  const [ref, step] = useScene(couriers.length - 1, 1900);
  const [picked, setPicked] = React.useState<number>();
  const on = picked ?? (step + 1) % couriers.length;
  return (
    <div ref={ref} role="radiogroup" aria-label="Courier" className="grid gap-2 text-sm">
      {couriers.map(({ name, when, price, icon: Icon }, i) => (
        <button key={name} type="button" role="radio" aria-checked={i === on} onClick={() => setPicked(i)} className={cn(panel, 'relative flex items-center gap-3 px-3.5 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring')}>
          {i === on && <motion.span aria-hidden layoutId={`${id}-ring`} className="absolute -inset-px rounded-[inherit] border-2 border-brand bg-brand/5" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
          <Icon size={20} className={cn('relative transition-[translate,color] duration-500 ease-dx-out', i === on && 'translate-x-0.5 text-brand')} />
          <span className="min-w-0 flex-1"><span className="block font-medium">{name}</span><span className="text-muted-foreground">{when}</span></span>
          <span className="font-medium"><Money amount={price} /></span>
        </button>
      ))}
    </div>
  );
}

function SalesScene() {
  const [at, setAt] = React.useState(5);
  return (
    <div className={cn(panel, 'p-4')}>
      <p className="text-sm text-muted-foreground"><AnimatePresence mode="wait" initial={false}><motion.span key={at} className="inline-block" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.14 }}>{names[at]}</motion.span></AnimatePresence></p>
      <p className="mt-0.5 text-2xl font-semibold tracking-tight"><RollingNumber value={days[at] * 9} from={0} prefix="$" /></p>
      <div className="mt-4 flex h-20 items-end gap-1.5" role="group" aria-label="Sales by day" onPointerLeave={() => setAt(5)}>
        {days.map((value, i) => (
          <button key={i} type="button" aria-label={`${names[i]}, $${value * 9}`} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} className="flex h-full flex-1 items-end outline-none">
            <motion.span className={cn('block w-full origin-bottom rounded-t-[4px] transition-colors duration-300', i === at ? 'dx-brand-gradient' : 'bg-brand/14')} style={{ height: `${value}%` }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }} />
          </button>
        ))}
      </div>
    </div>
  );
}

function Tile({ title, text, index, tinted, className, children }: { title: string; text: string; index: number; /** Puts the colours behind this one. Use it once. */ tinted?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <Enter as="article" from="depth" index={index} stagger={0.1} className={cn('relative isolate flex min-w-0 flex-col gap-8 overflow-hidden rounded-3xl border bg-muted/50 p-6 sm:p-8', tinted && '[--muted-foreground:color-mix(in_oklab,var(--foreground)_78%,transparent)] border-transparent', className)}>
      {tinted && <MeshGradient palette="iris" />}
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 max-w-sm text-muted-foreground">{text}</p>
      </div>
      <div className="mt-auto">{children}</div>
    </Enter>
  );
}

/** Five features, each shown with a piece of the real screen. */
export function FeatureBento({ className, title = 'The jobs you do every day, done in fewer steps', text = 'No setup course. Most shops take their first order the same evening.' }: FeatureBentoProps) {
  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <TextReveal as="h2" variant="mask" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</TextReveal>
          <Enter as="p" delay={0.15} className="mt-3 text-lg text-muted-foreground">{text}</Enter>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-6">
          <Tile className="md:col-span-6 lg:col-span-4" index={0} tinted title="A message becomes an order" text="Read the chat and fill the order beside it. The customer gets a payment link in the same thread.">
            <ChatScene />
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" index={1} title="Stock that warns you" text="See what runs out before a customer asks for it.">
            <StockScene />
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" index={0} title="Couriers side by side" text="Compare the price and the day, then book with one press.">
            <CourierScene />
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" index={1} title="Money in by morning" text="Each day's sales reach your bank the next day.">
            <SalesScene />
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" index={2} title="Give each person a role" text="Packers see parcels. Only you see the profit.">
            <ul className={cn(panel, 'divide-y text-sm')}>
              {team.map(([name, role], i) => (
                <Enter as="li" key={name} from="left" index={i} delay={0.4} className="flex items-center gap-3 p-3.5">
                  <Avatar size="sm" ring="none"><AvatarFallback name={name} /></Avatar>
                  <span className="min-w-0 flex-1 truncate font-medium">{name}</span><span className="text-muted-foreground">{role}</span>
                </Enter>
              ))}
            </ul>
          </Tile>
        </div>
      </div>
    </section>
  );
}
