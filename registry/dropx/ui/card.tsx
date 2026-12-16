'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const cardVariants = cva('relative flex flex-col gap-5 rounded-2xl py-6 text-card-foreground', {
  variants: {
    variant: {
      default: 'bg-card shadow-dx-2',
      raised: 'bg-card shadow-dx-3',
      glass: 'dx-glass border shadow-dx-2',
      flat: 'bg-muted',
      outline: 'border bg-card',
      /** A machined frame around the card. Leave 8px of room for it. */
      bezel: 'bg-card shadow-dx-bezel',
      /** A light that runs round the edge. One per view. */
      beam: 'dx-beam-border animate-dx-beam shadow-dx-2 motion-reduce:animate-none',
      brand: 'dx-brand-gradient text-brand-foreground shadow-dx-brand [&_[data-slot=card-description]]:text-white/85',
      inset: 'bg-muted shadow-dx-inset',
    },
    size: { sm: 'gap-3.5 py-4 [&>[data-slot]]:px-4', md: '', lg: 'gap-7 py-8 [&>[data-slot]]:px-8' },
  },
  defaultVariants: { variant: 'default', size: 'md' },
});

type CardProps = React.ComponentProps<'div'> &
  VariantProps<typeof cardVariants> & {
    /** Rises on hover. Use it when the whole card is a link or a button. */
    interactive?: boolean;
    /** A soft brand light on the card that follows the pointer. */
    spotlight?: boolean;
  };

function Card({ className, variant, size, interactive, spotlight, onPointerMove, children, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(
        cardVariants({ variant, size }),
        interactive &&
          'transition-[translate,box-shadow] duration-300 ease-dx-out hover:-translate-y-1 hover:shadow-dx-3 active:translate-y-0 active:duration-100 motion-reduce:hover:translate-y-0',
        spotlight && 'group/spot',
        className,
      )}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (!spotlight) return;
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
      }}
      {...props}
    >
      {spotlight && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(260px_circle_at_var(--x,50%)_var(--y,0px),color-mix(in_oklab,var(--brand)_18%,transparent),transparent)] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        />
      )}
      {children}
    </div>
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        'grid auto-rows-min items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto]',
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-title" className={cn('font-semibold leading-tight tracking-tight', className)} {...props} />;
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-description" className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('px-6', className)} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-footer" className={cn('flex items-center gap-2 px-6', className)} {...props} />;
}

export { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter, cardVariants };
