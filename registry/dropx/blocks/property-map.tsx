'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Heart, Minus, Plus } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { Slider } from '@/registry/dropx/ui/slider';
import { cn } from '@/registry/dropx/lib/utils';

type Property = { id: string; name: string; area: string; price: number; beds: number; size: number; photo: string; href?: string; /** Its place on the map, 0 to 100 from the top left. */ x: number; y: number };

type PropertyMapProps = {
  className?: string;
  title?: string;
  homes?: Property[];
  /** Your own map. Without it, the block draws a small town. */
  map?: React.ReactNode;
  onSave?: (home: Property, saved: boolean) => void;
};

const defaultHomes: Property[] = [
  { id: 'brick', name: 'Station Row', area: 'Old Town', price: 640, beds: 3, size: 1180, photo: '/media/home-brick.webp', x: 34, y: 38 },
  { id: 'loft', name: 'The Dye House', area: 'Mill Quarter', price: 815, beds: 2, size: 1420, photo: '/media/home-loft.webp', x: 56, y: 58 },
  { id: 'lake', name: 'Birch Point', area: 'Lakeside', price: 980, beds: 3, size: 1310, photo: '/media/home-lake.webp', x: 79, y: 27 },
  { id: 'oak', name: 'Orchard Lane', area: 'Hartwell', price: 1480, beds: 4, size: 2640, photo: '/media/house-day.webp', x: 22, y: 76 },
];

