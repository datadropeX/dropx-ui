'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Dish = { name: string; text: string; price: number; /** A plate from above, cut out in a circle. */ photo: string };

type HeroRestaurantProps = {
  className?: string;
  brand?: string;
  title?: string;
  text?: string;
  dishes?: Dish[];
  times?: string[];
  /** The table the plates stand on. */
  table?: string;
  links?: { label: string; href: string }[];
  onReserve?: (table: { dish: Dish; time: string }) => void;
};

const defaultDishes: Dish[] = [
  { name: 'Tagliatelle', text: 'Slow tomatoes, basil, aged pecorino', price: 19, photo: '/media/dish-tagliatelle.webp' },
  { name: 'Sea bass', text: 'Green beans, burnt lemon, herb oil', price: 27, photo: '/media/dish-sea-bass.webp' },
  { name: 'Chocolate tart', text: 'Raspberries and vanilla cream', price: 11, photo: '/media/dish-tart.webp' },
];
const defaultTimes = ['18:00', '19:30', '21:00'];
const defaultLinks = [{ label: 'Menu', href: '#menu' }, { label: 'Wine', href: '#wine' }, { label: 'Find us', href: '#find-us' }];

// Young Serif, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Young Serif';font-display:swap;src:url('/media/fonts/young-serif.woff2') format('woff2')}";
const display = 'font-[family-name:Young_Serif,serif] font-normal';
const colors = '[--ink:#fbf0df] [--nav-button:var(--ink)] [--nav-hover:#fbf0df1f] [--nav-ink:#2a140a] [--nav-line:#fbf0df38] [--nav-open:#3a1c0e] [--nav:#2a140a80]';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-(--ink)';

// Where a plate stands: served, next, and the one on its way back.
const places = [
  { left: '50%', top: '50%', scale: 1, zIndex: 3 },
  { left: '118%', top: '96%', scale: 0.62, zIndex: 2 },
  { left: '112%', top: '-6%', scale: 0.5, zIndex: 1 },
];

