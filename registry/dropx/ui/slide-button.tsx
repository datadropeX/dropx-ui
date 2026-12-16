'use client';

import * as React from 'react';
import { animate, motion, useAnimate, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const tones = {
  brand: { fill: 'dx-brand-gradient text-brand-foreground', knob: 'text-brand' },
  success: { fill: 'bg-[color-mix(in_oklab,var(--success)_78%,black)] text-white', knob: 'text-[color-mix(in_oklab,var(--success)_78%,black)]' },
  destructive: { fill: 'bg-destructive text-destructive-foreground', knob: 'text-destructive' },
  mono: { fill: 'bg-primary text-primary-foreground', knob: 'text-neutral-900' },
};

type SlideButtonProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  /** What sliding does, for example "Slide to pay ৳ 3,220". */
  children: React.ReactNode;
  /** Runs at the end of the track. Waits for a promise, and slides back if it throws. */
  onConfirm?: () => unknown;
  tone?: keyof typeof tones;
  size?: 'md' | 'lg';
  /** Shown when it is done. Default "Done". */
  doneText?: React.ReactNode;
  /** Goes back to the start after this many ms. Without it the button stays done. */
  resetAfter?: number;
  disabled?: boolean;
};

/** Slide the knob across to say yes. Hard to do by accident, quick to do on purpose. */
function SlideButton({ children, onConfirm, tone = 'brand', size = 'lg', doneText = 'Done', resetAfter, disabled, className, style, ...props }: SlideButtonProps) {
  const reduce = useReducedMotion();
  const look = tones[tone];
  const knob = size === 'lg' ? 48 : 36;
  const [track, play] = useAnimate<HTMLDivElement>();
  const [reach, setReach] = React.useState(0);
  const [state, setState] = React.useState<'idle' | 'pending' | 'done'>('idle');
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const alive = React.useRef(true);
  const dragged = React.useRef(false);
  const x = useMotionValue(0);
  const fill = useTransform(x, (v) => Math.max(0, v) + knob + 8);
  const fade = useTransform(x, (v) => 1 - Math.min(1, Math.max(0, v) / Math.max(1, reach * 0.55)));
  const push = useTransform(x, (v) => Math.max(0, v) * 0.25);

  React.useEffect(() => {
    alive.current = true;
    const element = track.current;
    const watch = new ResizeObserver(() => setReach(element.clientWidth - knob - 8));
    watch.observe(element);
    return () => {
      alive.current = false;
      watch.disconnect();
      clearTimeout(timer.current);
    };
  }, [knob, track]);

  const home = () => animate(x, 0, reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 22 });

  async function confirm() {
    if (state !== 'idle' || disabled) return;
    setState('pending');
    animate(x, reach, reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 38 });
    try {
      await onConfirm?.();
      if (!alive.current) return;
      setState('done');
      if (resetAfter !== undefined)
        timer.current = setTimeout(() => {
          setState('idle');
          home();
        }, resetAfter);
    } catch {
      if (!alive.current) return;
      setState('idle');
      home();
      if (!reduce) play(track.current, { x: [0, -8, 7, -5, 4, 0] }, { duration: 0.45 });
    }
  }

  return (
    <div
      ref={track}
      data-slot="slide-button"
      data-state={state}
      className={cn('relative w-full max-w-sm overflow-hidden rounded-full bg-secondary p-1 shadow-dx-inset select-none', disabled && 'pointer-events-none opacity-50', className)}
      style={{ height: knob + 8, ...style }}
      {...props}
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 grid place-items-center pr-4 text-sm font-medium"
        style={{ opacity: fade, x: push, paddingLeft: knob + 12 }}
      >
        {/* A band of light runs along the words, the way the knob should go. */}
        <motion.span
          className="bg-[linear-gradient(100deg,var(--muted-foreground)_40%,var(--foreground)_50%,var(--muted-foreground)_60%)] bg-[length:300%_100%] bg-clip-text text-transparent"
          animate={reduce ? undefined : { backgroundPosition: ['100% 0', '0% 0'] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.5, ease: 'easeInOut' }}
        >
          {children}
        </motion.span>
      </motion.span>
      <motion.div aria-hidden className={cn('absolute inset-y-0 left-0 rounded-full', look.fill)} style={{ width: fill }} />
      <motion.span
        aria-hidden
        className={cn('absolute inset-0 grid place-items-center pl-4 text-sm font-medium', tone === 'mono' ? 'text-primary-foreground' : 'text-white')}
        style={{ paddingRight: knob + 12 }}
        initial={false}
        animate={state === 'done' ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 8, filter: 'blur(4px)' }}
        transition={{ duration: reduce ? 0 : 0.25 }}
      >
        {doneText}
      </motion.span>
      <motion.button
        type="button"
        disabled={disabled}
        aria-busy={state === 'pending' || undefined}
        drag={state === 'idle' ? 'x' : false}
        dragConstraints={{ left: 0, right: reach }}
        dragElastic={0.04}
        dragMomentum={false}
        onPointerDown={() => { dragged.current = false; }}
        onDragStart={() => { dragged.current = true; }}
        onDragEnd={() => { if (x.get() > reach * 0.88) confirm(); else home(); }}
        // Enter and Space come here with detail 0. A plain click only nudges the knob, to show how it works.
        onClick={(event) => {
          if (event.detail === 0) confirm();
          else if (!dragged.current && state === 'idle' && !reduce) animate(x, [0, 26, 0], { duration: 0.5, ease: 'easeOut' });
        }}
        whileTap={reduce ? undefined : { scale: 0.94 }}
        className={cn('relative grid cursor-grab touch-none place-items-center rounded-full bg-white shadow-dx-2 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 active:cursor-grabbing', look.knob)}
        style={{ x, width: knob, height: knob }}
      >
        <span className="sr-only">{children}</span>
        <motion.span key={state} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={cn('size-5', state === 'pending' && 'animate-spin')}>
            {state === 'pending' ? (
              <path d="M21 12a9 9 0 1 1-9-9" />
            ) : state === 'done' ? (
              <motion.path d="m4.5 12.5 5 5 10-11" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} />
            ) : (
              <path d="m6 6 6 6-6 6M13 6l6 6-6 6" />
            )}
          </svg>
        </motion.span>
      </motion.button>
      <span role="status" className="sr-only">{state === 'done' ? doneText : ''}</span>
    </div>
  );
}

export { SlideButton };
export type { SlideButtonProps };
