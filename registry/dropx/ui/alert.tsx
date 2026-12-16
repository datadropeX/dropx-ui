import * as React from 'react';
import { Close } from 'dropx-icons/react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const alertVariants = cva(
  'relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 px-4 py-3.5 text-sm has-[>svg]:grid-cols-[2rem_1fr] [&>svg]:size-5 [&>svg]:translate-y-px',
  {
    variants: {
      variant: {
        default: '[--tone:var(--foreground)]',
        brand: '[--tone:var(--brand)]',
        info: '[--tone:var(--brand)]',
        success: '[--tone:var(--success)]',
        warning: '[--tone:var(--warning)]',
        destructive: '[--tone:var(--destructive)]',
      },
      look: {
        soft: 'rounded-xl border border-[color-mix(in_oklab,var(--tone)_22%,var(--border))] bg-[color-mix(in_oklab,var(--tone)_6%,var(--card))] shadow-dx-1 [&>svg]:text-[color:var(--tone)]!',
        outline: 'rounded-xl border bg-card [&>svg]:text-[color:var(--tone)]!',
        solid:
          'rounded-xl bg-[color-mix(in_oklab,var(--tone)_72%,black)] text-white shadow-dx-key dark:bg-[color-mix(in_oklab,var(--tone)_52%,black)] [&_[data-slot=alert-description]]:text-white/90',
        raised: 'rounded-2xl bg-card shadow-dx-2 [&>svg]:text-[color:var(--tone)]!',
        /** Full width with square ends, for the top of a page. */
        banner: 'border-y border-[color-mix(in_oklab,var(--tone)_22%,var(--border))] bg-[color-mix(in_oklab,var(--tone)_8%,var(--card))] [&>svg]:text-[color:var(--tone)]!',
      },
    },
    compoundVariants: [
      { variant: 'default', look: 'soft', className: 'border-border bg-card' },
      { variant: 'default', look: 'solid', className: 'bg-primary text-primary-foreground dark:bg-primary [&_[data-slot=alert-description]]:text-primary-foreground/80' },
    ],
    defaultVariants: { variant: 'default', look: 'soft' },
  },
);

type AlertProps = React.ComponentProps<'div'> &
  VariantProps<typeof alertVariants> & {
    /** Adds a close button that calls this. Hide the alert yourself. */
    onDismiss?: () => void;
  };

function Alert({ className, variant, look, onDismiss, children, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      role={variant === 'destructive' || variant === 'warning' ? 'alert' : 'status'}
      className={cn(alertVariants({ variant, look }), onDismiss && 'pr-12', className)}
      {...props}
    >
      {children}
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-md opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-[3px] focus-visible:ring-ring/40"
        >
          <Close className="size-4" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-title" className={cn('col-start-2 font-semibold tracking-tight', className)} {...props} />;
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-description" className={cn('col-start-2 text-muted-foreground [&_p]:leading-relaxed', className)} {...props} />;
}

/** Optional row of buttons under the description. */
function AlertActions({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-actions" className={cn('col-start-2 mt-2 flex flex-wrap gap-2', className)} {...props} />;
}

export { Alert, AlertTitle, AlertDescription, AlertActions };
