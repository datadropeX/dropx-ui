'use client';

import * as React from 'react';
import { Separator as SeparatorPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const separatorVariants = cva('shrink-0', {
  variants: {
    variant: { line: '', dashed: '', fade: '', brand: '', groove: '' },
    orientation: { horizontal: 'h-px w-full', vertical: 'h-full w-px' },
  },
  compoundVariants: [
    { variant: 'line', className: 'bg-border' },
    { variant: 'dashed', orientation: 'horizontal', className: 'bg-[repeating-linear-gradient(90deg,var(--input)_0_6px,transparent_6px_12px)]' },
    { variant: 'dashed', orientation: 'vertical', className: 'bg-[repeating-linear-gradient(180deg,var(--input)_0_6px,transparent_6px_12px)]' },
    { variant: 'fade', orientation: 'horizontal', className: 'bg-[linear-gradient(90deg,transparent,var(--input),transparent)]' },
    { variant: 'fade', orientation: 'vertical', className: 'bg-[linear-gradient(180deg,transparent,var(--input),transparent)]' },
    { variant: 'brand', orientation: 'horizontal', className: 'h-0.5 bg-[linear-gradient(90deg,transparent,var(--brand),var(--brand-2),transparent)]' },
    { variant: 'brand', orientation: 'vertical', className: 'w-0.5 bg-[linear-gradient(180deg,transparent,var(--brand),var(--brand-2),transparent)]' },
    { variant: 'groove', orientation: 'horizontal', className: 'h-0.5 bg-[linear-gradient(180deg,rgb(0_0_0/0.14)_50%,var(--dx-lip)_50%)] dark:bg-[linear-gradient(180deg,rgb(0_0_0/0.8)_50%,rgb(255_255_255/0.1)_50%)]' },
    { variant: 'groove', orientation: 'vertical', className: 'w-0.5 bg-[linear-gradient(90deg,rgb(0_0_0/0.14)_50%,var(--dx-lip)_50%)] dark:bg-[linear-gradient(90deg,rgb(0_0_0/0.8)_50%,rgb(255_255_255/0.1)_50%)]' },
  ],
  defaultVariants: { variant: 'line', orientation: 'horizontal' },
});

type SeparatorProps = React.ComponentProps<typeof SeparatorPrimitive.Root> & {
  variant?: VariantProps<typeof separatorVariants>['variant'];
  /** Where the text sits. Needs children. */
  align?: 'start' | 'center' | 'end';
};

function Separator({ className, orientation = 'horizontal', decorative = true, variant, align = 'center', children, ...props }: SeparatorProps) {
  const line = separatorVariants({ variant, orientation });
  if (children && orientation === 'horizontal') {
    return (
      <div data-slot="separator-label" className={cn('flex w-full items-center gap-3 text-xs font-medium text-muted-foreground', className)}>
        {align !== 'start' && <SeparatorPrimitive.Root decorative={decorative} className={cn(line, 'w-auto flex-1')} {...props} />}
        {children}
        {align !== 'end' && <SeparatorPrimitive.Root decorative={decorative} className={cn(line, 'w-auto flex-1')} {...props} />}
      </div>
    );
  }
  return <SeparatorPrimitive.Root data-slot="separator" decorative={decorative} orientation={orientation} className={cn(line, className)} {...props} />;
}

export { Separator };
