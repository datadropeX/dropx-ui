'use client';

import * as React from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { Check, DarkMode, LightMode } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

/** A window that lights up at an hour, before the whole house is dark. Its box is in percent: left, top, right, bottom. */
type Lamp = { at: number; box: [number, number, number, number] };

type HeroEstateProps = {
  className?: string;
  brand?: string;
  title?: string;
  /** The same house from the same spot, by day and by night. Three wide by two high. */
  day?: { src: string; alt: string };
  night?: string;
  lamps?: Lamp[];
  price?: string;
  address?: string;
  facts?: { value: string; label: string }[];
  /** The hour it opens on. Default 10. */
  hour?: number;
  links?: { label: string; href: string }[];
  /** Gets the hour of the viewing, like 18.5 for half past six. */
  onBook?: (hour: number) => void;
};

const defaultLamps: Lamp[] = [
  { at: 16.6, box: [14.9, 58.5, 34.2, 81] },
  { at: 17.1, box: [42.6, 57.8, 57, 81.4] },
  { at: 17.5, box: [64.7, 58.4, 83.8, 81] },
  { at: 17.9, box: [15.3, 34.5, 35.8, 51.8] },
  { at: 18.2, box: [48, 34.5, 53.4, 51.6] },
  { at: 18.5, box: [64.2, 34.8, 81.3, 51.9] },
];
const defaultDay = { src: '/media/house-day.webp', alt: 'A stone and oak house with a gravel path and an old tree' };
const defaultFacts = [{ value: '4', label: 'bedrooms' }, { value: '3', label: 'baths' }, { value: '2,640', label: 'sq ft' }];
const defaultLinks = [{ label: 'Homes', href: '#homes' }, { label: 'Sell', href: '#sell' }, { label: 'Agents', href: '#agents' }];

// Tenor Sans, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Tenor Sans';font-display:swap;src:url('/media/fonts/tenor-sans.woff2') format('woff2')}";
const display = 'font-[family-name:Tenor_Sans,sans-serif] font-normal';
const colors = '[--ink:#1b2a22] [--nav-button:var(--ink)] [--nav-hover:#ffffff80] [--nav-ink:#fff] [--nav-line:#ffffff80] [--nav-open:#eef3f7] [--nav:#ffffff85]';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-(--ink)';
const start = 7;
const end = 22;

