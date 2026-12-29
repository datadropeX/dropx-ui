'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

type CodeState = 'idle' | 'checking' | 'success' | 'error';

const boxes = {
  box: 'rounded-xl bg-card shadow-dx-inset dark:bg-secondary',
  key: 'rounded-xl bg-card shadow-dx-2 dark:bg-secondary',
  line: 'border-b-2 border-input',
};

const sizes = {
  md: 'h-12 w-10 text-xl',
  lg: 'h-14 w-11 text-2xl sm:h-16 sm:w-14 sm:text-3xl',
};

type CodeInputProps = Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'size' | 'onChange' | 'maxLength'> & {
  /** How many characters. Default 6. */
  length?: number;
  value?: string;
  onValueChange?: (value: string) => void;
  /** Runs with the full code. Return false, or a promise of false, when it is wrong: the boxes shake and empty themselves. */
  onComplete?: (value: string) => unknown;
  /** Sets the state yourself. */
  state?: CodeState;
  /** digits takes 0 to 9. text takes letters too, as capitals. */
  type?: 'digits' | 'text';
  variant?: keyof typeof boxes;
  size?: keyof typeof sizes;
  /** Puts a dash after every so many boxes. */
  group?: number;
  /** Shows dots in place of the characters. */
  mask?: boolean;
};

