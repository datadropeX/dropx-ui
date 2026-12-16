import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const inputVariants = cva(
  'w-full min-w-0 text-foreground outline-none transition-[box-shadow,background-color,border-color] duration-150 placeholder:text-muted-foreground/80 selection:bg-brand/20 file:mr-3 file:h-7 file:rounded-md file:border-0 file:bg-secondary file:px-2.5 file:text-xs file:font-medium file:text-foreground focus-visible:shadow-[inset_0_1px_2px_rgb(13_14_17/0.06),0_0_0_1px_var(--ring),0_0_0_4px_color-mix(in_oklab,var(--ring)_18%,transparent)] aria-invalid:shadow-[inset_0_1px_2px_rgb(13_14_17/0.06),0_0_0_1px_var(--destructive),0_0_0_4px_color-mix(in_oklab,var(--destructive)_16%,transparent)] disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        inset: 'bg-card shadow-dx-inset',
        outline: 'border border-input bg-transparent hover:border-muted-foreground/40',
        soft: 'bg-secondary hover:bg-secondary/80 focus-visible:bg-card',
        raised: 'bg-card shadow-dx-2',
        underline: 'rounded-none border-b border-input bg-transparent px-0 focus-visible:border-ring focus-visible:shadow-none aria-invalid:border-destructive aria-invalid:shadow-none',
        beam: 'dx-beam-border animate-dx-beam shadow-dx-1 motion-reduce:animate-none',
      },
      size: { sm: 'h-8 rounded-md px-2.5 text-[13px]', md: 'h-10 rounded-lg px-3 text-sm', lg: 'h-12 rounded-xl px-4 text-base' },
    },
    compoundVariants: [{ variant: 'underline', className: 'rounded-none px-0' }],
    defaultVariants: { variant: 'inset', size: 'md' },
  },
);

// Room for what sits inside the field, by size.
const room = {
  sm: { start: 'pl-8', end: 'pr-9', left: 'left-2.5', icon: '[&_svg]:size-3.5' },
  md: { start: 'pl-9', end: 'pr-10', left: 'left-3', icon: '[&_svg]:size-4' },
  lg: { start: 'pl-11', end: 'pr-12', left: 'left-4', icon: '[&_svg]:size-5' },
};

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & VariantProps<typeof inputVariants> & {
  /** Icon or text shown inside the field, before the value. */
  startAdornment?: React.ReactNode;
  /** Icon, text or button shown inside the field, after the value. */
  endAdornment?: React.ReactNode;
};

function Input({ className, type, variant, size, startAdornment, endAdornment, ...props }: InputProps) {
  const space = room[size ?? 'md'];
  const line = variant === 'underline';
  const field = (
    <input
      type={type}
      data-slot="input"
      className={cn(
        inputVariants({ variant, size }),
        startAdornment ? (line ? 'pl-7' : space.start) : null,
        endAdornment ? space.end : null,
        className,
      )}
      {...props}
    />
  );
  if (!startAdornment && !endAdornment) return field;
  return (
    <div data-slot="input-group" className="relative w-full">
      {startAdornment && (
        <span className={cn('pointer-events-none absolute inset-y-0 flex items-center text-muted-foreground', line ? 'left-0' : space.left, space.icon)}>
          {startAdornment}
        </span>
      )}
      {field}
      {endAdornment && (
        <span className={cn('absolute inset-y-0 right-1.5 flex items-center text-muted-foreground', space.icon)}>
          {endAdornment}
        </span>
      )}
    </div>
  );
}

export { Input };
export type { InputProps };
