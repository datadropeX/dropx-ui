'use client';

import * as React from 'react';
import { motion, useAnimationFrame, useInView, useReducedMotion } from 'motion/react';
import { Calendar, Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { Slider } from '@/registry/dropx/ui/slider';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type HeroDentalProps = {
  className?: string;
  brand?: string;
  title?: string;
  /** How many trays the plan has. */
  trays?: number;
  weeksPerTray?: number;
  /** One clear tray on a transparent background. */
  tray?: string;
  /** Leave the left half of the photo empty for the text. */
  photo?: { src: string; alt: string };
  day?: string;
  times?: string[];
  links?: { label: string; href: string }[];
  onBook?: (time: string) => void;
};

const defaultPhoto = { src: '/media/dental-smile.webp', alt: 'Man in a light blue shirt laughing' };
const defaultTimes = ['9:20', '11:00', '14:40'];
const defaultLinks = [{ label: 'Aligners', href: '#aligners' }, { label: 'Checkups', href: '#checkups' }, { label: 'Prices', href: '#prices' }];
const colors = '[--button:#1b4dff] [--ink:#0b2545] [--nav-button:var(--button)] [--nav-hover:#ffffffb3] [--nav-ink:#fff] [--nav-line:#ffffffcc] [--nav-open:#f3f7ff] [--nav:#ffffff8c] [--quiet:#44597a]';
const panel = 'rounded-[18px] border border-white backdrop-blur-lg';

/** The trays float in a stack. Drag sideways to go through them. */
function TrayStack({ count, value, src, onChange }: { count: number; value: number; src: string; onChange: (value: number) => void }) {
  const reduce = useReducedMotion();
  const root = React.useRef<HTMLDivElement>(null);
  const images = React.useRef<(HTMLImageElement | null)[]>([]);
  const seen = useInView(root);
  const view = React.useRef({ at: Math.min(count, value + 5.5), x: 0, y: 0 });
  const pointer = React.useRef({ x: 0, y: 0 });
  const drag = React.useRef<{ x: number; value: number } | null>(null);

  React.useEffect(() => {
    if (reduce) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') pointer.current = { x: event.clientX / window.innerWidth - 0.3, y: event.clientY / window.innerHeight - 0.6 };
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [reduce]);

  useAnimationFrame((time) => {
    if (!seen) return;
    const now = view.current;
    now.at += (value - now.at) * (reduce ? 1 : 0.1);
    if (!reduce) {
      now.x += (pointer.current.x + Math.sin(time / 2400) * 0.12 - now.x) * 0.06;
      now.y += (pointer.current.y + Math.cos(time / 2900) * 0.2 - now.y) * 0.06;
    }
    images.current.forEach((image, i) => {
      if (!image) return;
      const off = i + 1 - now.at;
      const far = Math.abs(off);
      const opacity = Math.max(0, 1 - far * 0.42);
      image.style.opacity = String(opacity);
      image.style.visibility = opacity < 0.02 ? 'hidden' : 'visible';
      image.style.zIndex = String(50 - Math.round(far * 4));
      image.style.transform = `translateY(${Math.sign(off) * far ** 0.85 * 62}px) translateZ(${-far * 70}px) rotateX(${26 + now.y * 9 + off * 3}deg) rotateY(${now.x * 16}deg)`;
    });
  });

  const stop = () => { drag.current = null; };
  return (
    <div
      ref={root}
      aria-hidden
      className="relative mt-8 h-[310px] cursor-grab touch-pan-y [perspective:1100px] active:cursor-grabbing lg:mt-0 lg:-ml-3.5 lg:h-[396px]"
      onPointerDown={(event) => { drag.current = { x: event.clientX, value }; event.currentTarget.setPointerCapture(event.pointerId); }}
      onPointerMove={(event) => { if (drag.current) onChange(Math.max(1, Math.min(count, Math.round(drag.current.value + (event.clientX - drag.current.x) / 38)))); }}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      {Array.from({ length: count }, (_, i) => (
        <img key={i} ref={(image) => { images.current[i] = image; }} src={src} alt="" draggable={false} className="absolute inset-x-0 top-[26px] mx-auto w-[min(320px,84%)] opacity-0 contrast-[1.12] saturate-150 select-none lg:top-10 lg:w-[430px]" />
      ))}
    </div>
  );
}

/** A dentist's hero. Drag through the aligner trays and see which weeks each one covers. */
export function HeroDental({
  className,
  brand = 'Alder Street Dental',
  title = 'Straighter teeth, one thin tray at a time',
  trays = 12,
  weeksPerTray = 2,
  tray = '/media/dental-aligner.webp',
  photo = defaultPhoto,
  day = 'Tuesday',
  times = defaultTimes,
  links = defaultLinks,
  onBook,
}: HeroDentalProps) {
  const reduce = useReducedMotion();
  const [value, setValue] = React.useState(Math.min(4, trays));
  const [time, setTime] = React.useState(times[1] ?? times[0]);
  const [booked, setBooked] = React.useState(false);
  const last = value * weeksPerTray;
  const first = last - weeksPerTray + 1;

  return (
    <section className={cn('relative isolate flow-root overflow-clip bg-[#d5e4fb] text-(--ink) lg:h-[850px]', colors, className)}>
      <div className="absolute inset-x-0 top-0 -z-10 h-[470px] overflow-hidden lg:h-full">
        <motion.img src={photo.src} alt={photo.alt} className="size-full object-cover object-[82%_20%] lg:object-[100%_20%]" initial={{ scale: 1.07 }} animate={{ scale: 1 }} transition={{ duration: reduce ? 0 : 1.8, ease: [0.2, 0.8, 0.2, 1] }} />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(#cbdefb00_62%,#d5e4fb)] lg:bg-[linear-gradient(90deg,#cbdefb_14%,#cbdefbd9_34%,#cbdefb00_62%)]" />
      </div>

      <GlassNav className="mt-3.5" brand={brand} brandClassName="text-lg md:text-xl" links={links} action={{ label: 'Call us', href: '#call' }} />
      <div className="mx-auto w-[min(1240px,100%-40px)] pb-5 lg:pb-0">
        <TextReveal as="h1" variant="mask" trigger="load" delay={0.15} className="mt-[396px] max-w-[10.4em] text-[40px] leading-[1.02] font-semibold tracking-[-0.05em] text-balance lg:mt-14 lg:text-[64px]">{title}</TextReveal>
        <div className="lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-[26px] lg:mx-auto lg:flex lg:w-[min(1240px,100%-40px)] lg:items-end lg:justify-between lg:*:pointer-events-auto">
          <Enter delay={0.3} className="lg:w-[min(560px,48%)]">
            <TrayStack count={trays} value={value} src={tray} onChange={setValue} />
            <div className={cn(panel, 'relative bg-white/75 px-[18px] pt-4 pb-5 [--brand-2:#1b4dff] [--brand:#1b4dff] [--secondary:#0b254524]')}>
              <p className="flex items-baseline justify-between gap-4 tabular-nums">
                <span className="text-[21px] font-semibold tracking-[-0.03em]">Tray {value} of {trays}</span>
                <span className="text-(--quiet)">{first === last ? `Week ${last}` : `Weeks ${first} to ${last}`}</span>
              </p>
              <Slider aria-label="Tray" className="mt-4" min={1} max={trays} value={[value]} onValueChange={([next]) => setValue(next)} />
            </div>
          </Enter>
          <Enter delay={0.5} className={cn(panel, 'mt-3 bg-white/90 p-[18px] lg:mt-0 lg:w-[318px]')}>
            <h2 className="text-[19px] font-semibold tracking-[-0.025em]">Start with a scan</h2>
            <p className="text-(--quiet)">30 minutes, no moulds.</p>
            <div role="group" aria-label={`Time on ${day}`} className="mt-3.5 mb-2.5 grid grid-cols-3 gap-1.5">
              {times.map((item) => (
                <button key={item} type="button" aria-pressed={item === time} onClick={() => { setTime(item); setBooked(false); }} className={cn('h-11 rounded-[10px] border font-medium tabular-nums outline-none transition-colors hover:border-(--button) focus-visible:ring-2 focus-visible:ring-(--button)', item === time ? 'border-(--button) bg-[#dfe8ff] text-[#0b2fae]' : 'border-[#0b254526]')}>{item}</button>
              ))}
            </div>
            <button type="button" onClick={() => { setBooked(true); onBook?.(time); }} className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-(--button) font-semibold text-white outline-none transition-transform focus-visible:ring-2 focus-visible:ring-(--button) focus-visible:ring-offset-2 active:scale-[0.98]">
              {booked ? <Check size={18} /> : <Calendar size={18} />} {booked ? `Booked, see you ${day}` : `Book ${day} ${time}`}
            </button>
          </Enter>
        </div>
      </div>
    </section>
  );
}
