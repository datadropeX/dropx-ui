'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const kbdVariants = cva(
  'inline-flex items-center justify-center gap-1 font-sans font-medium select-none transition-[transform,box-shadow,background-color,color] duration-100 [&_svg]:size-[1.1em]',
  {
    variants: {
      variant: {
        key: 'border border-b-[3px] bg-card text-muted-foreground shadow-[inset_0_1px_0_var(--dx-lip)] data-[pressed]:translate-y-0.5 data-[pressed]:border-b data-[pressed]:bg-accent data-[pressed]:text-accent-foreground',
        solid: 'bg-primary text-primary-foreground shadow-dx-key data-[pressed]:translate-y-px data-[pressed]:shadow-dx-key-pressed',
        soft: 'bg-secondary text-secondary-foreground data-[pressed]:bg-accent data-[pressed]:text-accent-foreground',
        outline: 'border text-muted-foreground data-[pressed]:border-brand data-[pressed]:text-brand',
        /** Takes the colour around it, for use inside a button or tooltip. */
        ghost: 'bg-current/15 text-current',
      },
      size: { sm: 'h-5 min-w-5 rounded-[5px] px-1 text-[11px]', md: 'h-6 min-w-6 rounded-md px-1.5 text-xs', lg: 'h-9 min-w-9 rounded-lg px-2.5 text-sm' },
    },
    defaultVariants: { variant: 'key', size: 'md' },
  },
);

type KbdProps = React.ComponentProps<'kbd'> &
  VariantProps<typeof kbdVariants> & {
    /** Name of a real key, such as "k" or "Control". The cap goes down while someone holds it. */
    listen?: string;
  };

/** A key cap, with a thicker bottom edge. */
function Kbd({ className, variant, size, listen, ...props }: KbdProps) {
  const [pressed, setPressed] = React.useState(false);
  React.useEffect(() => {
    if (!listen) return;
    const down = (event: KeyboardEvent) => event.key.toLowerCase() === listen.toLowerCase() && setPressed(true);
    const up = (event: KeyboardEvent) => event.key.toLowerCase() === listen.toLowerCase() && setPressed(false);
    const clear = () => setPressed(false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
    };
  }, [listen]);
  return <kbd data-slot="kbd" data-pressed={pressed || undefined} className={cn(kbdVariants({ variant, size }), className)} {...props} />;
}

/** Groups keys, for example Ctrl + K. */
function KbdGroup({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="kbd-group" className={cn('inline-flex items-center gap-1 text-xs text-muted-foreground', className)} {...props} />;
}

export { Kbd, KbdGroup };
