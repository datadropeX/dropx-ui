'use client';

import * as React from 'react';
import { animate, AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react';
import { Check, Minus, Plus, UsersGroup } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type RoomTable = {
  id: string;
  name: string;
  note: string;
  seats: number;
  /** Where it stands in the photo, 0 to 100 from the top left. */
  x: number;
  y: number;
  /** Times that are gone. */
  taken?: string[];
};

type TableBookingProps = {
  className?: string;
  title?: string;
  text?: string;
  /** Your room, three wide by two high. */
  photo?: { src: string; alt: string };
  tables?: RoomTable[];
  days?: string[];
  times?: string[];
  maxGuests?: number;
  /** Save the booking here. Throw when the table has just gone. */
  onBook?: (booking: { table: RoomTable; day: string; time: string; guests: number }) => unknown;
};

const defaultTables: RoomTable[] = [
  { id: 'front', name: 'The front table', note: 'By the lamp, closest to the door', seats: 2, x: 43, y: 67, taken: ['20:00'] },
  { id: 'window', name: 'The window', note: 'Looks over the hills at sunset', seats: 2, x: 24.5, y: 50, taken: ['19:00'] },
  { id: 'corner', name: 'The corner', note: 'The quiet one, for long talks', seats: 3, x: 56.5, y: 42, taken: ['18:00', '21:00'] },
  { id: 'arch', name: 'By the arch', note: 'Round enough for a small party', seats: 6, x: 79, y: 46.5, taken: ['21:00'] },
];
const defaultPhoto = { src: '/media/restaurant-room.webp', alt: 'A candlelit dining room with four set tables and a view of the hills at dusk' };

// Young Serif, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Young Serif';font-display:swap;src:url('/media/fonts/young-serif.woff2') format('woff2')}";
const display = 'font-[family-name:Young_Serif,serif] font-normal';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-[#ffd9a0]';
const wait = () => new Promise((done) => setTimeout(done, 900));

function Chips({ label, options, value, closed = [], onChange }: { label: string; options: string[]; value: string; closed?: string[]; onChange: (value: string) => void }) {
  const uid = React.useId();
  return (
    <div role="group" aria-label={label} className="flex rounded-xl bg-white/8 p-1">
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === value} disabled={closed.includes(option)} onClick={() => onChange(option)} className={cn('relative isolate h-11 flex-1 rounded-lg px-2.5 text-[15px] font-medium whitespace-nowrap tabular-nums transition-colors disabled:line-through disabled:opacity-45', option === value ? 'text-[#241207]' : 'enabled:hover:bg-white/10', ring)}>
          {option === value && <motion.span layoutId={uid} className="absolute inset-0 -z-10 rounded-lg bg-[#ffd9a0]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          {option}
        </button>
      ))}
    </div>
  );
}

