'use client';

import * as React from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Calendar, Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Treatment = {
  name: string;
  minutes: number;
  price: number;
  note: string;
  /** Where the ring stands on the photo, in percent from the top left. */
  x: number;
  y: number;
};

type HeroBeautyProps = {
  className?: string;
  /** Stands behind the portrait. Short names work best. */
  brand?: string;
  title?: string;
  treatments?: Treatment[];
  /** A portrait on a transparent background, two wide by three high. */
  photo?: { src: string; alt: string };
  links?: { label: string; href: string }[];
  onBook?: (treatment: Treatment) => void;
};

const defaultTreatments: Treatment[] = [
  { name: 'Brow shape', minutes: 25, price: 38, note: 'Threaded by hand, then a cool cloth.', x: 37, y: 19.5 },
  { name: 'Cheek facial', minutes: 60, price: 95, note: 'Warm oil first, then slow upward strokes.', x: 46, y: 31 },
  { name: 'Lip repair', minutes: 20, price: 30, note: 'A sugar polish and a balm that stays on.', x: 30, y: 35.3 },
  { name: 'Neck massage', minutes: 45, price: 72, note: 'Starts at the ear and ends at the shoulder.', x: 50, y: 49 },
  { name: 'Hair gloss', minutes: 50, price: 84, note: 'A clear glaze, rinsed with cold water.', x: 66, y: 14 },
];
const defaultPhoto = { src: '/media/beauty-portrait.webp', alt: 'Woman with closed eyes, wrapped in ivory linen' };
const defaultLinks = [{ label: 'Treatments', href: '#treatments' }, { label: 'Our hands', href: '#team' }, { label: 'Visit', href: '#visit' }];

// Tenor Sans, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Tenor Sans';font-display:swap;src:url('/media/fonts/tenor-sans.woff2') format('woff2')}";
const display = 'font-[family-name:Tenor_Sans,serif] font-normal';
const colors = cn(
  '[--bg:#c3d0df] [--button-ink:#fff] [--button:#4a1022] [--ink:#3f0d1c] [--line:#ffffff99] [--name:#6a1730] [--on:#fff] [--panel:#ffffffb8] [--quiet:#5f3441]',
  'dark:[--bg:#350b1a] dark:[--button-ink:#3f0d1c] dark:[--button:#fbeef0] dark:[--ink:#fbeef0] dark:[--line:#ffffff2b] dark:[--name:#e9b9c3] dark:[--on:#fbeef01f] dark:[--panel:#48132699] dark:[--quiet:#e2bfc7]',
  '[--nav-button:var(--button)] [--nav-hover:#ffffff80] [--nav-ink:var(--button-ink)] [--nav-line:var(--line)] [--nav-open:#f3f6fa] [--nav:#ffffff70] dark:[--nav-hover:#ffffff1f] dark:[--nav-open:#431022] dark:[--nav:#4d142873]',
);
const ease = [0.2, 0.8, 0.2, 1] as const;

