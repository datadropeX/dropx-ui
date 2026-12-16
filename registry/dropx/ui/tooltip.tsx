'use client';

import * as React from 'react';
import { Tooltip as TooltipPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

function TooltipProvider({ delayDuration = 120, ...props }: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />;
}

function Tooltip(props: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  );
}

function TooltipTrigger(props: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

const tooltipVariants = cva(
  'z-50 w-fit max-w-xs font-medium origin-(--radix-tooltip-content-transform-origin) animate-dx-float-in data-[state=closed]:animate-dx-fade-out motion-reduce:animate-none',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-dx-key',
        card: 'bg-popover text-popover-foreground shadow-dx-2',
        brand: 'bg-brand text-brand-foreground shadow-dx-brand',
        glass: 'border border-(--dx-glass-border) bg-popover/75 text-popover-foreground shadow-dx-2 backdrop-blur-xl backdrop-saturate-150',
      },
      size: { sm: 'rounded-md px-2 py-1 text-[11px]', md: 'rounded-lg px-2.5 py-1.5 text-xs', lg: 'rounded-xl px-3.5 py-2.5 text-sm' },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  },
);

const arrows = { default: 'fill-primary', card: 'fill-popover', brand: 'fill-brand', glass: '' };

type TooltipContentProps = React.ComponentProps<typeof TooltipPrimitive.Content> &
  VariantProps<typeof tooltipVariants> & {
    /** The little pointer. The glass look has none. */
    arrow?: boolean;
    /** Keys shown after the text, for example "Ctrl K". */
    shortcut?: string;
  };

function TooltipContent({
  className,
  variant,
  size,
  arrow = true,
  shortcut,
  sideOffset = 6,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(tooltipVariants({ variant, size }), className)}
        {...props}
      >
        {shortcut ? (
          <span className="inline-flex items-center gap-2">
            {children}
            <span className="inline-flex gap-1">
              {shortcut.split(' ').map((key) => (
                <kbd key={key} className="rounded-[4px] bg-current/15 px-1 font-sans text-[0.9em]">{key}</kbd>
              ))}
            </span>
          </span>
        ) : (
          children
        )}
        {arrow && variant !== 'glass' && <TooltipPrimitive.Arrow className={arrows[variant ?? 'default']} width={10} height={5} />}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
