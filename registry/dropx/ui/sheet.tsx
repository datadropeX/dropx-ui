'use client';

import * as React from 'react';
import { Dialog as SheetPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { Close } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

function Sheet(props: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(props: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

const sheetVariants = cva(
  'fixed z-50 flex flex-col gap-4 bg-popover text-popover-foreground shadow-dx-3 outline-none motion-reduce:animate-none',
  {
    variants: {
      side: {
        right:
          'inset-y-2 right-2 w-[calc(100%-1rem)] max-w-sm rounded-2xl border data-[state=open]:animate-dx-slide-in-right data-[state=closed]:animate-dx-slide-out-right',
        left: 'inset-y-2 left-2 w-[calc(100%-1rem)] max-w-sm rounded-2xl border data-[state=open]:animate-dx-slide-in-left data-[state=closed]:animate-dx-slide-out-left',
        top: 'inset-x-0 top-0 max-h-[85vh] rounded-b-3xl border-b data-[state=open]:animate-dx-slide-in-top data-[state=closed]:animate-dx-slide-out-top',
        bottom:
          'inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl border-t data-[state=open]:animate-dx-slide-in-bottom data-[state=closed]:animate-dx-slide-out-bottom',
      },
      variant: {
        floating: '',
        /** Touches the edges of the screen. */
        flush: 'rounded-none',
        glass: 'border-(--dx-glass-border) bg-popover/75 backdrop-blur-2xl backdrop-saturate-150',
      },
      /** Width of a left or right sheet. */
      size: { sm: '', md: '', lg: '', full: '' },
    },
    compoundVariants: [
      { variant: 'flush', side: 'right', className: 'inset-y-0 right-0 w-full border-y-0 border-r-0' },
      { variant: 'flush', side: 'left', className: 'inset-y-0 left-0 w-full border-y-0 border-l-0' },
      { side: ['left', 'right'], size: 'sm', className: 'max-w-xs' },
      { side: ['left', 'right'], size: 'lg', className: 'max-w-xl' },
      { side: ['left', 'right'], size: 'full', className: 'max-w-none' },
    ],
    defaultVariants: { side: 'right', variant: 'floating', size: 'md' },
  },
);

function SheetContent({
  className,
  children,
  side,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & VariantProps<typeof sheetVariants>) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay
        data-slot="sheet-overlay"
        className="fixed inset-0 z-50 bg-[rgb(13_14_17/0.28)] backdrop-blur-[4px] data-[state=open]:animate-dx-fade-in data-[state=closed]:animate-dx-fade-out dark:bg-[rgb(0_0_0/0.55)]"
      />
      <SheetPrimitive.Content data-slot="sheet-content" className={cn(sheetVariants({ side, variant, size }), className)} {...props}>
        {side === 'bottom' && <span aria-hidden className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-border" />}
        {children}
        {side === 'top' && <span aria-hidden className="mx-auto mb-3 h-1.5 w-12 shrink-0 rounded-full bg-border" />}
        <SheetPrimitive.Close
          className="absolute top-4 right-4 grid size-8 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40"
          aria-label="Close"
        >
          <Close className="size-4" strokeWidth={2} />
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sheet-header" className={cn('grid gap-1.5 border-b p-5 pr-14', className)} {...props} />;
}

function SheetBody({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sheet-body" className={cn('flex-1 overflow-y-auto px-5', className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="sheet-footer" className={cn('mt-auto flex flex-col gap-2 border-t p-5 sm:flex-row sm:justify-end', className)} {...props} />;
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title data-slot="sheet-title" className={cn('text-lg font-semibold tracking-tight', className)} {...props} />;
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return <SheetPrimitive.Description data-slot="sheet-description" className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetBody, SheetFooter, SheetTitle, SheetDescription };