/** A field for one-time codes. One real input sits over the boxes, so paste and phone autofill work. */
function CodeInput({ length = 6, value: given, onValueChange, onComplete, state: givenState, type = 'digits', variant = 'box', size = 'md', group, mask = false, disabled, className, onFocus, onBlur, 'aria-label': label = 'Code', ...props }: CodeInputProps) {
  const reduce = useReducedMotion();
  const glow = React.useId();
  const input = React.useRef<HTMLInputElement>(null);
  const [own, setOwn] = React.useState('');
  const [ownState, setOwnState] = React.useState<CodeState>('idle');
  const [focused, setFocused] = React.useState(false);
  const alive = React.useRef(true);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const value = (given ?? own).slice(0, length);
  const state = givenState ?? ownState;
  const locked = state === 'checking' || state === 'success';

  React.useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  function put(next: string) {
    setOwn(next);
    onValueChange?.(next);
  }
  async function change(raw: string) {
    if (locked) return;
    const clean = (type === 'digits' ? raw.replace(/\D/g, '') : raw.replace(/[^a-z0-9]/gi, '').toUpperCase()).slice(0, length);
    if (clean === value) return;
    clearTimeout(timer.current);
    setOwnState('idle');
    put(clean);
    if (clean.length < length || !onComplete) return;
    setOwnState('checking');
    let good: unknown;
    try {
      good = await onComplete(clean);
    } catch {
      good = false;
    }
    if (!alive.current) return;
    if (good !== false) return setOwnState('success');
    setOwnState('error');
    // Long enough to see what went wrong, then ready for another go.
    timer.current = setTimeout(() => {
      put('');
      setOwnState('idle');
      input.current?.focus();
    }, 900);
  }

  function motionFor(i: number): TargetAndTransition {
    if (reduce) return {};
    if (state === 'error') return { x: [0, -7, 6, -5, 3, 0], y: 0, transition: { duration: 0.42, delay: i * 0.025 } };
    if (state === 'success') return { x: 0, y: [0, -10, 0], transition: { duration: 0.42, delay: i * 0.055, ease: 'easeOut' } };
    if (state === 'checking') return { x: 0, y: [0, -3, 0], transition: { duration: 0.9, delay: i * 0.08, repeat: Infinity, ease: 'easeInOut' } };
    return { x: 0, y: 0 };
  }

  return (
    <div data-slot="code-input" data-state={state} className={cn('relative w-fit max-w-full', disabled && 'opacity-50', className)}>
      <div aria-hidden className={cn('flex items-center', size === 'lg' ? 'gap-1.5 sm:gap-2.5' : 'gap-1.5 sm:gap-2')}>
        {Array.from({ length }, (_, i) => {
          const letter = value[i];
          const active = focused && !locked && state !== 'error' && i === Math.min(value.length, length - 1);
          return (
            <React.Fragment key={i}>
              {group && i > 0 && i % group === 0 ? <span className="h-0.5 w-2 shrink-0 rounded-full bg-muted-foreground/40 sm:w-3" /> : null}
              <motion.span
                className={cn(
                  'relative grid min-w-0 place-items-center font-semibold tabular-nums transition-[background-color,border-color,color] duration-300',
                  boxes[variant],
                  sizes[size],
                  state === 'error' && 'text-destructive',
                  state === 'success' && 'text-[color-mix(in_oklab,var(--success)_78%,var(--foreground))]',
                  variant === 'line' ? (state === 'error' ? 'border-destructive' : state === 'success' ? 'border-success' : '') : state === 'error' ? 'bg-[color-mix(in_oklab,var(--destructive)_9%,var(--card))]' : state === 'success' ? 'bg-[color-mix(in_oklab,var(--success)_14%,var(--card))]' : '',
                )}
                style={state === 'success' ? { transitionDelay: `${i * 55}ms` } : undefined}
                initial={false}
                animate={motionFor(i)}
              >
                {/* One ring for all boxes. It slides to the next one. */}
                {active && (
                  <motion.span
                    layoutId={reduce ? undefined : glow}
                    className={cn('absolute', variant === 'line' ? 'inset-x-0 -bottom-0.5 h-0.5 bg-brand' : 'inset-0 rounded-[inherit] shadow-[0_0_0_2px_var(--ring),0_0_0_6px_color-mix(in_oklab,var(--ring)_18%,transparent)]')}
                    transition={{ type: 'spring', stiffness: 520, damping: 36 }}
                  />
                )}
                <AnimatePresence initial={false}>
                  {letter !== undefined && (
                    <motion.span
                      key={letter}
                      className="absolute"
                      initial={reduce ? { opacity: 0 } : { y: 14, scale: 0.6, opacity: 0, filter: 'blur(4px)' }}
                      animate={{ y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' }}
                      exit={reduce ? { opacity: 0 } : { y: 12, scale: 0.7, opacity: 0, filter: 'blur(3px)' }}
                      transition={{ type: 'spring', stiffness: 560, damping: 30, delay: state === 'idle' && !value ? i * 0.02 : 0 }}
                    >
                      {mask ? <span className="block size-2.5 rounded-full bg-current" /> : letter}
                    </motion.span>
                  )}
                </AnimatePresence>
                {active && letter === undefined && <span className="h-[45%] w-0.5 animate-pulse rounded-full bg-brand" />}
              </motion.span>
            </React.Fragment>
          );
        })}
      </div>
      <input
        ref={input}
        aria-label={label}
        aria-invalid={state === 'error' || undefined}
        aria-busy={state === 'checking' || undefined}
        autoComplete="one-time-code"
        inputMode={type === 'digits' ? 'numeric' : 'text'}
        autoCapitalize={type === 'digits' ? undefined : 'characters'}
        spellCheck={false}
        value={value}
        readOnly={locked}
        disabled={disabled}
        onChange={(event) => change(event.target.value)}
        // New characters always go at the end.
        onSelect={(event) => {
          const field = event.currentTarget;
          if (field.selectionStart === field.selectionEnd && field.selectionEnd !== field.value.length) field.setSelectionRange(field.value.length, field.value.length);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          setFocused(true);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          setFocused(false);
        }}
        // Invisible, but at 16px so phones do not zoom in.
        className="absolute inset-0 size-full cursor-text bg-transparent text-base tracking-[2em] text-transparent caret-transparent opacity-0 outline-none disabled:cursor-not-allowed"
        {...props}
      />
      <span role="status" className="sr-only">{state === 'error' ? 'Wrong code' : state === 'success' ? 'Code accepted' : ''}</span>
    </div>
  );
}

export { CodeInput };
export type { CodeInputProps, CodeState };
