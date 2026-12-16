'use client';

import * as React from 'react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn('grid gap-3', className)} {...props} />;
}

const radioVariants = cva(
  'peer relative grid shrink-0 place-items-center rounded-full border-[1.5px] border-muted-foreground/50 bg-card outline-none transition-[box-shadow,transform,background-color] duration-150 active:scale-90 data-[state=checked]:border-transparent focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        brand: 'text-white data-[state=checked]:dx-brand-gradient data-[state=checked]:shadow-dx-brand',
        mono: 'text-primary-foreground data-[state=checked]:bg-primary data-[state=checked]:shadow-dx-key',
        outline: 'text-brand data-[state=checked]:border-brand data-[state=checked]:shadow-[inset_0_0_0_1px_var(--brand)]',
      },
      size: { sm: 'size-4 [&>span]:size-1.5', md: 'size-5 [&>span]:size-2', lg: 'size-6 [&>span]:size-2.5' },
    },
    defaultVariants: { variant: 'brand', size: 'md' },
  },
);

function RadioGroupItem({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & VariantProps<typeof radioVariants>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(radioVariants({ variant, size }), className)}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="rounded-full bg-current shadow-[0_1px_2px_rgb(0_0_0/0.25)] animate-dx-float-in"
      />
    </RadioGroupPrimitive.Item>
  );
}

/** A selectable card that holds a radio, a title and a line of detail. */
function RadioCard({
  className,
  children,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-card"
      className={cn(
        'group relative flex w-full items-start gap-3 rounded-xl border bg-card p-4 text-left outline-none transition-[box-shadow,border-color,transform] duration-150',
        'hover:shadow-dx-1 active:scale-[0.99] data-[state=checked]:border-brand data-[state=checked]:shadow-[0_0_0_1px_var(--brand),var(--dx-shadow-1)]',
        'focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-muted-foreground/50 bg-card group-data-[state=checked]:border-transparent group-data-[state=checked]:dx-brand-gradient group-data-[state=checked]:shadow-dx-brand">
        <RadioGroupPrimitive.Indicator className="size-2 rounded-full bg-white" />
      </span>
      <span className="grid gap-0.5 text-sm">{children}</span>
    </RadioGroupPrimitive.Item>
  );
}

/** A chip that can be picked, for sizes and weights. */
function RadioChip({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-chip"
      className={cn(
        'inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-lg bg-card px-3.5 text-sm font-medium shadow-dx-1 outline-none transition-[box-shadow,transform,background-color] duration-150 [&_svg]:size-4',
        'hover:bg-muted active:translate-y-px data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--brand)]',
        'focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:text-muted-foreground disabled:line-through disabled:opacity-60',
        className,
      )}
      {...props}
    />
  );
}

/** A colour to pick. Give it an aria-label with the colour's name. */
function RadioSwatch({
  className,
  color,
  style,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, 'color'> & { color: string }) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-swatch"
      style={{ '--swatch': color, ...style } as React.CSSProperties}
      className={cn(
        'size-8 rounded-full bg-(--swatch) shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12),inset_0_1px_2px_rgb(255_255_255/0.4)] outline-none transition-[box-shadow,transform] duration-200 ease-dx-spring',
        'hover:scale-105 active:scale-95 data-[state=checked]:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12),0_0_0_3px_var(--card),0_0_0_5px_var(--swatch)]',
        'focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
      {...props}
    />
  );
}

export { RadioGroup, RadioGroupItem, RadioCard, RadioChip, RadioSwatch };
