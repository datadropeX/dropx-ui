'use client';

import * as React from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const TabsContext = React.createContext<{ value?: string; id: string }>({ id: '' });

const lists = {
  pill: 'gap-0.5 rounded-xl bg-secondary p-1 shadow-dx-inset',
  line: 'gap-1 rounded-none border-b data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-l',
  brand: 'gap-0.5 rounded-full bg-secondary p-1 shadow-dx-inset',
  /** Every tab is its own key. */
  keys: 'gap-2',
  soft: 'gap-1',
};

const sizes = { sm: 'h-8 text-[13px]', md: 'h-10 text-sm', lg: 'h-12 text-base' };

type ListLook = { variant: keyof typeof lists; size: keyof typeof sizes };
const ListContext = React.createContext<ListLook>({ variant: 'pill', size: 'md' });

const triggers = {
  pill: 'rounded-lg px-3 data-[state=active]:text-foreground',
  line: 'rounded-md px-3 data-[state=active]:text-foreground',
  brand: 'rounded-full px-4 data-[state=active]:text-brand-foreground',
  keys: 'rounded-lg bg-card px-3.5 shadow-dx-1 active:translate-y-px data-[state=active]:text-accent-foreground',
  soft: 'rounded-lg px-3 hover:bg-muted data-[state=active]:text-accent-foreground',
};

const markers = {
  pill: 'inset-0 rounded-lg bg-card shadow-dx-1',
  line: 'inset-x-2 -bottom-px h-0.5 rounded-full dx-brand-gradient group-data-[orientation=vertical]/tabs:inset-x-auto group-data-[orientation=vertical]/tabs:inset-y-1.5 group-data-[orientation=vertical]/tabs:-left-px group-data-[orientation=vertical]/tabs:h-auto group-data-[orientation=vertical]/tabs:w-0.5',
  brand: 'inset-0 rounded-full dx-brand-gradient shadow-dx-brand',
  keys: 'inset-0 rounded-lg bg-accent shadow-[inset_0_0_0_1.5px_var(--brand)]',
  soft: 'inset-0 rounded-lg bg-accent',
};

/** Tabs with a raised pill that glides to the active tab. */
function Tabs({
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const [inner, setInner] = React.useState(defaultValue);
  const value = valueProp ?? inner;
  const id = React.useId();
  return (
    <TabsContext.Provider value={{ value, id }}>
      <TabsPrimitive.Root
        data-slot="tabs"
        value={value}
        onValueChange={(v) => {
          setInner(v);
          onValueChange?.(v);
        }}
        className={cn('group/tabs flex flex-col gap-3 data-[orientation=vertical]:flex-row data-[orientation=vertical]:gap-6', className)}
        {...props}
      />
    </TabsContext.Provider>
  );
}

function TabsList({
  className,
  variant = 'pill',
  size = 'md',
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & Partial<ListLook>) {
  return (
    <ListContext.Provider value={{ variant, size }}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        className={cn(
          'inline-flex w-fit items-center text-muted-foreground',
          sizes[size],
          'data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
          lists[variant],
          className,
        )}
        {...props}
      />
    </ListContext.Provider>
  );
}

function TabsTrigger({ className, children, value, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const ctx = React.useContext(TabsContext);
  const { variant, size } = React.useContext(ListContext);
  const reduce = useReducedMotion();
  const active = ctx.value === value;
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        'relative inline-flex h-full flex-1 items-center justify-center gap-1.5 whitespace-nowrap font-medium outline-none transition-[color,background-color,translate]',
        'group-data-[orientation=vertical]/tabs:flex-none group-data-[orientation=vertical]/tabs:justify-start',
        size === 'lg' ? 'group-data-[orientation=vertical]/tabs:h-10' : 'group-data-[orientation=vertical]/tabs:h-8',
        'hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40',
        'disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
        triggers[variant],
        className,
      )}
      {...props}
    >
      {active && (
        <motion.span
          layoutId={`${ctx.id}-pill`}
          aria-hidden
          className={cn('absolute', markers[variant])}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
    </TabsPrimitive.Trigger>
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn('flex-1 outline-none data-[state=active]:animate-dx-float-in', className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
