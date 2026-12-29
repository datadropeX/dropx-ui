'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type GymClass = { time: string; name: string; coach: string; minutes: number; kind: string; /** 1 easy, 2 steady, 3 hard. */ effort: 1 | 2 | 3; places: number; taken: number };
type GymDay = { short: string; long: string; classes: GymClass[] };

type GymClassesProps = {
  className?: string;
  week?: GymDay[];
  /** The day it opens on, counted from 0. */
  start?: number;
  /** A person or a thing, cut out. It stands in front of the day. */
  photo?: { src: string; alt: string };
  /** Save the place here. Throw when the class has just filled up. */
  onJoin?: (day: GymDay, item: GymClass) => unknown;
};

const c = (time: string, name: string, coach: string, minutes: number, kind: string, effort: 1 | 2 | 3, places: number, taken: number): GymClass => ({ time, name, coach, minutes, kind, effort, places, taken });
const defaultWeek: GymDay[] = [
  { short: 'Mon', long: 'Monday', classes: [c('06:30', 'Kettlebell basics', 'Ines', 45, 'Strength', 1, 14, 9), c('12:15', 'Lunch row', 'Theo', 30, 'Cardio', 2, 16, 16), c('18:00', 'Heavy hour', 'Ines', 60, 'Strength', 3, 12, 8), c('19:15', 'Long stretch', 'Mara', 50, 'Mobility', 1, 20, 6)] },
  { short: 'Tue', long: 'Tuesday', classes: [c('07:00', 'Hill sprints', 'Theo', 40, 'Cardio', 3, 16, 11), c('12:15', 'Hips and back', 'Mara', 30, 'Mobility', 1, 20, 13), c('17:45', 'Barbell club', 'Jonas', 60, 'Strength', 2, 10, 9), c('19:00', 'Boxing rounds', 'Theo', 45, 'Cardio', 3, 18, 7)] },
  { short: 'Wed', long: 'Wednesday', classes: [c('06:30', 'Swing and carry', 'Ines', 45, 'Strength', 2, 14, 6), c('12:15', 'Lunch row', 'Theo', 30, 'Cardio', 2, 16, 12), c('18:00', 'Kettlebell flow', 'Ines', 50, 'Strength', 3, 14, 14), c('19:15', 'Slow flow', 'Mara', 60, 'Mobility', 1, 20, 9)] },
  { short: 'Thu', long: 'Thursday', classes: [c('07:00', 'Engine room', 'Theo', 40, 'Cardio', 3, 16, 5), c('12:15', 'Shoulders and neck', 'Mara', 30, 'Mobility', 1, 20, 4), c('18:00', 'Barbell club', 'Jonas', 60, 'Strength', 2, 10, 7)] },
  { short: 'Fri', long: 'Friday', classes: [c('06:30', 'Kettlebell basics', 'Ines', 45, 'Strength', 1, 14, 10), c('17:30', 'Friday finisher', 'Theo', 35, 'Cardio', 3, 24, 21), c('18:30', 'Heavy hour', 'Jonas', 60, 'Strength', 3, 12, 4)] },
  { short: 'Sat', long: 'Saturday', classes: [c('09:00', 'Big Saturday', 'Everyone', 75, 'Strength', 2, 30, 24), c('10:30', 'Family class', 'Mara', 45, 'Mobility', 1, 24, 12)] },
];
const defaultPhoto = { src: '/media/gym-athlete.webp', alt: 'A woman swinging a kettlebell with straight arms' };

