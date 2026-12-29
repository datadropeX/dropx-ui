'use client';

import * as React from 'react';
import { Check, DeliveryTruck, Minus, OrderList, Team, type DropXIcon } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type Plan = { id: string; name: string; price: number };
/** true shows a check, false a dash, and text is shown as it is. One value for each plan, in order. */
type Row = { label: string; values: (boolean | string)[] };
type Group = { title: string; icon: DropXIcon; rows: Row[] };

type PricingCompareProps = { className?: string; title?: string; plans?: Plan[]; groups?: Group[]; onChoose?: (plan: string) => void };

const defaultPlans: Plan[] = [{ id: 'starter', name: 'Starter', price: 0 }, { id: 'growth', name: 'Growth', price: 29 }, { id: 'scale', name: 'Scale', price: 79 }];

const defaultGroups: Group[] = [
  { title: 'Selling', icon: OrderList, rows: [
    { label: 'Orders a month', values: ['50', 'No limit', 'No limit'] },
    { label: 'Shops', values: ['1', '3', 'No limit'] },
    { label: 'Facebook and WhatsApp inbox', values: [true, true, true] },
    { label: 'Discount codes', values: [false, true, true] },
  ] },
  { title: 'Delivery', icon: DeliveryTruck, rows: [
    { label: 'Courier booking', values: [false, true, true] },
    { label: 'Label printing', values: [false, true, true] },
    { label: 'Returns and exchanges', values: [false, false, true] },
  ] },
  { title: 'Team', icon: Team, rows: [
    { label: 'People', values: ['1', '5', 'No limit'] },
    { label: 'Roles', values: [false, true, true] },
    { label: 'Activity log', values: [false, false, true] },
  ] },
];

function Value({ value }: { value: boolean | string }) {
  if (typeof value === 'string') return <span className="font-medium">{value}</span>;
  return value ? <Enter as="span" from="pop" className="inline-block"><Check size={19} strokeWidth={2} title="Yes" className="inline" /></Enter> : <span className="text-muted-foreground/60"><Minus size={17} title="No" className="inline" /></span>;
}

/** Every plan against every feature. On phones it shows one plan at a time. */
export function PricingCompare({ className, title = 'Compare the plans', plans = defaultPlans, groups = defaultGroups, onChoose }: PricingCompareProps) {
  const [shown, setShown] = React.useState(plans[Math.min(1, plans.length - 1)].id);
  const only = (id: string) => id !== shown && 'hidden md:table-cell';
  return (
    <section className={cn('bg-background px-6 py-20', className)}>
      <div className="mx-auto max-w-6xl">
        <TextReveal as="h2" variant="mask" className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</TextReveal>
        <Tabs value={shown} onValueChange={setShown} className="mt-6 md:hidden">
          <TabsList aria-label="Plan" className="w-full [&>*]:flex-1">{plans.map((plan) => <TabsTrigger key={plan.id} value={plan.id}>{plan.name}</TabsTrigger>)}</TabsList>
        </Tabs>
        <table className="mt-6 w-full table-fixed text-left md:mt-10">
          <thead className="sticky top-0 z-10 bg-background">
            <tr className="border-b">
              <th scope="col" className="w-1/2 py-5 align-bottom text-sm font-normal text-muted-foreground md:w-[34%]">Price for a month</th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col" className={cn('py-5 align-bottom', only(plan.id))}>
                  <span className="block font-semibold">{plan.name}</span>
                  <span className="mt-0.5 block text-sm font-normal text-muted-foreground tabular-nums">{plan.price ? <>${plan.price.toLocaleString('en-US')}</> : 'Free'}</span>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map(({ title: name, icon: Icon, rows }) => (
            <tbody key={name}>
              <tr><th scope="rowgroup" colSpan={plans.length + 1} className="pt-9 pb-3"><span className="flex items-center gap-2 font-semibold"><Icon size={19} /> {name}</span></th></tr>
              {rows.map((row) => (
                <tr key={row.label} className="border-t transition-colors hover:bg-muted/60">
                  <th scope="row" className="py-3.5 pr-4 text-[15px] font-normal text-muted-foreground">{row.label}</th>
                  {row.values.map((value, i) => <td key={plans[i].id} className={cn('py-3.5 text-[15px]', only(plans[i].id))}><Value value={value} /></td>)}
                </tr>
              ))}
            </tbody>
          ))}
          <tfoot>
            <tr className="border-t">
              <td />
              {plans.map((plan, i) => <td key={plan.id} className={cn('py-6 pr-4', only(plan.id))}><Button variant={i === 1 ? 'default' : 'outline'} onClick={() => onChoose?.(plan.id)}>Choose {plan.name}</Button></td>)}
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
