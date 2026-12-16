'use client';

import * as React from 'react';
import { Switch as SwitchPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const switchVariants = cva(
  'peer group relative inline-flex shrink-0 items-center rounded-full p-0.5 outline-none transition-[background-color,box-shadow] duration-200 bg-input shadow-dx-inset data-[state=checked]:shadow-[inset_0_1px_2px_rgb(0_0_0/0.18)] focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        brand: 'data-[state=checked]:dx-brand-gradient',
        success: 'data-[state=checked]:bg-success',
        mono: 'data-[state=checked]:bg-primary',
        glow: 'data-[state=checked]:dx-brand-gradient data-[state=checked]:shadow-[inset_0_1px_2px_rgb(0_0_0/0.18),0_0_18px_color-mix(in_oklab,var(--brand)_60%,transparent)]',
      },
      size: { sm: 'h-5 w-9', md: 'h-6 w-11', lg: 'h-8 w-14' },
      shape: { pill: '', square: '' },
    },
    compoundVariants: [
      { shape: 'square', size: 'sm', className: 'rounded-[6px]' },
      { shape: 'square', size: 'md', className: 'rounded-[7px]' },
      { shape: 'square', size: 'lg', className: 'rounded-[9px]' },
    ],
    defaultVariants: { variant: 'brand', size: 'md', shape: 'pill' },
  },
);

const thumbSize = {
  sm: 'size-4 data-[state=checked]:translate-x-4 group-active:w-5 group-active:data-[state=checked]:translate-x-3 [&_svg]:size-2.5',
  md: 'size-5 data-[state=checked]:translate-x-5 group-active:w-6 group-active:data-[state=checked]:translate-x-4 [&_svg]:size-3',
  lg: 'size-7 data-[state=checked]:translate-x-6 group-active:w-8 group-active:data-[state=checked]:translate-x-5 [&_svg]:size-4',
};

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> &
  VariantProps<typeof switchVariants> & {
    /** Icon inside the thumb while it is on. */
    onIcon?: React.ReactNode;
    /** Icon inside the thumb while it is off. */
    offIcon?: React.ReactNode;
  };

function Switch({ className, variant, size, shape, onIcon, offIcon, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root data-slot="switch" className={cn(switchVariants({ variant, size, shape }), className)} {...props}>
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'pointer-events-none grid place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#f1f1f4_70%)] text-[#16171c] dark:bg-[radial-gradient(circle_at_35%_30%,#fff,#d9d9e0_75%)]',
          'shadow-[0_1px_1px_rgb(13_14_17/0.12),0_2px_6px_-1px_rgb(13_14_17/0.25),inset_0_-1px_0_rgb(13_14_17/0.06)]',
          'transition-[transform,width] duration-300 ease-dx-spring',
          variant === 'mono' && 'dark:data-[state=checked]:bg-none dark:data-[state=checked]:bg-primary-foreground dark:data-[state=checked]:text-primary',
          shape === 'square' && { sm: 'rounded-[4px]', md: 'rounded-[5px]', lg: 'rounded-[7px]' }[size ?? 'md'],
          thumbSize[size ?? 'md'],
        )}
      >
        {onIcon && <span className="col-start-1 row-start-1 grid scale-50 opacity-0 transition-[scale,opacity] duration-200 group-data-[state=checked]:scale-100 group-data-[state=checked]:opacity-100">{onIcon}</span>}
        {offIcon && <span className="col-start-1 row-start-1 grid text-[#6b6c74] transition-[scale,opacity] duration-200 group-data-[state=checked]:scale-50 group-data-[state=checked]:opacity-0">{offIcon}</span>}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { Switch };
