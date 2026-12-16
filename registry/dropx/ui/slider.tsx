'use client';

import * as React from 'react';
import { Slider as SliderPrimitive } from 'radix-ui';
import { cn } from '@/registry/dropx/lib/utils';

const fills = { brand: 'dx-brand-gradient', mono: 'bg-primary', success: 'bg-success', soft: 'bg-brand/35' };

const sizes = {
  sm: { track: 'data-[orientation=horizontal]:h-1 data-[orientation=vertical]:w-1', thumb: 'size-4' },
  md: { track: 'data-[orientation=horizontal]:h-2 data-[orientation=vertical]:w-2', thumb: 'size-5' },
  lg: { track: 'data-[orientation=horizontal]:h-3.5 data-[orientation=vertical]:w-3.5', thumb: 'size-7' },
  /** A thick bar with a thin grip, like a volume control on a phone. */
  bar: { track: 'rounded-xl data-[orientation=horizontal]:h-10 data-[orientation=vertical]:w-10', thumb: 'h-6 w-1.5 data-[orientation=vertical]:h-1.5 data-[orientation=vertical]:w-6' },
};

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  variant?: keyof typeof fills;
  size?: keyof typeof sizes;
  /** Text under the track. Each value must be between min and max. */
  marks?: { value: number; label: string }[];
  /** Shows the value in a bubble above each thumb while dragging or focused. */
  showValue?: boolean;
  /** Formats the value shown in the bubble. */
  format?: (value: number) => string;
};

function Slider({ className, defaultValue, value, min = 0, max = 100, variant = 'brand', size = 'md', marks, showValue, format = String, onValueChange, ...props }: SliderProps) {
  const [inner, setInner] = React.useState(value ?? defaultValue ?? [min]);
  const values = value ?? inner;
  const horizontal = props.orientation !== 'vertical';
  // Radix keeps the thumb inside the track, so marks move in by the same amount.
  const inset = { sm: 8, md: 10, lg: 14, bar: 3 }[size];
  const slider = (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      onValueChange={(v) => {
        setInner(v);
        onValueChange?.(v);
      }}
      className={cn(
        'relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50',
        'data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn('relative grow overflow-hidden rounded-full bg-secondary shadow-dx-inset', sizes[size].track)}
      >
        <SliderPrimitive.Range data-slot="slider-range" className={cn('absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full', fills[variant])} />
      </SliderPrimitive.Track>
      {values.map((v, i) => (
        <SliderPrimitive.Thumb
          key={i}
          data-slot="slider-thumb"
          className={cn(
            'group/thumb relative block shrink-0 cursor-grab rounded-full bg-white shadow-[0_0_0_1px_rgb(13_14_17/0.08),0_2px_6px_-1px_rgb(13_14_17/0.25),inset_0_-2px_0_rgb(13_14_17/0.06)] outline-none transition-[transform,box-shadow] duration-150',
            'hover:scale-110 active:scale-95 active:cursor-grabbing focus-visible:ring-[4px] focus-visible:ring-ring/30 disabled:pointer-events-none',
            sizes[size].thumb,
            size === 'bar' && (horizontal ? '-translate-x-2' : 'translate-y-2'),
          )}
        >
          {showValue && (
            <span className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 scale-90 rounded-md bg-primary px-2 py-1 text-xs font-medium whitespace-nowrap text-primary-foreground opacity-0 shadow-dx-key transition-[opacity,transform] duration-150 group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-focus-visible/thumb:scale-100 group-focus-visible/thumb:opacity-100 group-active/thumb:scale-100 group-active/thumb:opacity-100">
              {format(v)}
            </span>
          )}
        </SliderPrimitive.Thumb>
      ))}
    </SliderPrimitive.Root>
  );
  if (!marks || !horizontal) return slider;
  return (
    <div data-slot="slider-group" className="grid w-full gap-2">
      {slider}
      <div aria-hidden className="relative h-4 text-xs text-muted-foreground" style={{ marginInline: inset }}>
        {marks.map((mark) => {
          const at = ((mark.value - min) / (max - min)) * 100;
          const on = values.length > 1 ? mark.value >= values[0] && mark.value <= values[values.length - 1] : mark.value <= values[0];
          return (
            <span key={mark.value} style={{ left: `${at}%` }} className={cn('absolute -translate-x-1/2 whitespace-nowrap tabular-nums transition-colors', on && 'font-medium text-foreground')}>
              {mark.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export { Slider };
