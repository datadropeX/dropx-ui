'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Minus, Plus } from 'dropx-icons/react';
import { DateRangePicker, nightsBetween, type DateRange } from '@/registry/dropx/ui/date-picker';
import { Enter } from '@/registry/dropx/ui/enter';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type HotelRoom = { id: string; name: string; text: string; price: number; sleeps: number; facts: string[]; photo: { src: string; alt: string } };
type Rate = { id: string; name: string; text: string; /** Added to the price, like -0.15 for 15% less. */ change: number };

type HotelRoomsProps = {
  className?: string;
  title?: string;
  rooms?: HotelRoom[];
  rates?: Rate[];
  /** Return true for nights that are full. */
  isFull?: (day: Date) => boolean;
  onBook?: (stay: { room: HotelRoom; rate: Rate; dates: DateRange; guests: number; total: number }) => unknown;
};

const defaultRooms: HotelRoom[] = [
  { id: 'sea', name: 'Sea room', text: 'Doors that open to the bay, and breakfast on your own terrace.', price: 240, sleeps: 3, facts: ['38 m²', 'King bed', 'Terrace'], photo: { src: '/media/room-sea.webp', alt: 'A white bedroom with open doors to a terrace above the sea' } },
  { id: 'garden', name: 'Garden room', text: 'Cool stone floors and an olive tree at the window. The quiet side.', price: 175, sleeps: 2, facts: ['31 m²', 'Queen bed', 'Writing desk'], photo: { src: '/media/room-garden.webp', alt: 'A bedroom with green linen and a wide window onto a garden' } },
];
const defaultRates: Rate[] = [
  { id: 'free', name: 'Change your mind', text: 'Cancel free until the day before', change: 0 },
  { id: 'early', name: 'Sure thing', text: 'Pay now, no refunds, 15% less', change: -0.15 },
];

// Gilda Display, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Gilda Display';font-display:swap;src:url('/media/fonts/gilda-display.woff2') format('woff2')}";
const display = 'font-[family-name:Gilda_Display,serif] font-normal';
// The calendar takes these colours too, inside this block.
const colors = '[--ink:#2f3a2a] bg-[#f4efe6] text-(--ink)';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-(--ink) focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe6]';
const wait = () => new Promise((done) => setTimeout(done, 1000));
const never = () => () => {};
const inDays = (days: number) => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), now.getDate() + days); };