const clock = (hour: number) => {
  const minutes = Math.round((hour * 60) / 15) * 15;
  const h = Math.floor(minutes / 60);
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

function Light({ hour, src, lamp }: { hour: MotionValue<number>; src: string; lamp: Lamp }) {
  const [left, top, right, bottom] = lamp.box;
  const opacity = useTransform(hour, [lamp.at, lamp.at + 0.12], [0, 1]);
  return <motion.img src={src} alt="" style={{ opacity, clipPath: `inset(${top}% ${100 - right}% ${100 - bottom}% ${left}%)` }} className="absolute inset-0 size-full" />;
}

/** One house at every hour. Drag the sun down and the windows light up one by one, then book a viewing for that time. */
export function HeroEstate({
  className,
  brand = 'Fieldgate',
  title = 'See the house at your hour',
  day = defaultDay,
  night = '/media/house-night.webp',
  lamps = defaultLamps,
  price = '$1,480,000',
  address = '14 Orchard Lane, Hartwell',
  facts = defaultFacts,
  hour: open = 10,
  links = defaultLinks,
  onBook,
}: HeroEstateProps) {
  const reduce = useReducedMotion();
  const hour = useMotionValue(open);
  const [shown, setShown] = React.useState(open);
  const [booked, setBooked] = React.useState(false);
  const touched = React.useRef(false);
  const stop = React.useRef(() => {});
  const scene = React.useRef<HTMLElement>(null);
  useMotionValueEvent(hour, 'change', (at) => setShown(Math.round(at * 4) / 4));

  const dark = useTransform(hour, [17.6, 20.2], [0, 1]);
  const dusk = useTransform(hour, [7, 9, 15.5, 18.3, 20], [0.55, 0, 0, 0.8, 0]);
  const ink = useTransform(hour, [18.7, 19.2], ['#1b2a22', '#ffffff']);
  const place = useTransform(hour, (at) => `${((at - start) / (end - start)) * 100}%`);
  const late = shown >= 18.75;

  // Once, a short look at the evening, so people see what the slider does.
  React.useEffect(() => {
    const element = scene.current;
    if (reduce || !element) return;
    let run: ReturnType<typeof animate> | undefined;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || touched.current) return;
      watch.disconnect();
      run = animate(hour, [open, 19.75], { delay: 1.2, duration: 3.6, ease: 'easeInOut' });
      stop.current = () => run?.stop();
    }, { threshold: 0.4 });
    watch.observe(element);
    return () => { watch.disconnect(); run?.stop(); };
  }, [hour, open, reduce]);

  return (
    <motion.section ref={scene} style={{ color: ink }} className={cn('relative isolate flex flex-col overflow-clip bg-[#1b2a22] lg:h-[max(900px,66vw)]', colors, className)}>
      <style href="dropx-tenor-sans" precedence="default">{font}</style>
      <div className="relative h-[600px] lg:absolute lg:inset-0 lg:h-auto">
        <div className="absolute inset-0 -z-10 overflow-hidden bg-[linear-gradient(#a6caf4,#bfd7fb_84px)] lg:bg-[linear-gradient(#a6caf4,#bfd7fb_7.4vw)]">
          <motion.div aria-hidden style={{ opacity: dark }} className="absolute inset-0 bg-[linear-gradient(#03123d,#072358_84px)] lg:bg-[linear-gradient(#03123d,#072358_7.4vw)]" />
          <div className="absolute top-[84px] left-1/2 aspect-[3/2] w-[max(100%,800px)] -translate-x-1/2 overflow-hidden [mask-image:linear-gradient(transparent,#000_9%)] lg:top-[7.4vw]">
            <img src={day.src} alt={day.alt} className="absolute inset-0 size-full" />
            {lamps.map((lamp) => <Light key={lamp.at} hour={hour} src={night} lamp={lamp} />)}
            <motion.img aria-hidden src={night} alt="" style={{ opacity: dark }} className="absolute inset-0 size-full" />
          </div>
          <motion.div aria-hidden style={{ opacity: dusk }} className="absolute inset-0 bg-[linear-gradient(#f3a66a,#e98a4c_60%,#6b4630)] mix-blend-soft-light" />
        </div>
        <GlassNav className={cn('mt-3.5 transition-colors duration-500', late && '[--nav-button:#fff] [--nav-hover:#ffffff24] [--nav-ink:#1b2a22] [--nav-line:#ffffff38] [--nav-open:#0c2148] [--nav:#0a1c4070]')} brand={brand} brandClassName={cn(display, 'tracking-[0.01em]')} links={links} action={{ label: 'Call us', href: '#call' }} />
        <TextReveal as="h1" variant="mask" trigger="load" className={cn('mt-7 ml-[max(20px,50vw-620px)] max-w-[9.6em] pr-5 text-[38px] leading-[1.05] tracking-[-0.025em] text-balance lg:mt-[min(2vw,44px)] lg:text-[min(5.4vw,92px)]', display)}>{title}</TextReveal>
      </div>

      <Enter delay={0.4} className="relative mx-auto -mt-16 w-[min(1240px,100%-24px)] pb-3 text-(--ink) lg:absolute lg:inset-x-0 lg:bottom-6 lg:mt-0 lg:pb-0">
        <div className="grid gap-5 rounded-2xl bg-[#fbfcfaf2] p-4 backdrop-blur-lg lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-9 lg:p-5 lg:pl-7">
          <div>
            <p className={cn('text-[28px] leading-none tracking-[-0.02em]', display)}>{price}</p>
            <p className="mt-2 text-[15px]">{address}</p>
            <p className="mt-0.5 text-[15px] text-[#4d5c53]">{facts.map((fact) => `${fact.value} ${fact.label}`).join(', ')}</p>
          </div>
          <div className="flex items-center gap-4">
            <LightMode size={22} className="shrink-0" />
            <div className="relative h-12 flex-1">
              <div aria-hidden className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 overflow-hidden rounded-full bg-[linear-gradient(90deg,#f7c38f,#bfdcfb_16%,#8fc1f5_52%,#f2a262_74%,#1c3a78_87%,#071a44)]" />
              <motion.div aria-hidden style={{ left: place }} className="pointer-events-none absolute top-1/2 grid h-11 w-24 -translate-1/2 place-items-center rounded-lg bg-(--ink) text-[15px] font-semibold text-white tabular-nums shadow-[0_4px_14px_#1b2a2259]">{clock(shown)}</motion.div>
              <input
                type="range"
                aria-label="Time of day"
                aria-valuetext={clock(shown)}
                min={start}
                max={end}
                step={0.25}
                value={shown}
                onPointerDown={() => { touched.current = true; stop.current(); }}
                onChange={(event) => { touched.current = true; stop.current(); setBooked(false); hour.set(Number(event.target.value)); }}
                className="peer absolute inset-0 w-full cursor-ew-resize opacity-0"
              />
              <span aria-hidden className="pointer-events-none absolute -inset-x-3 inset-y-0 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-(--ink)" />
            </div>
            <DarkMode size={21} className="shrink-0" />
          </div>
          <button type="button" onClick={() => { stop.current(); setBooked(true); onBook?.(shown); }} className={cn('flex h-13 min-w-56 items-center justify-center gap-2 rounded-xl bg-(--ink) px-6 font-semibold text-white tabular-nums transition-transform focus-visible:ring-offset-2 active:scale-[0.98]', ring)}>
            {booked ? <><Check size={18} /> Booked, {clock(shown)}</> : `Visit at ${clock(shown)}`}
          </button>
        </div>
      </Enter>
    </motion.section>
  );
}
