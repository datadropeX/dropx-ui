'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Close } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Zone = { name: string; price: number; color: string; /** The rows in it, like "ABC". */ rows: string };

type EventSeatsProps = {
  className?: string;
  title?: string;
  artist?: string;
  when?: string;
  place?: string;
  /** The stage from the middle of the hall. */
  photo?: { src: string; alt: string };
  zones?: Zone[];
  seatsInRow?: number;
  /** Seats that are gone, like "C7". */
  taken?: string[];
  /** The most seats in one order. */
  most?: number;
  onBuy?: (seats: string[], total: number) => unknown;
};

const defaultZones: Zone[] = [
  { name: 'Close', price: 120, color: '#e8b55b', rows: 'ABC' },
  { name: 'Middle', price: 84, color: '#d8695c', rows: 'DEFG' },
  { name: 'Back', price: 52, color: '#8ea3c4', rows: 'HJK' },
];
const defaultPhoto = { src: '/media/event-stage.webp', alt: 'A grand piano under one light on a wooden stage' };
const defaultTaken = 'A4 A5 A9 A10 A11 A14 B3 B8 B9 B12 B13 B14 C2 C6 C7 C10 C15 D5 D6 D7 D12 E1 E2 E9 E10 E15 F4 F11 F12 G8 G9 H3 H13 J6 J7 K10'.split(' ');

// Bodoni Moda, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Bodoni Moda';font-display:swap;src:url('/media/fonts/bodoni-moda.woff2') format('woff2')}";
const display = 'font-[family-name:Bodoni_Moda,serif] font-normal';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-white';
const wait = () => new Promise((done) => setTimeout(done, 1000));

