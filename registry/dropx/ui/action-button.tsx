'use client';

import * as React from 'react';
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';
import { buttonVariants, type ButtonProps } from '@/registry/dropx/ui/button';

type ActionState = 'idle' | 'pending' | 'success' | 'error';

type ActionButtonProps = Omit<ButtonProps, 'asChild' | 'loading' | 'onClick'> & {
  /** Runs on press. The button waits for the promise, then shows how it went. Throw to show the error. */
  action?: () => unknown;
  /** Sets the state yourself, for example from a form. */
  state?: ActionState;
  onStateChange?: (state: ActionState) => void;
  /** Folds into a circle while it works. */
  fold?: boolean;
  pendingText?: React.ReactNode;
  successText?: React.ReactNode;
  errorText?: React.ReactNode;
  /** How long the result stays, in ms. Default 2200. */
  resetAfter?: number;
};

const draw = { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 } };

function Mark({ state }: { state: ActionState }) {
  if (state === 'pending')
    return (
      <svg viewBox="0 0 24 24" fill="none" className="animate-spin" aria-hidden>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {state === 'success' ? (
        <motion.path d="m4.5 12.5 5 5 10-11" {...draw} transition={{ duration: 0.35, delay: 0.16, ease: 'easeOut' }} />
      ) : (
        <>
          <motion.path d="M6 6l12 12" {...draw} transition={{ duration: 0.2, delay: 0.1 }} />
          <motion.path d="M18 6 6 18" {...draw} transition={{ duration: 0.2, delay: 0.24 }} />
        </>
      )}
    </svg>
  );
}

/** A button that tells its own story: press, wait, done. Or it shakes and asks to try again. */
function ActionButton({ action, state: given, onStateChange, fold = false, pendingText = 'Working', successText = 'Done', errorText = 'Try again', resetAfter = 2200, variant, size, shape, className, children, type = 'button', ...props }: ActionButtonProps) {
  const reduce = useReducedMotion();
  const [own, setOwn] = React.useState<ActionState>('idle');
  const state = given ?? own;
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const inner = React.useRef<HTMLSpanElement>(null);
  const [width, setWidth] = React.useState<number>();
  const [height, setHeight] = React.useState(40);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const alive = React.useRef(true);
  const busy = state === 'pending';
  const ended = state === 'success' || state === 'error';
  const folded = fold && busy;

  React.useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  // The width follows the words, so the button stretches instead of jumping.
  React.useLayoutEffect(() => {
    const element = inner.current;
    if (!element) return;
    const watch = new ResizeObserver(() => {
      setWidth(element.offsetWidth);
      if (scope.current) setHeight(scope.current.offsetHeight);
    });
    watch.observe(element);
    return () => watch.disconnect();
  }, [state, scope]);

  React.useEffect(() => {
    if (reduce || !scope.current) return;
    if (state === 'error') animate(scope.current, { x: [0, -9, 8, -6, 5, -2, 0] }, { duration: 0.5, ease: 'easeInOut' });
    if (state === 'success') animate(scope.current, { scale: [1, 0.95, 1.04, 1] }, { duration: 0.45, ease: 'easeOut' });
  }, [state, reduce, animate, scope]);

  function move(next: ActionState) {
    if (!alive.current) return;
    setOwn(next);
    onStateChange?.(next);
  }
  async function run() {
    if (busy || state === 'success' || !action) return;
    clearTimeout(timer.current);
    move('pending');
    let result: ActionState = 'success';
    try {
      await action();
    } catch {
      result = 'error';
    }
    move(result);
    if (alive.current) timer.current = setTimeout(() => move('idle'), resetAfter);
  }

  const words = { idle: children, pending: pendingText, success: successText, error: errorText }[state];
  return (
    <button
      ref={scope}
      data-slot="action-button"
      data-state={state}
      type={type}
      aria-busy={busy || undefined}
      className={cn(
        buttonVariants({ variant, size, shape }),
        'isolate transition-[box-shadow,background-color,filter,color,border-radius,padding] duration-300',
        ended && 'text-white shadow-dx-key',
        folded && 'rounded-full px-0',
        className,
      )}
      onClick={run}
      {...props}
    >
      <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <AnimatePresence>
          {ended && (
            <motion.span
              key={state}
              className={cn('absolute inset-0', state === 'success' ? 'bg-[color-mix(in_oklab,var(--success)_78%,black)]' : 'bg-[color-mix(in_oklab,var(--destructive)_88%,black)]')}
              initial={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 50% 50%)' }}
              animate={reduce ? { opacity: 1 } : { clipPath: 'circle(120% at 50% 50%)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            />
          )}
        </AnimatePresence>
      </span>
      <motion.span
        className="relative inline-flex h-full items-center justify-center"
        initial={false}
        // As wide as it is high, which makes the circle.
        animate={{ width: folded ? height : (width ?? 'auto') }}
        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
      >
        {/* Holds the width until the first measure. */}
        {width === undefined && <span aria-hidden className="invisible inline-flex items-center gap-2">{words}</span>}
        {/* Out of the flow, so old and new words can pass each other. */}
        <AnimatePresence initial={false}>
          <motion.span
            key={state}
            ref={inner}
            className="absolute inline-flex w-max items-center gap-2"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14, filter: 'blur(4px)' }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {state !== 'idle' && <Mark state={state} />}
            {folded ? <span className="sr-only">{words}</span> : words}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      <span role="status" className="sr-only">{state === 'idle' ? '' : words}</span>
    </button>
  );
}

export { ActionButton };
export type { ActionButtonProps, ActionState };
