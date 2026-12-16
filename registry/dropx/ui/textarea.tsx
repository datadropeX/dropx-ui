'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const textareaVariants = cva(
  'block field-sizing-content w-full text-foreground outline-none transition-[box-shadow,background-color,border-color] duration-150 placeholder:text-muted-foreground/80 focus-visible:shadow-[inset_0_1px_2px_rgb(13_14_17/0.06),0_0_0_1px_var(--ring),0_0_0_4px_color-mix(in_oklab,var(--ring)_18%,transparent)] aria-invalid:shadow-[inset_0_1px_2px_rgb(13_14_17/0.06),0_0_0_1px_var(--destructive),0_0_0_4px_color-mix(in_oklab,var(--destructive)_16%,transparent)] disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        inset: 'bg-card shadow-dx-inset',
        outline: 'border border-input bg-transparent hover:border-muted-foreground/40',
        soft: 'bg-secondary hover:bg-secondary/80 focus-visible:bg-card',
        raised: 'bg-card shadow-dx-2',
        underline: 'rounded-none border-b border-input bg-transparent px-0 focus-visible:border-ring focus-visible:shadow-none aria-invalid:border-destructive aria-invalid:shadow-none',
        beam: 'dx-beam-border animate-dx-beam shadow-dx-1 motion-reduce:animate-none',
      },
      size: { sm: 'min-h-18 rounded-md px-2.5 py-2 text-[13px]', md: 'min-h-24 rounded-lg px-3 py-2.5 text-sm', lg: 'min-h-32 rounded-xl px-4 py-3 text-base' },
    },
    compoundVariants: [{ variant: 'underline', className: 'rounded-none px-0' }],
    defaultVariants: { variant: 'inset', size: 'md' },
  },
);

type TextareaProps = React.ComponentProps<'textarea'> & VariantProps<typeof textareaVariants> & {
  /** Buttons or text in a bar inside the field, under the text. */
  actions?: React.ReactNode;
  /** Shows a live character count under the field. Needs maxLength. */
  showCount?: boolean;
};

function Textarea({ className, variant, size, actions, showCount, maxLength, onChange, defaultValue, value, ...props }: TextareaProps) {
  const [count, setCount] = React.useState(String(value ?? defaultValue ?? '').length);
  const field = (
    <textarea
      data-slot="textarea"
      maxLength={maxLength}
      defaultValue={defaultValue}
      value={value}
      onChange={(e) => {
        setCount(e.target.value.length);
        onChange?.(e);
      }}
      className={cn(textareaVariants({ variant, size }), actions ? 'resize-none pb-14' : null, className)}
      {...props}
    />
  );
  const counted = showCount && maxLength;
  if (!counted && !actions) return field;
  return (
    <div data-slot="textarea-group" className="grid w-full gap-1.5">
      {actions ? (
        <div className="relative">
          {field}
          <div data-slot="textarea-actions" className="absolute inset-x-2 bottom-2 flex items-center gap-1.5">{actions}</div>
        </div>
      ) : (
        field
      )}
      {counted && (
        <span className="justify-self-end text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {count}/{maxLength}
        </span>
      )}
    </div>
  );
}

export { Textarea };