// Big Shoulders, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Big Shoulders';font-display:swap;font-weight:100 900;src:url('/media/fonts/big-shoulders.woff2') format('woff2')}";
const display = 'font-[family-name:Big_Shoulders,sans-serif] font-extrabold uppercase';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-[#17150f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffc62e]';
const efforts = ['Easy', 'Steady', 'Hard'];
const wait = () => new Promise((done) => setTimeout(done, 700));

/** A week of gym classes. The day stands behind the athlete in huge letters, and full classes say so. */
export function GymClasses({ className, week = defaultWeek, start = 2, photo = defaultPhoto, onJoin = wait }: GymClassesProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [at, setAt] = React.useState({ day: start, side: 1 });
  const [kind, setKind] = React.useState('');
  const [joined, setJoined] = React.useState<Record<string, 'sending' | 'in' | 'full'>>({});
  const day = week[at.day];
  const kinds = [...new Set(week.flatMap((item) => item.classes.map((entry) => entry.kind)))];
  const classes = day.classes.filter((item) => !kind || item.kind === kind);
  const go = (index: number) => setAt({ day: index, side: Math.sign(index - at.day) || 1 });

  async function join(item: GymClass) {
    const key = `${day.short} ${item.time}`;
    if (joined[key] === 'in') return setJoined({ ...joined, [key]: undefined! });
    setJoined((list) => ({ ...list, [key]: 'sending' }));
    try {
      await onJoin(day, item);
      setJoined((list) => ({ ...list, [key]: 'in' }));
    } catch {
      setJoined((list) => ({ ...list, [key]: 'full' }));
    }
  }

  return (
    <section className={cn('relative isolate overflow-clip bg-[#ffc62e] text-[#17150f]', className)}>
      <style href="dropx-big-shoulders" precedence="default">{font}</style>
      <div className="mx-auto grid w-[min(1320px,100%-40px)] lg:h-[860px] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-10">
        <div className="relative h-[400px] lg:h-auto">
          <h2 className="sr-only">Classes on {day.long}</h2>
          <AnimatePresence initial={false} mode="popLayout" custom={at.side}>
            <motion.p
              key={day.short}
              aria-hidden
              custom={at.side}
              variants={{ start: (side: number) => ({ y: `${side * 70}%`, opacity: 0 }), rest: { y: 0, opacity: 1 }, gone: (side: number) => ({ y: `${side * -70}%`, opacity: 0 }) }}
              initial="start"
              animate="rest"
              exit="gone"
              transition={reduce ? { duration: 0 } : { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
              className={cn('absolute top-3 -left-1 text-[min(45vw,300px)] leading-[0.86] tracking-[-0.03em] whitespace-nowrap lg:top-10 lg:text-[min(28vw,400px)]', display, 'font-black')}
            >{day.short}</motion.p>
          </AnimatePresence>
          <motion.img
            src={photo.src}
            alt={photo.alt}
            className="absolute bottom-0 left-[42%] h-[88%] w-auto max-w-none -translate-x-1/2 lg:-bottom-[210px] lg:left-[52%] lg:h-[1010px]"
            style={{ transformOrigin: '40% 100%' }}
            initial={false}
            animate={reduce ? undefined : { rotate: [0, -3.2, 1.2, 0], y: [0, 8, -4, 0] }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            key={at.day}
          />
        </div>

        <div className="relative flex flex-col pb-8 lg:py-10">
          <div role="group" aria-label="Day" className="flex gap-1 rounded-xl bg-[#17150f] p-1.5 text-[#ffc62e]">
            {week.map((item, i) => (
              <button key={item.short} type="button" aria-label={item.long} aria-pressed={i === at.day} onClick={() => go(i)} className={cn('relative isolate h-13 flex-1 rounded-lg text-2xl transition-colors', display, i === at.day ? 'text-[#17150f]' : 'hover:bg-white/10', ring, 'focus-visible:ring-white focus-visible:ring-offset-0')}>
                {i === at.day && <motion.span layoutId={`${uid}-day`} className="absolute inset-0 -z-10 rounded-lg bg-[#ffc62e]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                {item.short}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Kind of class" className="mt-3 flex flex-wrap gap-0.5 sm:gap-1.5">
            {['', ...kinds].map((name) => <button key={name} type="button" aria-pressed={kind === name} onClick={() => setKind(name)} className={cn('h-11 rounded-lg px-3 font-semibold sm:px-4 transition-colors', kind === name ? 'bg-[#fff3cd]' : 'hover:bg-[#17150f14]', ring)}>{name || 'All'}</button>)}
          </div>

          <ul className="mt-5 grid content-start gap-2.5 lg:min-h-0 lg:flex-1 lg:auto-rows-[minmax(0,132px)]">
            <AnimatePresence mode="popLayout" initial={false}>
              {classes.map((item, i) => {
                const key = `${day.short} ${item.time}`;
                const state = joined[key];
                const taken = item.taken + (state === 'in' ? 1 : 0);
                const left = item.places - taken;
                const full = state === 'full' || (left <= 0 && state !== 'in');
                return (
                  <motion.li
                    key={key}
                    layout={!reduce}
                    initial={{ opacity: 0, x: reduce ? 0 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.45, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
                    className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 rounded-xl bg-[#fff3cd] p-3.5 lg:gap-x-6 lg:p-4"
                  >
                    <p className={cn('text-[34px] leading-none tabular-nums lg:text-[46px]', display)}>{item.time}</p>
                    <div className="min-w-0">
                      <p className="text-lg leading-tight font-semibold">{item.name}</p>
                      <p className="mt-0.5 text-[15px] text-[#5a5136]">{item.minutes} min with {item.coach}</p>
                      <p className="mt-1.5 flex items-center gap-2 text-sm text-[#5a5136]">
                        <span aria-hidden className="flex items-end gap-[3px]">{[1, 2, 3].map((step) => <span key={step} style={{ height: 5 + step * 3 }} className={cn('w-1.5 rounded-[2px]', step <= item.effort ? 'bg-[#17150f]' : 'bg-[#17150f2e]')} />)}</span>
                        <span>{efforts[item.effort - 1]}<span className="max-sm:hidden">, {full ? 'no places left' : `${left} ${left === 1 ? 'place' : 'places'} left`}</span></span>
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={full || state === 'sending'}
                      aria-label={state === 'in' ? `Leave ${item.name}` : `Join ${item.name} at ${item.time}`}
                      onClick={() => join(item)}
                      className={cn('flex h-12 min-w-24 items-center justify-center gap-1.5 rounded-lg px-4 font-semibold transition-[transform,background-color] enabled:active:scale-[0.97]', state === 'in' ? 'bg-[#1f7a4a] text-white' : full ? 'text-[#5a5136]' : 'bg-[#17150f] text-[#fff3cd]', ring)}
                    >{state === 'in' ? <><Check size={18} strokeWidth={2.4} /> In</> : state === 'sending' ? 'Saving' : full ? 'Full' : 'Join'}</button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          {!classes.length && <p className="py-10 text-lg">No {kind.toLowerCase()} on {day.long}. Try the day after.</p>}
          <Enter className="mt-5"><p className="text-[15px] font-medium">Your first class is free. Bring water, we have the rest.</p></Enter>
        </div>
      </div>
    </section>
  );
}