/** Pick the actual table in a photo of the room. The light follows the choice, and full tables step back. */
export function TableBooking({
  className,
  title = 'Which table is yours?',
  text = 'Press a table in the room. We keep it for you, not just a table like it.',
  photo = defaultPhoto,
  tables = defaultTables,
  days = ['Tonight', 'Fri 15', 'Sat 16'],
  times = ['18:00', '19:00', '20:00', '21:00'],
  maxGuests = 6,
  onBook = wait,
}: TableBookingProps) {
  const reduce = useReducedMotion();
  const [day, setDay] = React.useState(days[0]);
  const [time, setTime] = React.useState(times[Math.min(1, times.length - 1)]);
  const [guests, setGuests] = React.useState(2);
  const [picked, setPicked] = React.useState(tables[0].id);
  const [state, setState] = React.useState<'open' | 'sending' | 'booked' | 'gone'>('open');
  const free = (table: RoomTable, at = time, party = guests) => table.seats >= party && !(day === days[0] && table.taken?.includes(at));
  const table = tables.find((item) => item.id === picked && free(item)) ?? tables.find((item) => free(item));

  const x = useMotionValue(tables[0].x);
  const y = useMotionValue(tables[0].y);
  const zoom = useMotionValue(1);
  const origin = useMotionTemplate`${x}% ${y}%`;
  const shade = useMotionTemplate`radial-gradient(ellipse 26% 34% at ${x}% ${y}%, transparent 45%, #120702b0 100%)`;
  React.useEffect(() => {
    if (!table) return;
    const move = reduce ? { duration: 0 } : { duration: 1.1, ease: [0.3, 0, 0.1, 1] as const };
    const runs = [animate(x, table.x, move), animate(y, table.y, move), animate(zoom, 1.09, move)];
    return () => runs.forEach((run) => run.stop());
  }, [table, reduce, x, y, zoom]);

  const change = <T,>(set: (value: T) => void) => (value: T) => { set(value); setState('open'); };
  async function book() {
    if (!table) return;
    setState('sending');
    try {
      await onBook({ table, day, time, guests });
      setState('booked');
    } catch {
      setState('gone');
    }
  }

  return (
    <section className={cn('bg-[#1c0e06] text-[#fdf3e4]', className)}>
      <style href="dropx-young-serif" precedence="default">{font}</style>
      <div className="relative overflow-hidden">
        <div className="relative aspect-[3/2] max-h-[calc(100svh+120px)] w-full overflow-hidden lg:aspect-[1.72]">
          <motion.div style={{ scale: zoom, transformOrigin: origin }} className="absolute inset-x-0 top-1/2 aspect-[3/2] -translate-y-1/2">
            <img src={photo.src} alt={photo.alt} className="size-full" />
            <motion.div aria-hidden className="absolute inset-0" style={{ background: shade }} />
            {tables.map((item) => {
              const open = free(item);
              const on = item === table;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  disabled={!open}
                  aria-label={`${item.name}, seats ${item.seats}${open ? '' : ', not free'}`}
                  onClick={() => change(setPicked)(item.id)}
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  className={cn('group absolute grid size-11 -translate-1/2 place-items-center rounded-full lg:size-16', ring)}
                >
                  {on && <motion.span aria-hidden layoutId="table-ring" className="absolute inset-0 rounded-full border-2 border-[#ffd9a0]" transition={{ type: 'spring', stiffness: 200, damping: 24 }} />}
                  <span className={cn('grid size-8 place-items-center rounded-full text-sm font-semibold tabular-nums shadow-[0_3px_10px_#0006] transition-[background-color,color,scale] duration-300 lg:size-10 lg:text-base', on ? 'bg-[#ffd9a0] text-[#241207]' : open ? 'bg-[#fdf3e4] text-[#241207] group-hover:scale-110' : 'bg-[#1c0e06cc] text-[#fdf3e499] line-through')}>{item.seats}</span>
                </button>
              );
            })}
          </motion.div>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(#1c0e06b8,transparent_38%,transparent_66%,#1c0e06)]" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto w-[min(1240px,100%-40px)] pt-6 lg:pt-14">
          <TextReveal as="h2" variant="mask" className={cn('text-[32px] leading-none tracking-[-0.02em] lg:text-[72px]', display)}>{title}</TextReveal>
          <Enter delay={0.25}><p className="mt-4 max-w-[34ch] text-lg leading-normal max-lg:hidden">{text}</p></Enter>
        </div>
      </div>

      <Enter className="relative z-10 mx-auto w-[min(1240px,100%-40px)] pb-9 max-lg:pt-5 lg:-mt-24">
        <p className="mb-5 text-lg leading-normal lg:hidden">{text}</p>
        <div className="grid gap-5 rounded-2xl border border-white/14 bg-[#2a170cf0] p-4 backdrop-blur-lg lg:grid-cols-[1.1fr_2.6fr_1fr] lg:items-center lg:p-5">
          <div aria-live="polite" className="min-h-[52px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={table?.id ?? 'none'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <p className={cn('text-xl', display)}>{table?.name ?? 'All tables are full'}</p>
                <p className="mt-0.5 text-[15px] text-[#fdf3e4c4]">{table?.note ?? 'Try another time or a smaller party.'}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="grid gap-2 md:grid-cols-[auto_1fr_1.25fr]">
            <div className="flex items-center justify-between rounded-xl bg-white/8 p-1">
              <button type="button" aria-label="Fewer guests" disabled={guests === 1} onClick={() => change(setGuests)(guests - 1)} className={cn('grid size-11 place-items-center rounded-lg enabled:hover:bg-white/10 disabled:opacity-40', ring)}><Minus size={17} /></button>
              <span aria-live="polite" className="flex min-w-14 items-center justify-center gap-1.5 font-medium tabular-nums"><UsersGroup size={18} /> {guests}</span>
              <button type="button" aria-label="More guests" disabled={guests >= maxGuests} onClick={() => change(setGuests)(guests + 1)} className={cn('grid size-11 place-items-center rounded-lg enabled:hover:bg-white/10 disabled:opacity-40', ring)}><Plus size={17} /></button>
            </div>
            <Chips label="Day" options={days} value={day} onChange={change(setDay)} />
            <Chips label="Time" options={times} value={time} onChange={change(setTime)} />
          </div>
          <button type="button" disabled={!table || state === 'sending'} onClick={book} className={cn('flex h-13 items-center justify-center gap-2 rounded-xl bg-[#ffd9a0] px-5 font-semibold text-[#241207] transition-transform enabled:active:scale-[0.98] disabled:opacity-60', ring)}>
            {state === 'booked' ? <><Check size={18} /> Yours at {time}</> : { open: `Keep it for ${time}`, sending: 'One moment', gone: 'Just gone, pick another' }[state]}
          </button>
        </div>
      </Enter>
    </section>
  );
}
