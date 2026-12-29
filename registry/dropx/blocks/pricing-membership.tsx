'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Plan = { name: string; price: number; note: string; perks: string[]; photo: string };

type PricingMembershipProps = {
  className?: string;
  brand?: string;
  title?: string;
  plans?: Plan[];
  /** Months paid in a yearly plan. Ten means two are free. */
  monthsPerYear?: number;
  note?: string;
  onStart?: (plan: Plan, billing: 'monthly' | 'yearly') => void;
};

const defaultPlans: Plan[] = [
  { name: 'Linen', price: 48, note: 'One visit a month', perks: ['One 60 minute massage', 'Pool and steam on the day', '10% off oils'], photo: '/media/cloth-linen.webp' },
  { name: 'Silk', price: 86, note: 'Two visits a month', perks: ['Two treatments, up to 90 minutes', 'Pool and steam any weekday', 'A guest pass each season'], photo: '/media/cloth-silk.webp' },
  { name: 'Wool', price: 140, note: 'As often as you like', perks: ['Four treatments, any length', 'Pool and steam every day', 'Robe and locker kept for you'], photo: '/media/cloth-wool.webp' },
];

// Newsreader, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Newsreader';font-weight:200 800;font-display:swap;src:url('/media/fonts/newsreader.woff2') format('woff2')}";
const display = 'font-[family-name:Newsreader,serif] font-normal';
const colors = '[--ink:#1b1f1a] [--line:#dfe2dc] [--page:#fbfbfa] [--quiet:#5d645a] dark:[--ink:#f1f3ee] dark:[--line:#2b302a] dark:[--page:#0f110f] dark:[--quiet:#a3aaa0]';
const ease = [0.2, 0.8, 0.2, 1] as const;
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-(--ink)';

/** Membership plans, each with its own cloth. The photo changes and the price rolls as you choose. */
export function PricingMembership({
  className,
  brand = 'Stillwater Spa',
  title = 'Come often, and come back softer',
  plans = defaultPlans,
  monthsPerYear = 10,
  note = 'Pause for a month whenever you travel.',
  onStart,
}: PricingMembershipProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [index, setIndex] = React.useState(Math.min(1, plans.length - 1));
  const [billing, setBilling] = React.useState<'monthly' | 'yearly'>('monthly');
  const plan = plans[index];
  const cost = (item: Plan) => (billing === 'yearly' ? Math.round((item.price * monthsPerYear) / 12) : item.price);

  return (
    <section className={cn('bg-(--page) text-(--ink)', colors, className)}>
      <style href="dropx-newsreader" precedence="default">{font}</style>
      <div className="mx-auto grid max-w-[1440px] gap-2 p-3 md:min-h-[800px] md:grid-cols-2 md:gap-[clamp(24px,5vw,76px)] md:p-5">
        <div className="relative isolate flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[18px] p-[22px] text-white md:p-[30px]">
          <AnimatePresence initial={false}>
            <motion.img key={plan.photo} src={plan.photo} alt="" className="absolute inset-0 -z-20 size-full object-cover" initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.18 }} animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, zIndex: -19 }} exit={{ zIndex: -20, opacity: 0.99 }} transition={{ duration: reduce ? 0 : 1.1, ease }} />
          </AnimatePresence>
          <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(#0006,transparent_34%,transparent_50%,#0009)]" />
          <p className={cn('text-[25px]', display)}>{brand}</p>
          <div>
            <RollingNumber value={cost(plan)} prefix="$" className={cn('-ml-[0.03em] text-[max(110px,min(14.5vw,216px))] leading-[0.95] tracking-[-0.06em]', display)} />
            <p className="mt-3 text-lg">{plan.note}, {billing === 'yearly' ? 'paid once a year' : 'paid monthly'}</p>
          </div>
        </div>

        <div className="flex max-w-[600px] flex-col justify-center px-2 py-7 md:py-10 md:pr-[clamp(4px,4vw,60px)] md:pl-0">
          <TextReveal as="h2" variant="mask" className={cn('text-[38px] leading-[1.02] tracking-[-0.035em] text-balance md:text-[min(4.6vw,62px)]', display)}>{title}</TextReveal>
          <Enter delay={0.2}>
            <div role="group" aria-label="Billing" className="mt-6 mb-[22px] flex w-fit rounded-xl border border-(--line) p-1">
              {(['monthly', 'yearly'] as const).map((item) => (
                <button key={item} type="button" aria-pressed={item === billing} onClick={() => setBilling(item)} className={cn('relative isolate h-10 rounded-lg px-5 font-medium capitalize', ring)}>
                  {item === billing && <motion.span layoutId={`${uid}-billing`} className="absolute inset-0 -z-10 rounded-lg bg-(--line)" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                  {item}
                </button>
              ))}
            </div>
          </Enter>
          {plans.map((item, i) => {
            const on = i === index;
            return (
              <Enter key={item.name} index={i} delay={0.3} className="border-t border-(--line) last-of-type:border-b">
                <button type="button" aria-expanded={on} aria-controls={`${uid}-${i}`} onClick={() => setIndex(i)} className={cn('flex w-full items-baseline justify-between rounded-md py-[18px] text-left transition-[padding,opacity] duration-500 ease-dx-out', on ? 'opacity-100' : 'opacity-60 hover:pl-2 hover:opacity-85', ring)}>
                  <span className={cn('text-[29px] leading-tight tracking-[-0.02em]', display)}>{item.name}</span>
                  <span className="font-medium tabular-nums">${cost(item)}</span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.ul id={`${uid}-${i}`} className="overflow-hidden text-(--quiet)" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: reduce ? 0 : 0.55, ease }}>
                      {item.perks.map((perk) => <li key={perk} className="flex items-center gap-[11px] py-[5px] last:pb-[22px]"><Check size={17} className="shrink-0 text-(--ink)" />{perk}</li>)}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </Enter>
            );
          })}
          <button type="button" onClick={() => onStart?.(plan, billing)} className={cn('mt-6 h-[54px] rounded-xl bg-(--ink) font-semibold text-(--page) transition-transform focus-visible:ring-offset-2 active:scale-[0.99]', ring)}>Start with {plan.name}</button>
          <p className="mt-3 text-[15px] text-(--quiet)">{note}</p>
        </div>
      </div>
    </section>
  );
}
