import * as React from 'react';
import { Slot } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const buttonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium select-none outline-none transition-[transform,box-shadow,background-color,filter,opacity] duration-150 ease-dx-out active:translate-y-px focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 disabled:aria-busy:opacity-100 aria-busy:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-dx-key hover:brightness-[1.15] active:shadow-dx-key-pressed dark:hover:brightness-95',
        brand:
          'dx-brand-gradient text-brand-foreground shadow-dx-brand hover:brightness-110 active:shadow-dx-key-pressed',
        soft: 'bg-secondary text-secondary-foreground shadow-dx-1 hover:bg-muted',
        outline: 'bg-card text-foreground shadow-dx-1 hover:bg-muted',
        ghost: 'text-foreground hover:bg-muted',
        key: 'bg-secondary text-secondary-foreground shadow-[inset_0_1px_0_var(--dx-lip),0_4px_0_color-mix(in_oklab,var(--secondary)_78%,black),0_8px_14px_-4px_rgb(0_0_0/0.25)] hover:brightness-[0.98] active:translate-y-1 active:shadow-[inset_0_1px_0_var(--dx-lip),0_0_0_color-mix(in_oklab,var(--secondary)_78%,black),0_2px_4px_-2px_rgb(0_0_0/0.25)] dark:hover:brightness-110',
        'key-brand':
          'bg-brand text-brand-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_4px_0_color-mix(in_oklab,var(--brand)_68%,black),0_10px_18px_-6px_color-mix(in_oklab,var(--brand)_60%,transparent)] hover:brightness-105 active:translate-y-1 active:shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_0_0_color-mix(in_oklab,var(--brand)_68%,black),0_2px_4px_-2px_rgb(0_0_0/0.3)]',
        sheen:
          'dx-sheen bg-primary text-primary-foreground shadow-dx-key active:shadow-dx-key-pressed dark:after:mix-blend-multiply dark:after:invert',
        beam: 'dx-beam-border animate-dx-beam text-foreground shadow-dx-1 hover:brightness-[0.98] motion-reduce:animate-none dark:hover:brightness-125',
        tint: 'bg-brand/10 text-accent-foreground hover:bg-brand/16',
        success:
          'bg-[color-mix(in_oklab,var(--success)_78%,black)] text-white shadow-dx-key hover:brightness-110 active:shadow-dx-key-pressed dark:bg-[color-mix(in_oklab,var(--success)_58%,black)]',
        glass: 'dx-glass border text-foreground shadow-dx-2 hover:brightness-105',
        destructive:
          'bg-destructive text-destructive-foreground shadow-dx-key hover:brightness-110 active:shadow-dx-key-pressed',
        link: 'text-brand underline-offset-4 hover:underline active:translate-y-0',
      },
      size: {
        sm: 'h-8 rounded-md px-3 text-[13px]',
        default: 'h-10 rounded-lg px-4 text-sm',
        lg: 'h-12 rounded-xl px-6 text-[15px]',
        xl: 'h-14 rounded-2xl px-8 text-base',
        icon: 'size-10 rounded-lg',
        'icon-lg': 'size-12 rounded-xl',
        'icon-sm': 'size-8 rounded-md',
      },
      /** pill rounds the ends, or makes an icon button a circle. */
      shape: { default: '', pill: 'rounded-full' },
    },
    defaultVariants: { shape: 'default', variant: 'default', size: 'default' },
  },
);

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (for example a link) with button styles. */
    asChild?: boolean;
    /** Shows a spinner and disables the button, so it can't be pressed twice. Not used with asChild. */
    loading?: boolean;
  };

function Button({ className, variant, size, shape, asChild = false, loading = false, disabled, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';
  return (
    <Comp
      data-slot="button"
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...props}
      disabled={disabled || (loading && !asChild)}
    >
      {loading && !asChild ? (
        <>
          <span className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="size-4 animate-spin" fill="none" aria-hidden>
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="invisible inline-flex items-center gap-2">{children}</span>
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
