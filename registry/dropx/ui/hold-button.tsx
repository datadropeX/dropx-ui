'use client';

import * as React from 'react';
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';
import { buttonVariants, type ButtonProps } from '@/registry/dropx/ui/button';

const tones = {
  destructive: { text: 'text-destructive', fill: 'bg-destructive text-destructive-foreground', color: 'var(--destructive)' },
  brand: { text: 'text-brand', fill: 'dx-brand-gradient text-brand-foreground', color: 'var(--brand)' },
  success: { text: 'text-[color-mix(in_oklab,var(--success)_78%,var(--foreground))]', fill: 'bg-[color-mix(in_oklab,var(--success)_78%,black)] text-white', color: 'var(--success)' },
  mono: { text: 'text-foreground', fill: 'bg-primary text-primary-foreground', color: 'var(--foreground)' },
};

type HoldButtonProps = Omit<React.ComponentProps<'button'>, 'onClick' | 'style' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> & {
  /** Runs when the press was held to the end. */
  onHold?: () => void;
  /** How long to hold, in ms. Default 1200. */
  duration?: number;
  tone?: keyof typeof tones;
  /** fill floods the button. ring runs a line around its edge. */
  effect?: 'fill' | 'ring';
  size?: ButtonProps['size'];
  shape?: ButtonProps['shape'];
  /** Shown after it is done. Default "Done". */
  doneText?: React.ReactNode;
  /** Shown for a moment after a press that was too short. Default "Keep holding". */
  hint?: React.ReactNode;
};

/** Asks for a held press before it acts, in place of an "Are you sure?" dialog. */
function HoldButton({ onHold, duration = 1200, tone = 'destructive', effect = 'fill', size, shape, doneText = 'Done', hint = 'Keep holding', className, children, disabled, onPointerDown, onPointerUp, onPointerCancel, onKeyDown, onKeyUp, onBlur, ...props }: HoldButtonProps) {
  const reduce = useReducedMotion();
  const look = tones[tone];
  const progress = useMotionValue(0);
  const beat = useMotionValue(0);
  const run = React.useRef<AnimationPlaybackControls>(undefined);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const holding = React.useRef(false);
  const [face, setFace] = React.useState<'idle' | 'hint' | 'done'>('idle');
  const hidden = useTransform(progress, (v) => (1 - v) * 100);
  const clipPath = useMotionTemplate`inset(0 ${hidden}% 0 0)`;
  const turn = useTransform(progress, (v) => v * 360);
  const backgroundImage = useMotionTemplate`conic-gradient(${look.color} ${turn}deg, transparent 0deg)`;
  // The closer to the end, the more it trembles.
  const x = useTransform(() => Math.sin(beat.get()) * progress.get() ** 2 * 1.6);
  const scale = useTransform(progress, [0, 0.15, 1], [1, 0.975, 0.96]);

  React.useEffect(
    () => () => {
      run.current?.stop();
      clearTimeout(timer.current);
    },
    [],
  );

  function rest(next: 'hint' | 'done', after: number) {
    setFace(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setFace('idle');
      if (next === 'done') run.current = animate(progress, 0, { duration: reduce ? 0 : 0.35 });
    }, after);
  }
  function press() {
    if (disabled || holding.current || face === 'done') return;
    holding.current = true;
    clearTimeout(timer.current);
    setFace('idle');
    run.current?.stop();
    run.current = animate(progress, 1, {
      duration: ((1 - progress.get()) * duration) / 1000,
      ease: 'linear',
      onUpdate: () => {
        if (!reduce) beat.set(performance.now() / 14);
      },
      onComplete: () => {
        if (!holding.current) return;
        holding.current = false;
        beat.set(0);
        onHold?.();
        rest('done', 1600);
      },
    });
  }
  function release() {
    if (!holding.current) return;
    holding.current = false;
    const reached = progress.get();
    run.current?.stop();
    run.current = animate(progress, 0, reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30 });
    if (reached < 0.5) rest('hint', 1100);
  }

  const label =
    face === 'done' ? (
      <>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <motion.path d="m4.5 12.5 5 5 10-11" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }} />
        </svg>
        {doneText}
      </>
    ) : face === 'hint' ? (
      hint
    ) : (
      children
    );

  return (
    <motion.button
      data-slot="hold-button"
      data-state={face}
      type="button"
      disabled={disabled}
      className={cn(buttonVariants({ variant: 'outline', size, shape }), 'touch-manipulation transition-[box-shadow,opacity] hover:bg-card active:translate-y-0', look.text, className)}
      style={{ x, scale }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        press();
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        release();
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        release();
      }}
      // A long press on a phone would open a menu.
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) press();
      }}
      onKeyUp={(event) => {
        onKeyUp?.(event);
        if (event.key === ' ' || event.key === 'Enter') release();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        release();
      }}
      {...props}
    >
      <span className="inline-flex items-center gap-2">{label}</span>
      {effect === 'fill' ? (
        // A second face in full colour, uncovered from the left. The words change colour right at the edge.
        <motion.span aria-hidden className={cn('absolute inset-0 inline-flex items-center justify-center gap-2 rounded-[inherit]', look.fill)} style={{ clipPath }}>
          {label}
        </motion.span>
      ) : (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[2.5px] [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
          style={{ backgroundImage }}
        />
      )}
      <span role="status" className="sr-only">{face === 'idle' ? '' : face === 'done' ? doneText : hint}</span>
    </motion.button>
  );
}

export { HoldButton };
export type { HoldButtonProps };
