'use client';

import * as React from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const looks = {
  plain: '',
  tiles: 'gap-1 [&_[data-digit]]:rounded-[0.22em] [&_[data-digit]]:bg-card [&_[data-digit]]:px-[0.16em] [&_[data-digit]]:shadow-dx-2',
};

type RollingNumberProps = Omit<React.ComponentProps<'span'>, 'children' | 'prefix'> & {
  value: number;
  /** The number it starts from when it first comes on screen. */
  from?: number;
  /** For Intl.NumberFormat, for example { style: 'percent' }. */
  format?: Intl.NumberFormatOptions;
  /** Sets the digits and the commas. "bn-BD" gives Bangla digits. */
  locale?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  variant?: keyof typeof looks;
  /** Turns green for a moment on the way up, red on the way down. */
  tint?: boolean;
};

function Glyph({ place, digit, children }: { place: MotionValue<number>; digit: number; children: string }) {
  // Digits sit on a wheel, so 9 to 0 is one step and not nine.
  const y = useTransform(place, (at) => {
    const off = (((digit - at) % 10) + 10) % 10;
    return `${(off > 5 ? off - 10 : off) * 100}%`;
  });
  return <motion.span className="absolute inset-0 grid place-items-center" style={{ y }}>{children}</motion.span>;
}

function Digit({ digit, up, glyphs }: { digit: number; up: boolean; glyphs: string[] }) {
  const reduce = useReducedMotion();
  const place = useSpring(digit, { stiffness: 110, damping: 19, mass: 0.7 });
  const goal = React.useRef(digit);
  React.useEffect(() => {
    const now = ((goal.current % 10) + 10) % 10;
    if (now === digit) return;
    goal.current += up ? (digit - now + 10) % 10 : -((now - digit + 10) % 10);
    if (reduce) place.jump(goal.current);
    else place.set(goal.current);
  }, [digit, up, reduce, place]);
  return (
    <span data-digit className="inline-flex">
      <span className="relative inline-block overflow-hidden [mask-image:linear-gradient(transparent,#000_18%,#000_82%,transparent)]">
        {/* Sets the size of the window. */}
        <span className="invisible">{glyphs[0]}</span>
        {glyphs.map((glyph, i) => <Glyph key={glyph} place={place} digit={i}>{glyph}</Glyph>)}
      </span>
    </span>
  );
}

/** A number whose digits roll to the new value, like the counter in an old car. */
function RollingNumber({ value, from, format, locale = 'en-US', prefix, suffix, variant = 'plain', tint = false, className, ...props }: RollingNumberProps) {
  const reduce = useReducedMotion();
  const root = React.useRef<HTMLSpanElement>(null);
  const seen = useInView(root, { once: true, amount: 0.6 });
  const shown = from !== undefined && !seen ? from : value;
  const [last, setLast] = React.useState({ value: shown, up: true });
  if (last.value !== shown) setLast({ value: shown, up: shown > last.value });
  const [flash, setFlash] = React.useState(false);
  const first = React.useRef(true);

  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!tint) return;
    setFlash(true);
    const timer = setTimeout(() => setFlash(false), 700);
    return () => clearTimeout(timer);
  }, [shown, tint]);

  const formatKey = JSON.stringify(format);
  const { text, glyphs, finalText } = React.useMemo(() => {
    const maker = new Intl.NumberFormat(locale, format);
    const plain = new Intl.NumberFormat(locale, { useGrouping: false, numberingSystem: format?.numberingSystem });
    return { text: maker.format(shown), finalText: maker.format(value), glyphs: Array.from({ length: 10 }, (_, i) => plain.format(i)) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, value, locale, formatKey]);
  const letters = [...text];

  return (
    <span
      ref={root}
      data-slot="rolling-number"
      className={cn('inline-flex items-center leading-[1.25] whitespace-nowrap tabular-nums transition-colors duration-500', looks[variant], className, flash && (last.up ? 'text-success duration-100' : 'text-destructive duration-100'))}
      {...props}
    >
      <span className="sr-only">{prefix}{finalText}{suffix}</span>
      <span aria-hidden className="contents">
        {prefix && <span className="whitespace-pre">{prefix}</span>}
        <AnimatePresence initial={false}>
          {letters.map((letter, i) => {
            const digit = glyphs.indexOf(letter);
            return (
              // Counted from the right, so ones stay ones when the number gets longer.
              <motion.span
                key={`${letters.length - i}-${digit < 0 ? letter : 'd'}`}
                className="inline-flex"
                initial={reduce ? { opacity: 0 } : { width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { width: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: 'easeOut' }}
              >
                {digit < 0 ? <span className="whitespace-pre">{letter}</span> : <Digit digit={digit} up={last.up} glyphs={glyphs} />}
              </motion.span>
            );
          })}
        </AnimatePresence>
        {suffix && <span className="whitespace-pre">{suffix}</span>}
      </span>
    </span>
  );
}

export { RollingNumber };
export type { RollingNumberProps };
