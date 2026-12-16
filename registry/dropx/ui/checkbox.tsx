'use client';

import * as React from 'react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const checkboxVariants = cva(
  'peer relative grid shrink-0 place-items-center bg-card shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--muted-foreground)_50%,transparent)] outline-none transition-[box-shadow,transform,background-color] duration-150 active:scale-90 focus-visible:ring-[3px] focus-visible:ring-ring/40 aria-invalid:ring-2 aria-invalid:ring-destructive/40 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        brand:
          'text-brand-foreground data-[state=checked]:dx-brand-gradient data-[state=indeterminate]:dx-brand-gradient data-[state=checked]:shadow-dx-brand data-[state=indeterminate]:shadow-dx-brand',
        mono: 'text-primary-foreground data-[state=checked]:bg-primary data-[state=indeterminate]:bg-primary data-[state=checked]:shadow-dx-key data-[state=indeterminate]:shadow-dx-key',
        success: 'text-white data-[state=checked]:bg-success data-[state=indeterminate]:bg-success dark:text-[#0d0e11]',
        /** Only the tick takes the colour. */
        outline: 'text-brand data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--brand)] data-[state=indeterminate]:shadow-[inset_0_0_0_1.5px_var(--brand)]',
      },
      size: { sm: 'size-4 rounded-[4px] [&_svg]:size-3', md: 'size-5 rounded-[6px] [&_svg]:size-3.5', lg: 'size-6 rounded-[7px] [&_svg]:size-4' },
      shape: { square: '', circle: 'rounded-full' },
    },
    defaultVariants: { variant: 'brand', size: 'md', shape: 'square' },
  },
);

function CheckMark() {
  return (
    <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="group/ind grid place-items-center">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          className="hidden [stroke-dasharray:14] [stroke-dashoffset:14] animate-[dx-check-draw_0.28s_0.04s_cubic-bezier(0.3,0.9,0.3,1)_forwards] group-data-[state=checked]/ind:block"
          d="M3.5 8.5l3 3 6-7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="hidden group-data-[state=indeterminate]/ind:block"
          d="M4 8h8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </CheckboxPrimitive.Indicator>
  );
}

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & VariantProps<typeof checkboxVariants>;

function Checkbox({ className, variant, size, shape, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root data-slot="checkbox" className={cn(checkboxVariants({ variant, size, shape }), className)} {...props}>
      <CheckMark />
    </CheckboxPrimitive.Root>
  );
}

/** A whole card that can be ticked, for add-ons and features. */
function CheckboxCard({ className, children, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox-card"
      className={cn(
        'group relative flex w-full items-start gap-3 rounded-xl border bg-card p-4 text-left outline-none transition-[box-shadow,border-color,transform] duration-150',
        'hover:shadow-dx-1 active:scale-[0.99] data-[state=checked]:border-brand data-[state=checked]:shadow-[0_0_0_1px_var(--brand),var(--dx-shadow-1)]',
        'focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span className="grid flex-1 gap-0.5 text-sm">{children}</span>
      <span className="grid size-5 shrink-0 place-items-center rounded-[6px] bg-card text-brand-foreground shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--muted-foreground)_50%,transparent)] group-data-[state=checked]:dx-brand-gradient group-data-[state=checked]:shadow-dx-brand [&_svg]:size-3.5">
        <CheckMark />
      </span>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox, CheckboxCard };