/** A hero for a clinic or a salon. The name stands behind the portrait, and a ring marks the treatment you pick. */
export function HeroBeauty({
  className,
  brand = 'Solenne',
  title = 'Quiet care for the face you already have',
  treatments = defaultTreatments,
  photo = defaultPhoto,
  links = defaultLinks,
  onBook,
}: HeroBeautyProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = React.useState(Math.min(1, treatments.length - 1));
  const [booked, setBooked] = React.useState(false);
  const treatment = treatments[index];
  const pointer = useMotionValue(0);
  const lean = useSpring(pointer, { stiffness: 60, damping: 18 });
  const nameX = useTransform(lean, (at) => at * 46);
  const photoX = useTransform(lean, (at) => at * -20);
  const pick = (next: number) => { setIndex(next); setBooked(false); };

  return (
    <section
      className={cn('relative isolate flow-root overflow-clip bg-(--bg) text-(--ink) lg:h-[860px]', colors, className)}
      onPointerMove={(event) => { if (event.pointerType === 'mouse' && !reduce) pointer.set(event.clientX / window.innerWidth - 0.5); }}
      onPointerLeave={() => pointer.set(0)}
    >
      <style href="dropx-tenor-sans" precedence="default">{font}</style>
      <GlassNav className="mt-3.5" brand={brand} brandClassName={cn(display, 'tracking-normal')} links={links} action={{ label: 'Book', href: '#book' }} />

      <motion.div aria-hidden style={{ x: nameX }} className={cn('absolute inset-x-0 top-24 -z-20 text-center text-[23vw] leading-[0.9] tracking-[-0.035em] whitespace-nowrap text-(--name) lg:text-[min(21.4vw,322px)]', display)}>
        {[...brand].map((letter, i) => (
          <motion.span key={i} className="inline-block whitespace-pre" initial={{ y: '70%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : 1.3, delay: 0.25 + Math.abs((brand.length - 1) / 2 - i) * 0.09, ease }}>{letter}</motion.span>
        ))}
      </motion.div>

      <motion.div style={{ x: photoX }} className="absolute top-32 left-1/2 -z-10 -ml-[190px] aspect-[2/3] h-[570px] lg:top-auto lg:-bottom-[206px] lg:-ml-[283px] lg:h-[850px]">
        <motion.img src={photo.src} alt={photo.alt} className="size-full" initial={{ y: 130, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : 1.5, ease }} />
        <motion.span aria-hidden className="absolute -mt-[31px] -ml-[31px] grid size-[62px] place-items-center rounded-full border-[1.5px] border-white" initial={false} animate={{ left: `${treatment.x}%`, top: `${treatment.y}%` }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 15 }}>
          <span className="size-2 rounded-full bg-white" />
          {!reduce && <motion.span className="absolute -inset-[1.5px] rounded-full border-[1.5px] border-white" animate={{ scale: [1, 1.5], opacity: [1, 0] }} transition={{ duration: 2.6, ease, repeat: Infinity }} />}
        </motion.span>
      </motion.div>
      {/* On phones the portrait fades into the page before the text starts. */}
      <span aria-hidden className="absolute inset-x-0 top-[440px] bottom-0 -z-10 bg-[linear-gradient(transparent,var(--bg)_140px)] lg:hidden" />

      <div className="mx-auto mt-[508px] w-[min(1240px,100%-40px)] pb-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:flex lg:items-end lg:justify-between lg:pb-[34px] lg:*:pointer-events-auto">
        <div className="lg:w-[330px]">
          <TextReveal as="h1" variant="mask" trigger="load" delay={0.5} className={cn('text-[34px] leading-[1.1] tracking-[-0.02em] text-balance lg:text-[42px]', display)}>{title}</TextReveal>
          <div className="mt-3.5 min-h-14 max-w-[30ch] text-[17px] text-(--quiet)" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={treatment.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>{treatment.note}</motion.p>
            </AnimatePresence>
          </div>
        </div>
        <Enter delay={0.5} className="mt-5 rounded-[18px] border border-(--line) bg-(--panel) p-[7px] backdrop-blur-xl lg:mt-0 lg:w-[336px]">
          {treatments.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === index} onClick={() => pick(i)} className={cn('flex w-full items-baseline justify-between gap-3 rounded-xl px-3.5 py-[11px] text-left outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-current', i === index ? 'bg-(--on)' : 'hover:bg-(--nav-hover)')}>
              <span className="font-semibold">{item.name}</span>
              <span className="text-[15px] text-(--quiet) tabular-nums">{item.minutes} min, ${item.price}</span>
            </button>
          ))}
          <button type="button" onClick={() => { setBooked(true); onBook?.(treatment); }} className="mt-[7px] flex h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-(--button) font-semibold text-(--button-ink) outline-none transition-transform focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 active:scale-[0.98]">
            {booked ? <Check size={18} /> : <Calendar size={18} />}
            {booked ? `${treatment.name} added` : `Book ${treatment.name.toLowerCase()}`}
          </button>
        </Enter>
      </div>
    </section>
  );
}