const money = (thousands: number) => (thousands >= 1000 ? `$${(thousands / 1000).toFixed(2)}M` : `$${thousands}K`);
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** A made-up town: a river, a lake, parks and streets, in the colours of the theme. */
function Town() {
  const streets = ['M0 210 H330 L470 300 H800', 'M0 420 H250 L420 470 L800 440', 'M120 0 V640', 'M280 0 L300 250 L270 640', 'M470 0 V640', 'M620 250 L600 640', 'M0 90 H470', 'M0 560 H800', 'M470 120 L560 190', 'M0 320 H285', 'M200 0 V640', 'M380 220 V640', 'M470 380 L800 350', 'M540 300 V640', 'M700 300 V640'];
  return (
    <svg data-chart viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" aria-hidden className="size-full bg-[#eef0ea] dark:bg-[#15171b]">
      <g className="fill-[#cfe3c4] dark:fill-[#1c2b20]"><path d="M130 100 H270 V200 H130Z" /><path d="M390 480 L530 462 V552 H390Z" /><path d="M0 570 H110 V640 H0Z" /><path d="M500 0 H800 V230 Q690 260 610 215 Q540 170 500 120Z" /></g>
      <path d="M570 40 Q650 0 745 40 Q800 80 770 150 Q720 215 640 180 Q560 130 570 40Z" className="fill-[#b9d8ee] dark:fill-[#17324a]" />
      <path d="M640 170 Q560 260 440 330 T330 520 T340 660" fill="none" strokeWidth="26" className="stroke-[#b9d8ee] dark:stroke-[#17324a]" />
      <g fill="none" strokeLinecap="round" className="stroke-white dark:stroke-[#262a31]">
        {streets.map((d, i) => <path key={d} d={d} strokeWidth={i < 5 ? 11 : 5.5} />)}
      </g>
    </svg>
  );
}

/** Homes on a list and on a map that move together. Point at one and the map glides over to it. */
export function PropertyMap({ className, title = 'Homes near the water', homes = defaultHomes, map, onSave }: PropertyMapProps) {
  const reduce = useReducedMotion();
  const top = Math.ceil(Math.max(...homes.map((home) => home.price)) / 100) * 100;
  const low = Math.floor(Math.min(...homes.map((home) => home.price)) / 100) * 100;
  const [budget, setBudget] = React.useState(top);
  const [beds, setBeds] = React.useState(0);
  const [at, setAt] = React.useState<string>();
  const [zoom, setZoom] = React.useState(1);
  const [saved, setSaved] = React.useState<string[]>([]);
  const cards = React.useRef(new Map<string, HTMLLIElement>());
  const shown = homes.filter((home) => home.price <= budget && home.beds >= beds);
  const home = shown.find((item) => item.id === at);
  const scale = Math.max(zoom, home ? 1.35 : 1);
  // Keeps the map edge outside the frame while it moves.
  const room = ((scale - 1) / 2) * 100;
  const shift = (place: number) => Math.min(room, Math.max(-room, (50 - place) * scale));

  function pick(id: string) {
    setAt(id);
    cards.current.get(id)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }
  function save(item: Property) {
    const now = !saved.includes(item.id);
    setSaved(now ? [...saved, item.id] : saved.filter((id) => id !== item.id));
    onSave?.(item, now);
  }

  return (
    <section className={cn('bg-background', className)}>
      <div className="mx-auto grid max-w-[1400px] lg:h-[820px] lg:grid-cols-[minmax(0,540px)_1fr]">
        <div className="flex min-h-0 min-w-0 flex-col px-5 pt-8 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p id="budget" className="flex justify-between text-sm"><span className="text-muted-foreground">Up to</span> <span className="font-semibold tabular-nums">{money(budget)}</span></p>
              <Slider aria-labelledby="budget" variant="mono" className="mt-3" min={low + 100} max={top} step={20} value={[budget]} onValueChange={([value]) => setBudget(value)} />
            </div>
            <div role="group" aria-label="Bedrooms" className="flex rounded-lg bg-secondary p-1">
              {[0, 3, 4].map((count) => <button key={count} type="button" aria-pressed={beds === count} onClick={() => setBeds(count)} className={cn('h-9 rounded-md px-3 text-sm font-medium transition-colors', beds === count ? 'bg-card shadow-dx-1' : 'hover:bg-card/60', ring)}>{count ? `${count}+ beds` : 'Any'}</button>)}
            </div>
          </div>
          <p role="status" className="mt-5 text-sm text-muted-foreground">{shown.length} {shown.length === 1 ? 'home' : 'homes'}</p>

          <ul className="-mx-5 mt-2 flex min-h-0 snap-x gap-3 overflow-x-auto px-5 pb-5 lg:mx-0 lg:block lg:flex-1 lg:snap-none lg:overflow-x-hidden lg:overflow-y-auto lg:px-0 lg:[scrollbar-width:thin]">
            {shown.map((item, i) => (
              <li
                key={item.id}
                ref={(element) => { if (element) cards.current.set(item.id, element); else cards.current.delete(item.id); }}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setAt(item.id)}
                onFocus={() => setAt(item.id)}
                className="w-[min(300px,80vw)] shrink-0 snap-center lg:w-auto lg:pr-3"
              >
                <Enter index={i} className={cn('relative grid gap-3 rounded-xl p-2 transition-colors duration-300 lg:grid-cols-[190px_1fr] lg:gap-4', at === item.id ? 'bg-muted' : 'max-lg:bg-muted/60')}>
                  <div className="aspect-[3/2] overflow-hidden rounded-lg"><img src={item.photo} alt="" loading="lazy" className={cn('size-full object-cover transition-transform duration-700 ease-out', at === item.id && 'scale-[1.06]')} /></div>
                  <div className="flex flex-col px-1 pb-1 lg:py-1.5 lg:pr-3 lg:pl-0">
                    <p className="flex items-start justify-between gap-2"><span className="text-xl font-semibold tracking-tight tabular-nums">{money(item.price)}</span>
                      <button type="button" aria-label={`Save ${item.name}`} aria-pressed={saved.includes(item.id)} onClick={() => save(item)} className={cn('relative z-10 -mt-1.5 -mr-1.5 grid size-10 place-items-center rounded-lg transition-[background-color,transform] hover:bg-foreground/8 active:scale-90', ring)}><Heart size={20} className={cn(saved.includes(item.id) && 'fill-destructive text-destructive')} /></button>
                    </p>
                    <a href={item.href ?? `#${item.id}`} className="mt-0.5 font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring">{item.name}</a>
                    <p className="text-sm text-muted-foreground">{item.area}</p>
                    <p className="mt-auto flex items-center gap-1 pt-2 text-sm tabular-nums">{item.beds} beds, {item.size.toLocaleString('en-US')} sq ft <ArrowRight size={16} className={cn('ml-auto transition-[opacity,translate] duration-300', at === item.id ? 'opacity-100' : '-translate-x-2 opacity-0')} /></p>
                  </div>
                </Enter>
              </li>
            ))}
            {!shown.length && <li className="py-14 text-center text-muted-foreground max-lg:w-full">Nothing at that price yet. <button type="button" onClick={() => { setBudget(top); setBeds(0); }} className={cn('rounded font-medium text-foreground underline underline-offset-4', ring)}>Show all homes</button></li>}
          </ul>
        </div>

        <div className="relative h-[440px] overflow-hidden max-lg:-order-1 lg:h-auto">
          <motion.div className="absolute inset-0" initial={false} animate={{ scale, x: `${home ? shift(home.x) : 0}%`, y: `${home ? shift(home.y) : 0}%` }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 60, damping: 17 }}>
            <div className="absolute inset-0">{map ?? <Town />}</div>
            {homes.map((item) => {
              const visible = shown.includes(item);
              const on = item.id === at;
              return (
                <div key={item.id} style={{ left: `${item.x}%`, top: `${item.y}%`, zIndex: on ? 2 : 1 }} className="absolute">
                  <motion.button
                    type="button"
                    initial={false}
                    animate={{ scale: visible ? (on ? 1.12 : 1) / scale : 0 }}
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 20 }}
                    tabIndex={visible ? 0 : -1}
                    aria-label={`${item.name}, ${money(item.price)}`}
                    aria-pressed={on}
                    onClick={() => pick(item.id)}
                    style={{ x: '-50%', y: '-100%', transformOrigin: '50% 100%' }}
                    className={cn('relative -mt-1.5 flex h-10 items-center rounded-lg px-3 text-sm font-semibold whitespace-nowrap tabular-nums shadow-dx-3 transition-colors after:absolute after:-bottom-1 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:rotate-45', on ? 'bg-primary text-primary-foreground after:bg-primary' : 'bg-card after:bg-card', ring)}
                  >{money(item.price)}</motion.button>
                </div>
              );
            })}
          </motion.div>
          <div className="absolute right-4 bottom-4 grid overflow-hidden rounded-lg bg-card shadow-dx-2">
            <button type="button" aria-label="Closer" disabled={zoom >= 2} onClick={() => setZoom(Math.min(2, scale + 0.35))} className={cn('grid size-11 place-items-center hover:bg-muted disabled:opacity-40', ring, 'focus-visible:ring-inset')}><Plus size={18} /></button>
            <button type="button" aria-label="Farther" disabled={scale <= 1} onClick={() => { setAt(undefined); setZoom(1); }} className={cn('grid size-11 place-items-center border-t hover:bg-muted disabled:opacity-40', ring, 'focus-visible:ring-inset')}><Minus size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
