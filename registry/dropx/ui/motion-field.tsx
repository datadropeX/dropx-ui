'use client';

import * as React from 'react';
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

/** How the field says no. */
const refusals = {
  shake: { x: [0, -10, 9, -7, 5, -2, 0] },
  nod: { y: [0, 6, -3, 2, 0] },
  bump: { scale: [1, 0.975, 1.015, 1] },
  none: null,
};

const shells = {
  box: 'rounded-xl bg-card shadow-dx-inset',
  soft: 'rounded-xl bg-secondary',
  line: 'rounded-none border-b border-input bg-transparent',
};

type MotionFieldProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  /** Sits inside the field, and moves up when there is something to read below it. */
  label: string;
  variant?: keyof typeof shells;
  /** A line of help under the field. */
  hint?: React.ReactNode;
  /** What is wrong. The field moves when this appears, and the words take the place of the hint. */
  error?: React.ReactNode;
  errorMotion?: keyof typeof refusals;
  /** Change this number to play the error motion again, for example on every failed submit. */
  attempt?: number;
  /** Draws a check at the end. */
  valid?: boolean;
  /** Icon before the value. */
  startAdornment?: React.ReactNode;
  /** Button or text after the value. */
  endAdornment?: React.ReactNode;
};

/** A text field that moves: the label floats, a line of light runs out from the click, and mistakes are felt. */
function MotionField({ label, variant = 'box', hint, error, errorMotion = 'shake', attempt = 0, valid = false, startAdornment, endAdornment, id, className, disabled, placeholder, onPointerDown, onFocus, ...props }: MotionFieldProps) {
  const reduce = useReducedMotion();
  const auto = React.useId();
  const fieldId = id ?? auto;
  const noteId = `${fieldId}-note`;
  const [shell, animate] = useAnimate<HTMLDivElement>();
  // Where the focus line starts, in percent of the width.
  const [from, setFrom] = React.useState(50);
  const pressed = React.useRef(false);
  const wrong = Boolean(error);
  const line = variant === 'line';

  React.useEffect(() => {
    const move = refusals[errorMotion];
    if (wrong && move && !reduce && shell.current) animate(shell.current, move, { duration: 0.45, ease: 'easeInOut' });
  }, [wrong, attempt, errorMotion, reduce, animate, shell]);

  const note = error ?? hint;
  return (
    <div data-slot="motion-field" className={cn('w-full', className)}>
      <div
        ref={shell}
        className={cn(
          'group/field relative flex h-14 items-stretch transition-[background-color,box-shadow,border-color] duration-200',
          shells[variant],
          disabled && 'opacity-50',
          wrong && (line ? 'border-destructive' : 'bg-[color-mix(in_oklab,var(--destructive)_6%,var(--card))]'),
        )}
      >
        {startAdornment && (
          <span className={cn('pointer-events-none flex items-center text-muted-foreground transition-colors group-focus-within/field:text-foreground [&_svg]:size-[18px]', line ? 'pr-3' : 'pl-4')}>{startAdornment}</span>
        )}
        <div className="relative min-w-0 flex-1">
          <input
            id={fieldId}
            data-slot="input"
            aria-invalid={wrong || undefined}
            aria-describedby={note ? noteId : undefined}
            disabled={disabled}
            placeholder={placeholder ?? ' '}
            className={cn(
              'peer size-full bg-transparent pt-5 text-[15px] text-foreground outline-none selection:bg-brand/20 placeholder:text-muted-foreground/70 placeholder:opacity-0 placeholder:transition-opacity focus:placeholder:opacity-100 disabled:cursor-not-allowed',
              line ? 'px-0' : 'px-4',
              startAdornment && !line && 'pl-3',
            )}
            onPointerDown={(event) => {
              onPointerDown?.(event);
              const box = shell.current.getBoundingClientRect();
              pressed.current = true;
              setFrom(((event.clientX - box.left) / box.width) * 100);
            }}
            onFocus={(event) => {
              onFocus?.(event);
              // From the keyboard the line starts in the middle.
              if (!pressed.current) setFrom(50);
              pressed.current = false;
            }}
            {...props}
          />
          <label
            htmlFor={fieldId}
            className={cn(
              'pointer-events-none absolute top-1/2 origin-left -translate-y-[1.35rem] scale-[0.78] text-[15px] text-muted-foreground transition-[translate,scale,color] duration-200 ease-dx-out',
              'peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:-translate-y-[1.35rem] peer-focus:scale-[0.78] peer-autofill:-translate-y-[1.35rem] peer-autofill:scale-[0.78]',
              wrong ? 'text-destructive' : 'peer-focus:text-brand',
              line ? 'left-0' : startAdornment ? 'left-3' : 'left-4',
            )}
          >
            {label}
          </label>
        </div>
        <span className={cn('flex shrink-0 items-center gap-1', line ? 'pl-2' : 'pr-3')}>
          {endAdornment}
          <AnimatePresence initial={false}>
            {(wrong || valid) && (
              <motion.svg
                key={wrong ? 'wrong' : 'valid'}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className={cn('size-5 shrink-0', wrong ? 'text-destructive' : 'text-success')}
                initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -45 }}
                animate={reduce ? { opacity: 1 } : { scale: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0, position: 'absolute', right: 12 }}
                transition={{ type: 'spring', stiffness: 500, damping: 24 }}
              >
                {wrong ? (
                  <path d="M12 7v6M12 17h.01M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z" strokeWidth="2" />
                ) : (
                  <motion.path d="m4.5 12.5 5 5 10-11" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 0.35, delay: 0.08 }} />
                )}
              </motion.svg>
            )}
          </AnimatePresence>
        </span>
        {/* The focus line. Round corners cut it, so it bends with the box. */}
        <span aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]', line && '-bottom-px')}>
          <span
            className={cn(
              'absolute inset-x-0 bottom-0 h-0.5 scale-x-0 transition-[scale,opacity] duration-450 ease-dx-out group-has-[input:focus]/field:scale-x-100 motion-reduce:duration-0',
              wrong ? 'scale-x-100 bg-destructive' : 'dx-brand-gradient',
            )}
            style={{ transformOrigin: `${from}% 50%` }}
          />
        </span>
      </div>
      <AnimatePresence initial={false} mode="wait">
        {note && (
          <motion.div
            key={wrong ? `error-${error}` : 'hint'}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.18, ease: 'easeOut' }}
          >
            <p id={noteId} role={wrong ? 'alert' : undefined} className={cn('pt-2 text-[13px] leading-5', !line && 'px-4', wrong ? 'text-destructive' : 'text-muted-foreground')}>
              {note}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { MotionField };
export type { MotionFieldProps };
