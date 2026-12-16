import * as React from 'react';
import { Slot } from 'radix-ui';
import { Close } from 'dropx-icons/react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center whitespace-nowrap font-medium transition-colors [&>svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-dx-key',
        brand: 'dx-brand-gradient text-brand-foreground shadow-dx-brand',
        soft: 'bg-secondary text-secondary-foreground',
        outline: 'bg-card text-foreground shadow-dx-1',
        accent: 'bg-accent text-accent-foreground',
        success: 'bg-success/12 text-success',
        warning: 'bg-warning/14 text-warning',
        destructive: 'bg-destructive/12 text-destructive',
        info: 'bg-info/12 text-info',
        'success-solid': 'bg-[color-mix(in_oklab,var(--success)_78%,black)] text-white dark:bg-[color-mix(in_oklab,var(--success)_58%,black)]',
        'destructive-solid': 'bg-[color-mix(in_oklab,var(--destructive)_78%,black)] text-white dark:bg-[color-mix(in_oklab,var(--destructive)_58%,black)]',
        beam: 'dx-beam-border animate-dx-beam text-foreground motion-reduce:animate-none',
        sheen: 'dx-sheen bg-primary text-primary-foreground shadow-dx-key dark:after:mix-blend-multiply dark:after:invert',
        glass: 'dx-glass border text-foreground shadow-dx-1',
      },
      size: { sm: 'gap-1 px-2 py-px text-[11px] [&>svg]:size-3', md: 'gap-1.5 px-2.5 py-0.5 text-xs [&>svg]:size-3.5', lg: 'gap-1.5 px-3 py-1 text-sm [&>svg]:size-4' },
      shape: { pill: 'rounded-full', square: 'rounded-md' },
    },
    defaultVariants: { variant: 'soft', size: 'md', shape: 'pill' },
  },
);

type BadgeProps = React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
    /** Adds a small status dot before the text. Set pulse for a live dot. */
    dot?: boolean | 'pulse';
    /** Adds a cross that calls this. Use it for filters and tags. Not used with asChild. */
    onRemove?: () => void;
  };

function Badge({ className, variant, size, shape, asChild = false, dot, onRemove, children, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : 'span';
  return (
    <Comp data-slot="badge" className={cn(badgeVariants({ variant, size, shape }), className)} {...props}>
      {dot && (
        <span className="relative flex size-1.5" aria-hidden>
          {dot === 'pulse' && (
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />
          )}
          <span className="relative inline-flex size-1.5 rounded-full bg-current" />
        </span>
      )}
      <Slot.Slottable>{children}</Slot.Slottable>
      {onRemove && !asChild && (
        <button
          type="button"
          aria-label={typeof children === 'string' ? `Remove ${children}` : 'Remove'}
          onClick={onRemove}
          className="relative -mr-1 grid size-4 place-items-center rounded-full opacity-60 outline-none transition-opacity after:absolute after:-inset-1.5 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3"
        >
          <Close strokeWidth={2.5} />
        </button>
      )}
    </Comp>
  );
}

export { Badge, badgeVariants };
