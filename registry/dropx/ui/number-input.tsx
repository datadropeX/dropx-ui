'use client';

import * as React from 'react';
import { Minus, Plus } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

type NumberInputProps = Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'size'> & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'inset' | 'outline' | 'pill' | 'plain';
};

/** A number field with minus and plus keys, for quantities in a cart. */
function NumberInput({
  value,
  defaultValue = 0,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  size = 'md',
  variant = 'inset',
  className,
  disabled,
  onBlur,
  onKeyDown,
  ...props
}: NumberInputProps) {
  const [inner, setInner] = React.useState(defaultValue);
  // Text being typed. It may be unfinished ("-", "1.") or out of range until the field loses focus.
  const [draft, setDraft] = React.useState<string | null>(null);
  const v = value ?? inner;
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const change = (next: number) => {
    if (next === v) return;
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  // A whole-number step means whole values only, so a cart can't hold 1.5 jars.
  const parse = (text: string | null) => {
    const n = Number(text);
    if (!text || !Number.isFinite(n)) return null;
    return Number.isInteger(step) ? Math.round(n) : n;
  };
  const commit = (offset = 0) => {
    change(clamp((parse(draft) ?? v) + offset));
    setDraft(null);
  };
  const key = cn(
    'grid aspect-square h-full place-items-center text-foreground outline-none transition-[transform,box-shadow,background-color] duration-100',
    'hover:bg-muted active:translate-y-px active:shadow-none focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-40',
    variant === 'inset' && 'rounded-md bg-card shadow-dx-1',
    variant === 'outline' && 'rounded-md',
    variant === 'pill' && 'rounded-full bg-card shadow-dx-1',
    variant === 'plain' && 'rounded-full bg-secondary',
  );
  return (
    <div
      data-slot="number-input"
      className={cn(
        'inline-flex items-center gap-1',
        { sm: 'h-9', md: 'h-10', lg: 'h-12' }[size],
        variant === 'inset' && 'rounded-lg bg-secondary p-1 shadow-dx-inset',
        variant === 'outline' && 'rounded-lg border border-input p-1',
        variant === 'pill' && 'rounded-full bg-secondary p-1 shadow-dx-inset',
        disabled && 'opacity-50',
        className,
      )}
    >
      <button type="button" className={key} aria-label="Decrease" disabled={disabled || v <= min} onClick={() => commit(-step)}>
        <Minus className="size-4" strokeWidth={2} />
      </button>
      <input
        type="text"
        inputMode={Number.isInteger(step) ? 'numeric' : 'decimal'}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        aria-valuenow={v}
        role="spinbutton"
        disabled={disabled}
        value={draft ?? v}
        onChange={(e) => {
          const text = e.target.value.replace(/[^\d.-]/g, '');
          const n = parse(text);
          setDraft(text);
          if (n !== null && n === clamp(n)) change(n);
        }}
        onBlur={(e) => {
          if (draft !== null) commit();
          onBlur?.(e);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === 'ArrowUp') { e.preventDefault(); commit(step); }
          if (e.key === 'ArrowDown') { e.preventDefault(); commit(-step); }
          if (e.key === 'Enter' && draft !== null) commit();
        }}
        className={cn('bg-transparent text-center font-semibold tabular-nums outline-none', size === 'lg' ? 'w-14 text-lg' : 'w-10 text-sm')}
        {...props}
      />
      <button type="button" className={key} aria-label="Increase" disabled={disabled || v >= max} onClick={() => commit(step)}>
        <Plus className="size-4" strokeWidth={2} />
      </button>
    </div>
  );
}

export { NumberInput };
