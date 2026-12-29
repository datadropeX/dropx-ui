'use client';

import * as React from 'react';
import { ArrowRight, Check, CustomerSupport } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { Tabs, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { cn } from '@/registry/dropx/lib/utils';

type Plan = { id: string; name: string; text: string; monthly: number; yearly: number; action: string; features: string[]; picked?: boolean };

type PricingToggleProps = { className?: string; title?: string; text?: string; plans?: Plan[]; onChoose?: (plan: string, cycle: 'monthly' | 'yearly') => void };

const defaultPlans: Plan[] = [
  { id: 'starter', name: 'Starter', text: 'For your first 50 orders a month', monthly: 0, yearly: 0, action: 'Start free', features: ['1 shop and 1 person', '50 orders a month', 'Cards and cash on delivery', 'Help by email'] },
  { id: 'growth', name: 'Growth', text: 'For shops that ship every day', monthly: 29, yearly: 24, action: 'Try 14 days free', picked: true, features: ['3 shops and 5 people', 'Orders without a limit', 'Every way to pay', 'Courier booking and labels', 'SMS to customers'] },
  { id: 'scale', name: 'Scale', text: 'For brands with branches', monthly: 79, yearly: 66, action: 'Try 14 days free', features: ['Shops and people without a limit', 'Profit by product and branch', 'Roles and an activity log', 'API access', 'Help by phone until 11 PM'] },
];

/** Three plans in one panel, with prices that roll between monthly and yearly. */
export function PricingToggle({ className, title = 'Pay for the size you are today', text = 'Change the plan or leave at any time. Your orders and customers stay yours.', plans = defaultPlans, onChoose }: PricingToggleProps) {
  const [cycle, setCycle] = React.useState<'monthly' | 'yearly'>('yearly');
  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-xl">
            <TextReveal as="h2" variant="mask" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</TextReveal>
            <Enter as="p" delay={0.15} className="mt-3 text-lg text-muted-foreground">{text}</Enter>
          </div>
          <Tabs value={cycle} onValueChange={(value) => setCycle(value as 'monthly' | 'yearly')}>
            <TabsList aria-label="Pay">
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="yearly">Yearly, 2 months free</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Enter from="depth" className="mt-10 overflow-hidden rounded-3xl border bg-card">
          <div className="grid divide-y lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {plans.map((plan, i) => (
              <article key={plan.id} className={cn('relative isolate flex flex-col p-6 sm:p-8', plan.picked && '[--muted-foreground:color-mix(in_oklab,var(--foreground)_78%,transparent)]')}>
                {plan.picked && <MeshGradient palette="iris" className="opacity-70" />}
                <h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">{plan.name} {plan.picked && <Badge variant="default">Most shops</Badge>}</h3>
                <p className="mt-1 text-muted-foreground">{plan.text}</p>
                <p className="mt-7 flex items-center text-5xl font-semibold tracking-[-0.035em]"><RollingNumber value={plan[cycle]} from={0} prefix="$" /></p>
                <p className="mt-1.5 text-sm text-muted-foreground">{plan.monthly === 0 ? 'Free for as long as you like' : cycle === 'yearly' ? 'a month, paid once a year' : 'a month'}</p>
                <Button size="lg" variant={plan.picked ? 'default' : 'outline'} className="mt-7 w-full" onClick={() => onChoose?.(plan.id, cycle)}>{plan.action}</Button>
                <ul className="mt-7 grid gap-3">
                  {plan.features.map((feature, j) => <Enter as="li" key={feature} from="left" index={j} delay={0.25 + i * 0.12} duration={0.55} className="flex gap-2.5"><Check size={18} strokeWidth={2} className="mt-0.5 shrink-0" /> {feature}</Enter>)}
                </ul>
              </article>
            ))}
          </div>
          <a href="#talk" className="group flex flex-wrap items-center gap-x-4 gap-y-2 border-t px-6 py-5 outline-none transition-colors hover:bg-muted focus-visible:bg-muted sm:px-8">
            <CustomerSupport size={22} />
            <span className="flex-1"><span className="font-medium">More than 10,000 orders a month?</span> <span className="text-muted-foreground">We set the price with you.</span></span>
            <span className="flex items-center gap-1.5 text-sm font-medium">Talk to us <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></span>
          </a>
        </Enter>
      </div>
    </section>
  );
}