/** Choose seats and see the stage from each one. Closer rows bring it nearer, side seats shift the view. */
export function EventSeats({
  className,
  title = 'Night Piano',
  artist = 'Ilse Marchetti plays Satie, Ravel and a few of her own',
  when = 'Saturday 16 May, 8 PM',
  place = 'Alder Hall, Lisbon',
  photo = defaultPhoto,
  zones = defaultZones,
  seatsInRow = 16,
  taken = defaultTaken,
  most = 6,
  onBuy = wait,
}: EventSeatsProps) {
  const reduce = useReducedMotion();
  const grid = React.useRef<HTMLDivElement>(null);
  const rows = zones.flatMap((zone) => [...zone.rows].map((name) => ({ name, zone })));
  const middle = Math.ceil(seatsInRow / 2);
  const [seats, setSeats] = React.useState<string[]>([`E${middle - 2}`, `E${middle - 1}`].filter((id) => !taken.includes(id)));
  const [look, setLook] = React.useState(`E${middle - 1}`);
  const [cursor, setCursor] = React.useState(`E${middle - 1}`);
  const [state, setState] = React.useState<'open' | 'sending' | 'sold' | 'failed'>('open');
  const zoneOf = (id: string) => rows.find((row) => row.name === id[0])!.zone;
  const total = seats.reduce((sum, id) => sum + zoneOf(id).price, 0);

  const depth = rows.findIndex((row) => row.name === look[0]) / Math.max(1, rows.length - 1);
  const side = (Number(look.slice(1)) - (seatsInRow + 1) / 2) / (seatsInRow / 2);
  const view = { scale: 2.05 - depth * 0.95, x: `${side * (11 - depth * 7)}%`, rotateY: side * -9 * (1 - depth * 0.5) };

  function toggle(id: string) {
    setState('open');
    setLook(id);
    setCursor(id);
    if (seats.includes(id)) setSeats(seats.filter((seat) => seat !== id));
    else if (seats.length < most) setSeats([...seats, id]);
  }
  function onKeyDown(event: React.KeyboardEvent) {
    const row = rows.findIndex((item) => item.name === cursor[0]);
    const seat = Number(cursor.slice(1));
    const [r, s] = { ArrowLeft: [row, seat - 1], ArrowRight: [row, seat + 1], ArrowUp: [row - 1, seat], ArrowDown: [row + 1, seat] }[event.key as 'ArrowUp'] ?? [];
    if (r === undefined || s === undefined) return;
    event.preventDefault();
    if (!rows[r] || s < 1 || s > seatsInRow) return;
    const id = `${rows[r].name}${s}`;
    setCursor(id);
    setLook(id);
    grid.current?.querySelector<HTMLElement>(`[data-seat="${id}"]`)?.focus();
  }
  async function buy() {
    setState('sending');
    try {
      await onBuy(seats, total);
      setState('sold');
    } catch {
      setState('failed');
    }
  }

  return (
    <section className={cn('overflow-clip bg-[#0c0807] pb-10 text-[#f7eee6] lg:pb-14', className)}>
      <style href="dropx-bodoni-moda" precedence="default">{font}</style>
      <div className="relative h-[480px] overflow-hidden [perspective:1200px] lg:h-[540px]">
        <motion.img src={photo.src} alt={photo.alt} initial={false} animate={view} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 60, damping: 18 }} style={{ originX: 0.527, originY: 0.56 }} className="absolute top-[64%] left-1/2 -mt-[max(33.4vw,280px)] -ml-[max(50vw,420px)] h-auto w-[max(100vw,840px)] max-w-none lg:top-1/2" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(#0c0807a6,transparent_45%,transparent_72%,#0c0807)] lg:bg-[linear-gradient(90deg,#0c0807e0,transparent_48%),linear-gradient(transparent_72%,#0c0807)]" />
        <div className="absolute inset-0 mx-auto flex w-[min(1240px,100%-40px)] flex-col justify-between py-7 lg:py-11">
          <div>
            <TextReveal as="h2" variant="mask" trigger="load" className={cn('max-w-[5em] text-[58px] leading-[0.92] tracking-[-0.03em] lg:text-[min(9vw,132px)]', display)}>{title}</TextReveal>
            <Enter delay={0.3}><p className="mt-4 max-w-[30ch] text-lg leading-normal">{artist}</p></Enter>
          </div>
          <p aria-live="polite" className="text-[15px]">The stage from <b className="font-semibold">row {look[0]}, seat {look.slice(1)}</b></p>
        </div>
      </div>

      <div className="mx-auto grid w-[min(1240px,100%-40px)] gap-8 pt-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
        <div className="min-w-0">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {zones.map((zone) => <li key={zone.name} className="flex items-center gap-2"><span aria-hidden style={{ background: zone.color }} className="size-3.5 rounded-[4px]" /> {zone.name}, ${zone.price}</li>)}
            <li className="flex items-center gap-2 text-[#f7eee6b0]"><span aria-hidden className="size-3.5 rounded-[4px] bg-[#f7eee624]" /> Taken</li>
          </ul>
          <div className="-mx-5 mt-5 overflow-x-auto px-5 [scrollbar-width:thin]">
            <div ref={grid} role="group" aria-label="Seats" onKeyDown={onKeyDown} className="mx-auto grid w-max gap-1.5 pt-6 pb-4 lg:w-full lg:gap-2">
              {rows.map(({ name, zone }, r) => (
                <div key={name} className="flex items-center justify-center gap-1 lg:gap-1.5" style={{ marginTop: r && rows[r - 1].zone !== zone ? 14 : 0 }}>
                  <span aria-hidden className="w-5 text-sm text-[#f7eee6a0]">{name}</span>
                  {Array.from({ length: seatsInRow }, (_, i) => {
                    const id = `${name}${i + 1}`;
                    const gone = taken.includes(id);
                    const mine = seats.includes(id);
                    const bend = ((i - (seatsInRow - 1) / 2) / (seatsInRow / 2)) ** 2;
                    return (
                      <button
                        key={id}
                        type="button"
                        data-seat={id}
                        tabIndex={id === cursor ? 0 : -1}
                        aria-pressed={mine}
                        aria-disabled={gone || undefined}
                        aria-label={`Row ${name}, seat ${i + 1}, ${gone ? 'taken' : `$${zone.price}`}`}
                        onClick={() => { if (!gone) toggle(id); }}
                        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setLook(id); }}
                        onPointerLeave={(event) => { if (event.pointerType === 'mouse' && seats.length) setLook(seats[seats.length - 1]); }}
                        style={{ '--zone': zone.color, translate: `0 ${-bend * 20}px`, marginLeft: i === middle ? 18 : undefined } as React.CSSProperties}
                        className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-t-[10px] rounded-b-[4px] text-[13px] font-medium tabular-nums transition-[background-color,scale,color] duration-150 lg:h-9 lg:w-auto lg:max-w-11 lg:flex-1', gone ? 'cursor-not-allowed bg-[#f7eee61f] text-transparent' : mine ? 'bg-white text-[#0c0807]' : 'bg-(--zone) text-transparent hover:scale-110 hover:text-[#0c0807] focus-visible:text-[#0c0807]', ring, 'focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0807]')}
                      >{i + 1}</button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <Enter as="aside" from="right" aria-label="Your seats" className="h-fit rounded-2xl bg-[#1d1512] p-5 lg:p-6">
          <p className="font-semibold">{when}</p>
          <p className="text-[#f7eee6bf]">{place}</p>
          <ul className="mt-4 min-h-[104px] border-t border-[#f7eee61f] pt-2">
            <AnimatePresence initial={false}>
              {seats.map((id) => (
                <motion.li key={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                  <div className="flex h-12 items-center gap-3"><span aria-hidden style={{ background: zoneOf(id).color }} className="size-3.5 rounded-[4px]" /> Row {id[0]}, seat {id.slice(1)} <span className="ml-auto tabular-nums">${zoneOf(id).price}</span> <button type="button" aria-label={`Give back row ${id[0]}, seat ${id.slice(1)}`} onClick={() => toggle(id)} className={cn('-mr-2 grid size-10 place-items-center rounded-lg text-[#f7eee6b0] hover:bg-white/10 hover:text-white', ring)}><Close size={16} /></button></div>
                </motion.li>
              ))}
            </AnimatePresence>
            {!seats.length && <li className="py-6 text-[#f7eee6bf]">Press a seat to see the stage from there.</li>}
          </ul>
          <p className="mt-3 flex items-end justify-between border-t border-[#f7eee61f] pt-4"><span>Total</span> <span className={cn('text-[40px] leading-none', display)}>$<RollingNumber value={total} /></span></p>
          <button type="button" disabled={!seats.length || state === 'sending'} onClick={buy} className={cn('mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#f7eee6] font-semibold text-[#1a0f0b] transition-transform focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d1512] enabled:active:scale-[0.98] disabled:opacity-45', ring)}>
            {state === 'sold' ? <><Check size={18} /> Enjoy the evening</> : { open: seats.length ? `Buy ${seats.length} ${seats.length === 1 ? 'ticket' : 'tickets'}` : 'No seats yet', sending: 'Holding your seats', failed: 'Try again' }[state]}
          </button>
          <p role="status" className="mt-3 text-center text-sm text-[#f7eee6bf]">{seats.length >= most ? `${most} seats is the most in one order.` : 'We hold them for 8 minutes.'}</p>
        </Enter>
      </div>
    </section>
  );
}
