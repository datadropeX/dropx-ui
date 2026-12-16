'use client';

import * as React from 'react';
import { Popover as PopoverPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

function Popover(props: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverAnchor(props: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

const popoverVariants = cva(
  'z-50 max-w-[calc(100vw-1rem)] rounded-xl outline-none origin-(--radix-popover-content-transform-origin) data-[state=open]:animate-dx-pop-in data-[state=closed]:animate-dx-fade-out motion-reduce:animate-none',
  {
    variants: {
      variant: {
        default: 'border bg-popover text-popover-foreground shadow-dx-3',
        glass: 'border border-(--dx-glass-border) bg-popover/75 text-popover-foreground shadow-dx-3 backdrop-blur-2xl backdrop-saturate-150',
        bezel: 'bg-popover text-popover-foreground shadow-dx-bezel',
        /** Dark on a light page, light on a dark one. For tips and tours. */
        invert: 'bg-primary text-primary-foreground shadow-dx-3 [&_[data-slot=popover-description]]:text-primary-foreground/75',
      },
      size: { sm: 'w-56 p-3 text-[13px]', md: 'w-72 p-4', lg: 'w-96 p-5', auto: 'w-auto p-2' },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  },
);

function PopoverContent({
  className,
  variant,
  size,
  align = 'center',
  sideOffset = 8,
  arrow = false,
  children,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content> & VariantProps<typeof popoverVariants> & { arrow?: boolean }) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(popoverVariants({ variant, size }), className)}
        {...props}
      >
        {children}
        {arrow && <PopoverPrimitive.Arrow className={cn(variant === 'invert' ? 'fill-primary' : 'fill-popover drop-shadow-[0_1px_0_var(--border)]')} width={14} height={7} />}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}

function PopoverTitle({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="popover-title" className={cn('text-sm font-semibold', className)} {...props} />;
}

function PopoverDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="popover-description" className={cn('mt-1 text-sm text-muted-foreground', className)} {...props} />;
}

function PopoverClose(props: React.ComponentProps<typeof PopoverPrimitive.Close>) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose, PopoverAnchor };
