'use client';

import * as React from 'react';
import { Label as LabelPrimitive } from 'radix-ui';
import { cn } from '@/registry/dropx/lib/utils';

type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root> & {
  size?: 'sm' | 'md' | 'lg';
  /** Adds a red mark. Set required on the field as well. */
  required?: boolean;
  /** Quiet text at the far end, such as "Optional" or a link. */
  hint?: React.ReactNode;
};

const sizes = { sm: 'text-[13px]', md: 'text-sm', lg: 'text-base' };

function Label({ className, size = 'md', required, hint, children, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        'flex items-center gap-2 leading-none font-medium select-none',
        'peer-disabled:cursor-not-allowed peer-disabled:opacity-50 group-data-[disabled=true]:opacity-50',
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
      {required && <span aria-hidden className="-ml-1 text-destructive">*</span>}
      {hint && <span className="ml-auto text-[13px] font-normal text-muted-foreground">{hint}</span>}
    </LabelPrimitive.Root>
  );
}

export { Label };
