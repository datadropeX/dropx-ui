'use client';

import * as React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, Check } from 'dropx-icons/react';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type FooterHillsProps = {
  className?: string;
  /** Stands behind the hills. Six to nine letters fit best. */
  brand?: string;
  title?: string;
  columns?: { title: string; links: { label: string; href: string }[] }[];
  sky?: string;
  /** The land in front, on a transparent background. */
  hills?: string;
  company?: string;
  legal?: { label: string; href: string }[];
  onJoin?: (email: string) => void;
};

const defaultColumns = [
  { title: 'Tea', links: [{ label: 'Black', href: '#black' }, { label: 'Green', href: '#green' }, { label: 'Herbal', href: '#herbal' }, { label: 'Gift tins', href: '#gifts' }] },
  { title: 'Garden', links: [{ label: 'Visit us', href: '#visit' }, { label: 'Our pickers', href: '#pickers' }, { label: 'Harvest dates', href: '#harvest' }] },
  { title: 'Help', links: [{ label: 'Delivery', href: '#delivery' }, { label: 'Returns', href: '#returns' }, { label: 'Wholesale', href: '#wholesale' }] },
];
const defaultLegal = [{ label: 'Privacy', href: '#privacy' }, { label: 'Terms', href: '#terms' }];

// Anton, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Anton';font-display:swap;src:url('/media/fonts/anton.woff2') format('woff2')}";
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-[#ffc94d]';

/** A letter that lifts when the pointer comes near. */
function Letter({ children, index, pointer }: { children: string; index: number; pointer: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const root = React.useRef<HTMLSpanElement>(null);
  const lift = useTransform(pointer, (at) => {
    const box = root.current?.getBoundingClientRect();
    if (!box || at < 0) return 0;
    return -Math.max(0, 1 - Math.abs(at - box.left - box.width / 2) / box.width / 1.9) * box.height * 0.11;
  });
  const y = useSpring(lift, { stiffness: 260, damping: 16 });
  return (
    <motion.span ref={root} style={{ y }} className="inline-block">
      <motion.span className="inline-block" initial={{ y: '70%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.3, delay: index * 0.07, ease: [0.2, 0.8, 0.2, 1] }}>{children}</motion.span>
    </motion.span>
  );
}

/** A footer whose name stands behind real tea hills at night. */
export function FooterHills({
  className,
  brand = 'Hillside',
  title = 'New blends, twice a season, straight from the garden',
  columns = defaultColumns,
  sky = '/media/hills-sky.webp',
  hills = '/media/hills-front.webp',
  company = 'Hillside Tea Company',
  legal = defaultLegal,
  onJoin,
}: FooterHillsProps) {
  const reduce = useReducedMotion();
  const [joined, setJoined] = React.useState(false);
  const pointer = useMotionValue(-1);
  const middle = useMotionValue(0);
  const x = useTransform(useSpring(middle, { stiffness: 50, damping: 18 }), (at) => `${at * -1.4}%`);
  return (
    <footer
      className={cn('dark relative isolate flex min-h-[860px] flex-col overflow-hidden bg-[#00061a] pt-11 text-[#f3f0e2] md:pt-16', className)}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || reduce) return;
        pointer.set(event.clientX);
        middle.set(event.clientX / window.innerWidth - 0.5);
      }}
      onPointerLeave={() => pointer.set(-1)}
    >
      <style href="dropx-anton" precedence="default">{font}</style>
      <img src={sky} alt="" className="absolute top-[11%] left-0 -z-20 size-full object-cover object-bottom" />
      <div className="mx-auto grid w-[min(1240px,100%-40px)] gap-x-[70px] gap-y-9 *:min-w-0 grid-cols-1 md:grid-cols-[1.5fr_2fr]">
        <div>
          <TextReveal as="h2" variant="mask" className="max-w-[11em] text-[32px] leading-[1.04] font-semibold tracking-[-0.035em] text-balance md:text-[min(4vw,50px)]">{title}</TextReveal>
          <form className="mt-[22px] flex max-w-[430px] gap-1.5 rounded-2xl border border-white/20 bg-white/10 p-1.5" onSubmit={(event) => { event.preventDefault(); onJoin?.(String(new FormData(event.currentTarget).get('email'))); setJoined(true); }}>
            <input name="email" type="email" required aria-label="Email" placeholder="Your email" onChange={() => setJoined(false)} className={cn('h-[46px] min-w-0 flex-1 rounded-[11px] bg-transparent px-3 placeholder:text-[#c5cbe0]', ring)} />
            <button className={cn('flex h-[46px] items-center gap-2 rounded-[11px] bg-[#ffc94d] px-[18px] font-semibold text-[#221700] transition-transform focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.97]', ring)}>{joined ? 'Joined' : 'Join'}{joined ? <Check size={17} /> : <ArrowRight size={17} />}</button>
          </form>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="mb-1.5 font-semibold text-[#ffc94d]">{column.title}</h3>
              {column.links.map(({ label, href }) => <a key={label} href={href} className={cn('block w-fit rounded-sm bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1.5px] bg-[position:0_88%] bg-no-repeat py-1.5 transition-[background-size] duration-400 hover:bg-[length:100%_1.5px]', ring)}>{label}</a>)}
            </nav>
          ))}
        </div>
      </div>
      <p aria-label={brand} className="relative mt-auto mb-44 pt-10 text-center font-[family-name:Anton,sans-serif] text-[max(100px,min(29vw,425px))] leading-[0.86] tracking-[-0.01em] whitespace-nowrap text-[#ffc94d] uppercase select-none md:mb-[196px]">
        <span aria-hidden>{[...brand].map((letter, i) => <Letter key={i} index={i} pointer={pointer}>{letter}</Letter>)}</span>
      </p>
      <motion.img src={hills} alt="" style={{ x }} className="pointer-events-none absolute -bottom-1.5 left-[-138%] h-auto w-[240%] max-w-none md:left-[-1.5%] md:w-[103%]" />
      <div className="absolute inset-x-0 bottom-4">
        <div className="mx-auto flex w-[min(1240px,100%-40px)] flex-wrap justify-between gap-4">
          <span>{company}</span>
          <span className="flex gap-4">{legal.map(({ label, href }) => <a key={label} href={href} className={cn('rounded-sm underline-offset-4 hover:underline', ring)}>{label}</a>)}</span>
        </div>
      </div>
    </footer>
  );
}
