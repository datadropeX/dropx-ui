'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bank, CashOnDelivery, Check, CloudUpload, FileSheet, Link, MobilePayment } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Switch } from '@/registry/dropx/ui/switch';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type Step = { title: string; text: string; time: string; screen: React.ReactNode };

type HowItWorksProps = { className?: string; title?: string; text?: string; steps?: Step[]; onStart?: () => void };

const defaultSteps: Step[] = [
  {
    title: 'Add your products',
    text: 'Type them in, or drop a spreadsheet. We match the columns for you.',
    time: '10 minutes',
    screen: (
      <div className="grid gap-3">
        <div className="grid place-items-center gap-2 rounded-xl border border-dashed py-6 text-muted-foreground"><CloudUpload size={24} /> Drop a spreadsheet here</div>
        <p className="flex items-center gap-3 rounded-xl border px-3.5 py-3"><FileSheet size={20} /><span className="flex-1 font-medium">products.xlsx</span><span className="flex items-center gap-1.5 whitespace-nowrap text-success"><Check size={15} strokeWidth={2} /> 148 added</span></p>
      </div>
    ),
  },
  {
    title: 'Choose how people pay',
    text: 'Switch on what your customers already use. Connect the bank once.',
    time: '5 minutes',
    screen: (
      <ul className="divide-y">
        {([[MobilePayment, 'Cards and wallets', true], [CashOnDelivery, 'Cash on delivery', true], [Bank, 'Bank transfer', false]] as const).map(([Icon, label, on]) => (
          <li key={label}><label className="flex items-center gap-3 py-3.5 font-medium"><Icon size={20} /><span className="flex-1">{label}</span><Switch size="sm" variant="mono" defaultChecked={on} /></label></li>
        ))}
      </ul>
    ),
  },
  {
    title: 'Share your shop',
    text: 'Post the link on Facebook, or print the QR code for the counter.',
    time: 'Same evening',
    screen: (
      <div className="grid gap-3">
        <p className="flex items-center gap-2.5 rounded-xl bg-muted px-3.5 py-3 font-medium"><Link size={17} /> shopfront.shop/tara-home</p>
        <p className="flex items-center justify-between rounded-xl border px-3.5 py-3"><span>Your first order</span><span className="font-semibold">$74</span></p>
      </div>
    ),
  },
];

/** Steps down the page, each with the screen people will see. The heading stays in view. */
export function HowItWorks({ className, title = 'Open tonight, sell tomorrow', text = 'Three steps. If you get stuck, a person picks up the phone until 11 PM.', steps = defaultSteps, onStart }: HowItWorksProps) {
  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.75fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <TextReveal as="h2" variant="mask" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</TextReveal>
          <Enter as="p" delay={0.15} className="mt-3 max-w-sm text-lg text-muted-foreground">{text}</Enter>
          <Button className="mt-6" size="lg" onClick={onStart}>Open your shop <ArrowRight /></Button>
        </div>
        <ol>
          {steps.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-5 pb-12 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden className="absolute top-11 bottom-2 left-[17px] w-0.5 bg-border"><motion.span className="block h-full origin-top bg-foreground" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.9, delay: 0.35, ease: [0.4, 0, 0.2, 1] }} /></span>}
              <Enter as="span" from="pop" delay={0.1} className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground tabular-nums">{i + 1}</Enter>
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-[1fr_1.15fr]">
                <Enter from="left" className="pt-1">
                  <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{step.text}</p>
                  <p className="mt-3 text-sm font-medium">{step.time}</p>
                </Enter>
                <Enter from="depth" delay={0.12} className="rounded-2xl border bg-card p-4 text-sm">{step.screen}</Enter>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
