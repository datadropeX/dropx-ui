'use client';

import * as React from 'react';
import { Progress as ProgressPrimitive } from 'radix-ui';
import { cn } from '@/registry/dropx/lib/utils';

const fills = {
  brand: 'dx-brand-gradient',
  mono: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
};

type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root> & {
  /** Leave value empty for a looping bar when the length isn't known. */
  value?: number | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: keyof typeof fills;
  /** Moving stripes, for work that is still going on. */
  striped?: boolean;
  /** Splits the bar into this many parts. */
  segments?: number;
};

const heights = { sm: 'h-1.5', md: 'h-2', lg: 'h-3', xl: 'h-5' };

function Progress({ className, value, max = 100, size = 'md', variant = 'brand', striped, segments, ...props }: ProgressProps) {
  const indeterminate = value == null;
  const done = ((value ?? 0) / max) * 100;
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={cn('relative w-full overflow-hidden rounded-full bg-secondary shadow-dx-inset', heights[size], className)}
      {...props}
      style={{
        // Cuts thin gaps, so the same bar reads as separate steps.
        ...(segments && segments > 1
          ? { maskImage: `repeating-linear-gradient(90deg, #000 0 calc((100% + 4px) / ${segments} - 4px), transparent 0 calc((100% + 4px) / ${segments}))` }
          : null),
        ...props.style,
      }}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          'relative h-full overflow-hidden rounded-full shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]',
          fills[variant],
          segments && 'rounded-none',
          indeterminate ? 'w-2/5 animate-dx-progress' : 'w-full transition-transform duration-500 ease-dx-out',
        )}
        style={indeterminate ? undefined : { transform: `translateX(-${100 - done}%)` }}
      >
        {striped && (
          <span
            aria-hidden
            className="absolute inset-0 animate-dx-stripes bg-[linear-gradient(45deg,rgb(255_255_255/0.28)_25%,transparent_25%_50%,rgb(255_255_255/0.28)_50%_75%,transparent_75%)] bg-[length:16px_16px] motion-reduce:animate-none"
          />
        )}
      </ProgressPrimitive.Indicator>
    </ProgressPrimitive.Root>
  );
}

const strokes = { brand: 'var(--brand)', mono: 'var(--primary)', success: 'var(--success)', warning: 'var(--warning)', destructive: 'var(--destructive)' };

type ProgressRingProps = Omit<React.ComponentProps<typeof ProgressPrimitive.Root>, 'value'> & {
  value: number;
  variant?: keyof typeof strokes;
  /** Width in pixels. */
  size?: number;
  /** Line width in pixels. */
  thickness?: number;
};

/** Progress as a circle. Put a number or an icon inside. */
function ProgressRing({ value, max = 100, variant = 'brand', size = 72, thickness = 7, className, style, children, ...props }: ProgressRingProps) {
  const id = React.useId();
  const radius = (size - thickness) / 2;
  const length = 2 * Math.PI * radius;
  const part = Math.min(1, Math.max(0, value / max));
  const circle = { cx: size / 2, cy: size / 2, r: radius, fill: 'none', strokeWidth: thickness };
  return (
    <ProgressPrimitive.Root
      data-slot="progress-ring"
      value={value}
      max={max}
      className={cn('relative inline-grid shrink-0 place-items-center text-sm font-semibold tabular-nums', className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      <svg aria-hidden width={size} height={size} className="absolute inset-0 -rotate-90">
        <defs>
          <linearGradient id={id}>
            <stop stopColor="var(--brand)" />
            <stop offset="1" stopColor="var(--brand-2)" />
          </linearGradient>
        </defs>
        <circle {...circle} stroke="var(--secondary)" />
        <circle
          {...circle}
          stroke={variant === 'brand' ? `url(#${id})` : strokes[variant]}
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - part)}
          opacity={part ? 1 : 0}
          className="transition-[stroke-dashoffset] duration-700 ease-dx-out"
        />
      </svg>
      <span className="relative">{children}</span>
    </ProgressPrimitive.Root>
  );
}

export { Progress, ProgressRing };
