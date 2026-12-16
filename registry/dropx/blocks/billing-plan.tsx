'use client';

import * as React from 'react';
import { CreditCard, Download, MobilePayment, OrderList, PlanUpgrade, Sms, StorageDrive, TakaSign, type DropXIcon } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Progress } from '@/registry/dropx/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/registry/dropx/ui/radio-group';
import { cn } from '@/registry/dropx/lib/utils';

type Usage = { label: string; used: number; limit: number; unit?: string; icon: DropXIcon };
type Bill = { id: string; date: string; amount: number; paid: boolean };

type BillingPlanProps = {
  className?: string;
  plan?: { name: string; price: number; renews: string };
  usage?: Usage[];
  bills?: Bill[];
  onUpgrade?: () => void;
  onDownload?: (id: string) => void;
};

const defaultUsage: Usage[] = [
  { label: 'Orders', used: 842, limit: 1000, icon: OrderList },
  { label: 'SMS', used: 1960, limit: 2000, icon: Sms },
  { label: 'Photos and files', used: 3.2, limit: 10, unit: ' GB', icon: StorageDrive },
];

const defaultBills: Bill[] = [
  { id: 'B-1208', date: '1 December 2026', amount: 1490, paid: false },
  { id: 'B-1184', date: '1 November 2026', amount: 1490, paid: true },
  { id: 'B-1151', date: '1 October 2026', amount: 1490, paid: true },
  { id: 'B-1120', date: '1 September 2026', amount: 990, paid: true },
];

const methods = [
  { id: 'wallet', label: 'bKash ending 482', note: 'Pays by itself each month', icon: MobilePayment },
  { id: 'card', label: 'Visa ending 2210', note: 'Runs out in 08/28', icon: CreditCard },
];

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums"><TakaSign className="mx-[-0.1em] inline size-[1.1em] align-[-0.2em]" strokeWidth={2} />{amount.toLocaleString('en-IN')}</span>;
}

/** The plan, what is used up, how it is paid, and every bill. */
export function BillingPlan({ className, plan = { name: 'Growth', price: 1490, renews: '1 January' }, usage = defaultUsage, bills = defaultBills, onUpgrade, onDownload }: BillingPlanProps) {
  const [method, setMethod] = React.useState(methods[0].id);
  const tight = usage.find((item) => item.used / item.limit > 0.95);
  return (
    <section className={cn('bg-background px-4 py-10 sm:px-6 sm:py-14', className)}>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-semibold tracking-tight">Plan and bills</h1>

        <div className="mt-6 rounded-3xl border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-7">
            <div><p className="text-xl font-semibold tracking-tight">{plan.name}</p><p className="mt-1 text-muted-foreground"><Money amount={plan.price} /> a month, next on {plan.renews}</p></div>
            <div className="flex gap-2"><Button variant="ghost">Cancel plan</Button><Button onClick={onUpgrade}><PlanUpgrade /> Move up</Button></div>
          </div>
          <ul className="grid border-t sm:grid-cols-3 sm:divide-x">
            {usage.map(({ label, used, limit, unit = '', icon: Icon }) => {
              const full = used / limit > 0.95;
              return (
                <li key={label} className="border-b p-6 last:border-0 sm:border-b-0">
                  <p className="flex items-center gap-2 text-sm font-medium"><Icon size={18} /> {label}</p>
                  <p className="mt-3 text-sm tabular-nums"><span className="text-xl font-semibold tracking-tight">{used.toLocaleString('en-IN')}</span> <span className="text-muted-foreground">of {limit.toLocaleString('en-IN')}{unit}</span></p>
                  <Progress size="sm" className="mt-3" aria-label={`${label} used`} value={(used / limit) * 100} variant={full ? 'warning' : 'mono'} />
                </li>
              );
            })}
          </ul>
          {tight && <p className="flex items-center gap-3 rounded-b-3xl border-t bg-warning/10 px-6 py-4 text-sm"><tight.icon size={19} className="shrink-0" /><span><span className="font-medium">{tight.label} is almost used up.</span> {(tight.limit - tight.used).toLocaleString('en-IN')} left until {plan.renews}.</span></p>}
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-semibold">Pay with</h2>
            <RadioGroup aria-label="Pay with" value={method} onValueChange={setMethod} className="mt-4 grid gap-2">
              {methods.map(({ id, label, note, icon: Icon }) => (
                <label key={id} htmlFor={`bill-${id}`} className={cn('flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 transition-[box-shadow,background-color]', method === id ? 'bg-muted shadow-[inset_0_0_0_1px_var(--foreground)]' : 'hover:bg-muted/60')}>
                  <Icon size={22} /><span className="min-w-0 flex-1 text-sm"><span className="block font-medium">{label}</span><span className="text-muted-foreground">{note}</span></span><RadioGroupItem id={`bill-${id}`} value={id} variant="mono" />
                </label>
              ))}
            </RadioGroup>
            <Button variant="outline" size="sm" className="mt-3">Add another</Button>
          </div>
          <div>
            <h2 className="font-semibold">Bills</h2>
            <ul className="mt-2 divide-y">
              {bills.map((bill) => (
                <li key={bill.id} className="flex items-center gap-4 py-3 text-[15px]">
                  <span className="min-w-0 flex-1">{bill.date}</span>
                  <Badge variant={bill.paid ? 'soft' : 'warning'}>{bill.paid ? 'Paid' : 'To pay'}</Badge>
                  <span className="w-16 text-right font-medium"><Money amount={bill.amount} /></span>
                  <Button variant="ghost" size="icon-sm" aria-label={`Download the bill of ${bill.date}`} onClick={() => onDownload?.(bill.id)}><Download /></Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
