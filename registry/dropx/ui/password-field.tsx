'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';
import { MotionField, type MotionFieldProps } from '@/registry/dropx/ui/motion-field';

type PasswordRule = { label: string; test: (value: string) => boolean };

const standardRules: PasswordRule[] = [
  { label: '8 characters or more', test: (value) => value.length >= 8 },
  { label: 'A capital letter', test: (value) => /\p{Lu}/u.test(value) },
  { label: 'A number', test: (value) => /\p{N}/u.test(value) },
  { label: 'A symbol', test: (value) => /[^\p{L}\p{N}\p{M}\s]/u.test(value) },
];

type PasswordFieldProps = Omit<MotionFieldProps, 'label' | 'type' | 'value' | 'defaultValue' | 'endAdornment' | 'valid'> & {
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** What a good password needs. Each one has a label and a test. */
  rules?: PasswordRule[];
  /** Bars that fill as rules are met. */
  meter?: boolean;
  /** The list of rules, ticked off while typing. */
  checklist?: boolean;
  /** Words for the meter, from the weakest to the strongest. */
  levels?: string[];
};

/** An eye that blinks, then shuts behind a line. */
function Eye({ open }: { open: boolean }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden>
      <motion.g key={String(open)} style={{ originX: '50%', originY: '50%' }} initial={{ scaleY: reduce ? 1 : 0.1 }} animate={{ scaleY: 1 }} transition={{ duration: 0.22, ease: 'easeOut' }}>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </motion.g>
      <motion.path d="M4 4l16 16" initial={false} animate={{ pathLength: open ? 0 : 1, opacity: open ? 0 : 1 }} transition={{ duration: reduce ? 0 : 0.25 }} />
    </svg>
  );
}

const colors = ['bg-destructive', 'bg-warning', 'bg-brand', 'bg-success'];

/** A password field with a blinking eye, a meter, and rules that tick themselves off. */
function PasswordField({ label = 'Password', value: given, defaultValue = '', onValueChange, onChange, rules = standardRules, meter = true, checklist = true, levels = ['Weak', 'Fair', 'Good', 'Strong'], className, autoComplete = 'new-password', ...props }: PasswordFieldProps) {
  const reduce = useReducedMotion();
  const [own, setOwn] = React.useState(defaultValue);
  const value = given ?? own;
  const [shown, setShown] = React.useState(false);
  const met = rules.map((rule) => rule.test(value));
  const passed = met.filter(Boolean).length;
  const done = rules.length > 0 && passed === rules.length;
  // Something typed is at least level 1. The last level needs every rule.
  const level = !value ? 0 : done ? 4 : Math.max(1, Math.min(3, Math.ceil((passed / rules.length) * 4)));

  return (
    <div data-slot="password-field" className={cn('w-full', className)}>
      <MotionField
        label={label}
        type={shown ? 'text' : 'password'}
        autoComplete={autoComplete}
        spellCheck={false}
        value={value}
        valid={done}
        onChange={(event) => {
          onChange?.(event);
          setOwn(event.target.value);
          onValueChange?.(event.target.value);
        }}
        endAdornment={
          <button
            type="button"
            aria-label={shown ? 'Hide password' : 'Show password'}
            onClick={() => setShown(!shown)}
            className="grid size-9 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40"
          >
            <Eye open={shown} />
          </button>
        }
        {...props}
      />
      {meter && (
        <div className="mt-3 flex items-center gap-3">
          <div aria-hidden className="grid flex-1 grid-cols-4 gap-1.5">
            {colors.map((_, i) => (
              <span key={i} className="h-1.5 overflow-hidden rounded-full bg-secondary">
                <motion.span
                  className={cn('block size-full origin-left rounded-full transition-colors duration-300', colors[Math.max(0, level - 1)])}
                  initial={false}
                  animate={{ scaleX: i < level ? 1 : 0 }}
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 26, delay: i < level ? i * 0.05 : (3 - i) * 0.03 }}
                />
              </span>
            ))}
          </div>
          <span role="status" className="relative h-5 w-14 overflow-hidden text-right text-[13px] leading-5 font-medium">
            <AnimatePresence initial={false}>
              {level > 0 && (
                <motion.span
                  key={level}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  {levels[level - 1]}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>
      )}
      {checklist && (
        <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-[13px] sm:grid-cols-2">
          {rules.map((rule, i) => (
            <li key={rule.label} className={cn('flex items-center gap-2 transition-colors duration-300', met[i] ? 'text-foreground' : 'text-muted-foreground')}>
              <svg viewBox="0 0 20 20" fill="none" className="size-4 shrink-0" aria-hidden>
                <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
                <motion.circle cx="10" cy="10" r="8.5" className="fill-success" initial={false} animate={{ scale: met[i] ? 1 : 0 }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 22 }} />
                <motion.path
                  d="m6.4 10.3 2.4 2.4 4.8-5.2"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{ pathLength: met[i] ? 1 : 0, opacity: met[i] ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.2, delay: met[i] && !reduce ? 0.1 : 0 }}
                />
              </svg>
              {rule.label}
              <span className="sr-only">{met[i] ? ', done' : ', missing'}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { PasswordField };
export type { PasswordFieldProps, PasswordRule };
