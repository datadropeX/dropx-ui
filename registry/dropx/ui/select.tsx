'use client';

import * as React from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
import { Check, ChevronDown } from 'dropx-icons/react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

function SelectGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue(props: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

const selectTriggerVariants = cva(
  'flex w-full items-center justify-between gap-2 whitespace-nowrap outline-none transition-[box-shadow,background-color,border-color] duration-150 data-[placeholder]:text-muted-foreground [&>span]:truncate focus-visible:ring-[3px] focus-visible:ring-ring/40 aria-invalid:ring-2 aria-invalid:ring-destructive/40 disabled:cursor-not-allowed disabled:opacity-50 [&_svg:not([class*=text-])]:text-muted-foreground!',
  {
    variants: {
      variant: {
        raised: 'bg-card shadow-dx-1 hover:bg-muted/60',
        inset: 'bg-card shadow-dx-inset hover:bg-muted/60',
        outline: 'border border-input bg-transparent hover:border-muted-foreground/40',
        soft: 'bg-secondary hover:bg-secondary/80',
        /** As wide as its text, for toolbars and sentences. */
        ghost: 'w-fit font-medium hover:bg-muted data-[state=open]:bg-muted',
        pill: 'w-fit rounded-full bg-card font-medium shadow-dx-1 hover:bg-muted/60',
      },
      size: { sm: 'h-8 rounded-md px-2.5 text-[13px]', md: 'h-10 rounded-lg px-3 text-sm', lg: 'h-12 rounded-xl px-4 text-base' },
    },
    compoundVariants: [{ variant: 'pill', className: 'rounded-full px-4' }],
    defaultVariants: { variant: 'raised', size: 'md' },
  },
);

function SelectTrigger({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & VariantProps<typeof selectTriggerVariants>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(selectTriggerVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown strokeWidth={2} className="size-4 transition-transform duration-200 [[data-state=open]>&]:rotate-180" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  position = 'popper',
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position={position}
        sideOffset={sideOffset}
        className={cn(
          'relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-hidden rounded-xl border bg-popover p-1 text-popover-foreground shadow-dx-3',
          'origin-(--radix-select-content-transform-origin) data-[state=open]:animate-dx-float-in data-[state=closed]:animate-dx-fade-out',
          position === 'popper' && 'w-full min-w-(--radix-select-trigger-width)',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="grid gap-0.5">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn('px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground', className)}
      {...props}
    />
  );
}

type SelectItemProps = React.ComponentProps<typeof SelectPrimitive.Item> & {
  /** Icon, flag or avatar before the text. Shown in the list only. */
  icon?: React.ReactNode;
  /** A second line under the text. Shown in the list only. */
  description?: React.ReactNode;
};

function SelectItem({ className, icon, description, children, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        'relative flex w-full cursor-default items-center gap-2 rounded-lg py-2 pr-8 pl-2.5 text-sm outline-none select-none',
        'data-[highlighted]:bg-muted data-[state=checked]:font-medium data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        '[&_svg]:size-4 [&_svg]:shrink-0',
        className,
      )}
      {...props}
    >
      {icon && <span className="grid shrink-0 place-items-center text-muted-foreground">{icon}</span>}
      <span className="grid gap-0.5">
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        {description && <span className="text-xs font-normal text-muted-foreground">{description}</span>}
      </span>
      <span className="absolute right-2.5 flex items-center text-brand">
        <SelectPrimitive.ItemIndicator>
          <Check className="size-4" strokeWidth={2} />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return <SelectPrimitive.Separator data-slot="select-separator" className={cn('-mx-1 my-1 h-px bg-border', className)} {...props} />;
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue };
