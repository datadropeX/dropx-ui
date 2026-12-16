'use client';

import * as React from 'react';
import { Dialog as DialogPrimitive } from 'radix-ui';
import { Close } from 'dropx-icons/react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

function Dialog(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        'fixed inset-0 z-50 bg-[rgb(13_14_17/0.28)] backdrop-blur-[6px] dark:bg-[rgb(0_0_0/0.55)]',
        'data-[state=open]:animate-dx-fade-in data-[state=closed]:animate-dx-fade-out',
        className,
      )}
      {...props}
    />
  );
}

const dialogVariants = cva(
  'fixed left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 gap-4 overflow-y-auto rounded-2xl p-6 text-popover-foreground outline-none data-[state=open]:animate-dx-pop-in data-[state=closed]:animate-dx-pop-out motion-reduce:animate-none',
  {
    variants: {
      variant: {
        default: 'bg-popover shadow-dx-3',
        bezel: 'bg-popover shadow-dx-bezel',
        glass: 'border border-(--dx-glass-border) bg-popover/75 shadow-dx-3 backdrop-blur-2xl backdrop-saturate-150',
        beam: 'dx-beam-border shadow-dx-3 [--card:var(--popover)] data-[state=open]:[animation:dx-pop-in_0.32s_cubic-bezier(0.2,0.9,0.3,1.15),dx-beam_4s_linear_infinite]! motion-reduce:[animation:none]!',
      },
      size: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-xl',
        xl: 'max-w-3xl',
        /** Fills the screen with a small margin. */
        full: 'h-[calc(100dvh-2rem)] max-w-none grid-rows-[auto_1fr_auto]',
      },
      position: { center: 'top-1/2 -translate-y-1/2', top: 'top-[12vh] max-h-[80vh]' },
    },
    defaultVariants: { variant: 'default', size: 'md', position: 'center' },
  },
);

function DialogContent({
  className,
  variant,
  size,
  position,
  children,
  showClose = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & VariantProps<typeof dialogVariants> & { showClose?: boolean }) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(dialogVariants({ variant, size, position }), className)}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close
            className="absolute top-4 right-4 grid size-8 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40"
            aria-label="Close"
          >
            <Close className="size-4" strokeWidth={2} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="dialog-header" className={cn('flex flex-col gap-1.5 pr-8', className)} {...props} />;
}

const tones = {
  brand: 'bg-accent text-brand',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/14 text-warning',
  destructive: 'bg-destructive/12 text-destructive',
};

/** An icon in a soft circle, above the title. */
function DialogIcon({ className, tone = 'brand', ...props }: React.ComponentProps<'span'> & { tone?: keyof typeof tones }) {
  return <span aria-hidden data-slot="dialog-icon" className={cn('mb-2 grid size-11 place-items-center rounded-xl [&_svg]:size-5.5', tones[tone], className)} {...props} />;
}

function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn('mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn('text-lg font-semibold leading-tight tracking-tight', className)}
      {...props}
    />
  );
}

function DialogDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

export { Dialog, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogIcon, DialogFooter, DialogTitle, DialogDescription };