/** Two rooms side by side. The one you choose opens up, and the price follows the nights, the guests and the rate. */
export function HotelRooms({ className, title = 'Wake up on the side you like', rooms = defaultRooms, rates = defaultRates, isFull, onBook = wait }: HotelRoomsProps) {
  const reduce = useReducedMotion();
  const ready = React.useSyncExternalStore(never, () => true, () => false);
  const [pick, setPick] = React.useState(rooms[0].id);
  const [rate, setRate] = React.useState(rates[0]);
  const [guests, setGuests] = React.useState(2);
  const [dates, setDates] = React.useState<DateRange | null>();
  const [state, setState] = React.useState<'open' | 'sending' | 'booked' | 'failed'>('open');
  const room = rooms.find((item) => item.id === pick)!;
  // Read in the browser: a page built last month still offers the coming days.
  const stay = dates === undefined && ready ? { from: inDays(9), to: inDays(12) } : dates;
  const nights = stay?.to ? nightsBetween(stay.from, stay.to) : 0;
  const night = Math.round(room.price * (1 + rate.change));
  const total = night * nights;

  const change = <T,>(set: (value: T) => void) => (value: T) => { set(value); setState('open'); };
  function choose(next: HotelRoom) {
    change(setPick)(next.id);
    setGuests((now) => Math.min(now, next.sleeps));
  }
  async function book() {
    if (!stay?.to) return;
    setState('sending');
    try {
      await onBook({ room, rate, dates: stay, guests, total });
      setState('booked');
    } catch {
      setState('failed');
    }
  }

  return (
    <section className={cn('py-12 lg:py-20', colors, className)}>
      <style href="dropx-gilda-display" precedence="default">{font}</style>
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <TextReveal as="h2" variant="mask" className={cn('max-w-[11em] text-[42px] leading-[1.04] tracking-[-0.02em] text-balance lg:text-[72px]', display)}>{title}</TextReveal>

        <Enter delay={0.15} className="mt-8 flex h-[560px] flex-col gap-2.5 lg:mt-11 lg:h-[540px] lg:flex-row">
          {rooms.map((item) => {
            const on = item.id === pick;
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => choose(item)}
                initial={false}
                animate={{ flexGrow: on ? 3.4 : 1 }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 22 }}
                className={cn('group relative min-h-0 min-w-0 flex-1 basis-0 overflow-hidden rounded-2xl text-left text-white', ring)}
              >
                <motion.img src={item.photo.src} alt={item.photo.alt} initial={false} animate={{ scale: on ? 1 : 1.12 }} transition={{ duration: reduce ? 0 : 1.1, ease: [0.2, 0.8, 0.2, 1] }} className="absolute inset-0 size-full object-cover" />
                <span aria-hidden className={cn('absolute inset-0 transition-opacity duration-500', on ? 'bg-[linear-gradient(transparent_48%,#1a2116d9)]' : 'bg-[#1a211670] group-hover:opacity-60')} />
                <span className="absolute inset-x-0 bottom-0 block p-5 lg:p-7">
                  <span className={cn('block whitespace-nowrap text-[28px] leading-none lg:text-[40px]', display)}>{item.name}</span>
                  <motion.span initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.4, delay: on && !reduce ? 0.15 : 0 }} className="block overflow-hidden">
                    <span className="block w-[min(44ch,74vw)] pt-3 text-lg leading-snug">{item.text}</span>
                    <span className="mt-3 block text-[15px]">{item.facts.join(', ')}</span>
                  </motion.span>
                </span>
              </motion.button>
            );
          })}
        </Enter>

        <Enter delay={0.25} className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_1.25fr_1fr] lg:gap-10">
          <div>
            <p id="stay" className="font-semibold">Nights and guests</p>
            <DateRangePicker aria-labelledby="stay" value={stay ?? null} min={ready ? inDays(0) : undefined} isClosed={isFull} onValueChange={(next) => change(setDates)(next ?? null)} className="mt-3 [&_[data-slot=popover-trigger]]:h-13 [&_[data-slot=popover-trigger]]:rounded-xl [&_[data-slot=popover-trigger]]:bg-white [&_[data-slot=popover-trigger]]:text-base [&_[data-slot=popover-trigger]]:text-[#2f3a2a] [&_[data-slot=popover-trigger]]:shadow-none" />
            <div className="mt-2 flex h-13 items-center justify-between rounded-xl bg-white p-1">
              <button type="button" aria-label="Fewer guests" disabled={guests === 1} onClick={() => change(setGuests)(guests - 1)} className={cn('grid size-11 place-items-center rounded-lg enabled:hover:bg-[#2f3a2a12] disabled:opacity-35', ring)}><Minus size={17} /></button>
              <span aria-live="polite" className="font-medium tabular-nums">{guests} {guests === 1 ? 'guest' : 'guests'}</span>
              <button type="button" aria-label="More guests" disabled={guests >= room.sleeps} onClick={() => change(setGuests)(guests + 1)} className={cn('grid size-11 place-items-center rounded-lg enabled:hover:bg-[#2f3a2a12] disabled:opacity-35', ring)}><Plus size={17} /></button>
            </div>
          </div>
          <div role="radiogroup" aria-label="Rate">
            <p className="font-semibold">How sure are you?</p>
            <div className="mt-3 grid gap-2">
              {rates.map((item) => (
                <label key={item.id} className={cn('flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border-[1.5px] bg-white px-4 py-2 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-(--ink)', item === rate ? 'border-(--ink)' : 'border-transparent hover:border-[#2f3a2a40]')}>
                  <input type="radio" name="hotel-rate" className="sr-only" checked={item === rate} onChange={() => change(setRate)(item)} />
                  <span aria-hidden className={cn('grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-(--ink)', item === rate && 'bg-(--ink) text-white')}>{item === rate && <Check size={13} strokeWidth={3} />}</span>
                  <span className="flex-1 leading-tight"><span className="block font-medium">{item.name}</span><span className="text-sm text-[#5d6656]">{item.text}</span></span>
                  <span className="font-medium tabular-nums">${Math.round(room.price * (1 + item.change))}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end">
            <p className={cn('text-[52px] leading-none tracking-[-0.02em]', display)}>$<RollingNumber value={total} /></p>
            <p className="mt-2 text-[15px] text-[#5d6656] tabular-nums">{nights ? `${nights} ${nights === 1 ? 'night' : 'nights'} at $${night}, taxes in` : 'Pick the day you leave'}</p>
            <button type="button" disabled={!nights || state === 'sending'} onClick={book} className={cn('mt-4 flex h-13 items-center justify-center overflow-hidden rounded-xl bg-(--ink) px-6 font-semibold text-white transition-transform enabled:active:scale-[0.98] disabled:opacity-50', ring)}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={state} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.16 }} className="flex items-center gap-2">
                  {state === 'booked' && <Check size={18} />} {{ open: `Book the ${room.name.toLowerCase()}`, sending: 'One moment', booked: 'See you soon', failed: 'Try again' }[state]}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Enter>
      </div>
    </section>
  );
}
