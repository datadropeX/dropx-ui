'use client';

import * as React from 'react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { cn } from '@/registry/dropx/lib/utils';

const roots = {
  /** Rows split by lines. */
  plain: 'w-full',
  /** Each item is its own card. */
  separated: 'grid gap-2.5',
  /** One card that holds every row. */
  boxed: 'rounded-2xl bg-card px-5 shadow-dx-2',
  /** Quiet rows. The open one fills. */
  soft: 'grid gap-1.5',
  /** The open card gets the machined frame. */
  bezel: 'grid gap-4',
};

const rows = {
  plain: 'border-b last:border-b-0',
  separated: 'rounded-xl border bg-card px-4 shadow-[0_1px_2px_rgb(16_24_40/0.05)] transition-shadow data-[state=open]:shadow-dx-2',
  boxed: 'border-b last:border-b-0',
  soft: 'rounded-xl px-4 transition-colors hover:bg-muted data-[state=open]:bg-muted',
  bezel: 'rounded-xl bg-card px-4 shadow-dx-1 transition-shadow duration-300 data-[state=open]:shadow-dx-bezel',
};

type AccordionLook = { variant: keyof typeof roots; indicator: 'plus' | 'chevron' | 'none'; indicatorSide: 'start' | 'end' };

type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root> & Partial<AccordionLook>;

const Ctx = React.createContext<AccordionLook>({ variant: 'plain', indicator: 'plus', indicatorSide: 'end' });

function Accordion({ className, variant = 'plain', indicator = 'plus', indicatorSide = 'end', ...props }: AccordionProps) {
  return (
    <Ctx.Provider value={{ variant, indicator, indicatorSide }}>
      <AccordionPrimitive.Root data-slot="accordion" className={cn(roots[variant], className)} {...props} />
    </Ctx.Provider>
  );
}

function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  const { variant } = React.useContext(Ctx);
  return <AccordionPrimitive.Item data-slot="accordion-item" className={cn(rows[variant], className)} {...props} />;
}

function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  const { indicator, indicatorSide } = React.useContext(Ctx);
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex flex-1 items-center justify-between gap-3 rounded-md py-4 text-left text-[15px] font-medium outline-none transition-colors',
          'hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {indicatorSide === 'end' ? children : <span className="flex-1">{children}</span>}
        {indicator === 'plus' && (
        <span className={cn("relative grid size-6 shrink-0 place-items-center rounded-full border text-muted-foreground transition-[transform,background-color,color] duration-300 ease-dx-spring group-data-[state=open]:rotate-180 group-data-[state=open]:border-transparent group-data-[state=open]:bg-accent group-data-[state=open]:text-accent-foreground", indicatorSide === 'start' && 'order-first')}>
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M6 12h12" />
            <path d="M12 6v12" className="origin-center transition-transform duration-300 group-data-[state=open]:scale-y-0" />
          </svg>
        </span>
        )}
        {indicator === 'chevron' && (
          <svg viewBox="0 0 24 24" className={cn('size-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-dx-out group-data-[state=open]:rotate-180', indicatorSide === 'start' && 'order-first')} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m6 9 6 6 6-6" />
          </svg>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-dx-accordion-up data-[state=open]:animate-dx-accordion-down"
      {...props}
    >
      <div className={cn('pb-4 leading-relaxed', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