/** A restaurant hero on a real table. The plates roll round it, and the served one tells you what it is. */
export function HeroRestaurant({
  className,
  brand = 'Olmo',
  title = 'Pull up a chair, the oven is on',
  text = 'A small room, one long table and a kitchen that changes its mind every Tuesday.',
  dishes = defaultDishes,
  times = defaultTimes,
  table = '/media/table-top.webp',
  links = defaultLinks,
  onReserve,
}: HeroRestaurantProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [turn, setTurn] = React.useState(0);
  const [time, setTime] = React.useState(times[Math.min(1, times.length - 1)]);
  const [held, setHeld] = React.useState(false);
  const count = dishes.length;
  const served = ((turn % count) + count) % count;
  const dish = dishes[served];
  const roll = (step: number) => { setTurn(turn + step); setHeld(false); };

  return (
    <section className={cn('relative isolate flex min-h-[1010px] flex-col overflow-clip bg-[#3a1c0e] text-(--ink) lg:min-h-[860px]', colors, className)}>
      <style href="dropx-young-serif" precedence="default">{font}</style>
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <img src={table} alt="" className="absolute top-0 right-0 h-full w-[124%] max-w-none object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#1d0c04c2,#1d0c0470_48%,transparent_70%)]" />
      </div>

      <GlassNav className="mt-3.5" brand={brand} brandClassName={cn(display, 'text-2xl tracking-normal')} links={links} action={{ label: 'Book', href: '#book' }} />

      <div className="mx-auto grid w-[min(1240px,100%-40px)] flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <div className="relative z-10 flex flex-col pt-9 lg:pt-14 lg:pb-9">
          <TextReveal as="h1" variant="mask" trigger="load" className={cn('max-w-[9em] text-[44px] leading-[1.04] tracking-[-0.02em] text-balance lg:text-[min(5.9vw,80px)]', display)}>{title}</TextReveal>
          <Enter delay={0.35}><p className="mt-5 max-w-[38ch] text-lg leading-normal">{text}</p></Enter>

          <Enter delay={0.5} className="mt-auto max-lg:hidden">
            <Serving {...{ dish, held, time, times, uid, setTime, setHeld }} onReserve={() => onReserve?.({ dish, time })} />
          </Enter>
        </div>

        <motion.div
          className="relative mx-auto aspect-square w-[min(82vw,420px)] cursor-grab touch-pan-y self-center active:cursor-grabbing lg:w-full lg:max-w-[620px]"
          onPanEnd={(_, { offset }) => { if (Math.abs(offset.x) > 40) roll(offset.x < 0 ? 1 : -1); }}
          initial={reduce ? false : { x: '45%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {dishes.map((item, i) => {
            const place = (i - served + count) % count;
            return (
              <motion.img
                key={item.name}
                src={item.photo}
                alt={place === 0 ? item.name : ''}
                draggable={false}
                initial={false}
                animate={{ ...places[Math.min(place, 2)], opacity: place > 2 ? 0 : 1, rotate: turn * -120 + i * 120 }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 60, damping: 15, zIndex: { duration: 0 } }}
                style={{ x: '-50%', y: '-50%' }}
                className="absolute w-full max-w-none rounded-full shadow-[18px_30px_50px_#140702b8] select-none"
              />
            );
          })}
          <div className="absolute -bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 lg:bottom-2">
            <button type="button" aria-label="Dish before" onClick={() => roll(-1)} className={cn('grid size-12 place-items-center rounded-full bg-(--ink) text-[#2a140a] transition-transform active:scale-95', ring)}><ArrowLeft size={20} /></button>
            <button type="button" aria-label="Next dish" onClick={() => roll(1)} className={cn('grid size-12 place-items-center rounded-full bg-(--ink) text-[#2a140a] transition-transform active:scale-95', ring)}><ArrowRight size={20} /></button>
          </div>
        </motion.div>

        <div className="relative z-10 pt-5 pb-7 lg:hidden">
          <Serving {...{ dish, held, time, times, setTime, setHeld }} uid={`${uid}-phone`} onReserve={() => onReserve?.({ dish, time })} />
        </div>
      </div>
    </section>
  );
}

function Serving({ dish, held, time, times, uid, setTime, setHeld, onReserve }: { dish: Dish; held: boolean; time: string; times: string[]; uid: string; setTime: (time: string) => void; setHeld: (held: boolean) => void; onReserve: () => void }) {
  return (
    <div className="max-w-[470px] rounded-2xl border border-[#fbf0df38] bg-[#2a140ab8] p-4 backdrop-blur-lg">
      <div aria-live="polite" className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={dish.name} initial={{ y: 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.25 }} className="flex items-start justify-between gap-4">
            <p><span className={cn('block text-[27px] leading-tight', display)}>{dish.name}</span><span className="mt-1 block opacity-85">{dish.text}</span></p>
            <p className={cn('text-[27px] leading-tight tabular-nums', display)}>${dish.price}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <div role="group" aria-label="Time" className="flex flex-1 gap-0.5 rounded-xl bg-[#fbf0df1a] p-1">
          {times.map((option) => (
            <button key={option} type="button" aria-pressed={option === time} onClick={() => { setTime(option); setHeld(false); }} className={cn('relative isolate h-11 flex-1 rounded-lg px-3 font-medium tabular-nums transition-colors', option === time ? 'text-[#2a140a]' : 'hover:bg-[#fbf0df1a]', ring)}>
              {option === time && <motion.span layoutId={uid} className="absolute inset-0 -z-10 rounded-lg bg-(--ink)" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              {option}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => { setHeld(true); onReserve(); }} className={cn('flex h-13 min-w-40 flex-1 items-center justify-center gap-2 rounded-xl bg-[#e0532a] px-5 font-semibold text-[#210b03] transition-transform focus-visible:ring-offset-2 active:scale-[0.98]', ring)}>
          {held ? <><Check size={18} /> Held for {time}</> : 'Reserve a table'}
        </button>
      </div>
    </div>
  );
}
