'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, Mail, PaymentSuccess, TakaSign } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { Input } from '@/registry/dropx/ui/input';
import { cn } from '@/registry/dropx/lib/utils';

type HeroSignupProps = {
  className?: string;
  title?: string;
  text?: string;
  points?: string[];
  /** Runs with the email. Throw to show the error state. */
  onSignup?: (email: string) => unknown;
};

const wait = () => new Promise((done) => setTimeout(done, 1100));

const receipt = [
  ['From', 'Nusrat Jahan'],
  ['For', 'Wedding cake, 3 kg'],
  ['Paid with', 'bKash'],
  ['Into your bank', 'Tomorrow, 10 AM'],
];

/** A hero with one job: collect an email. The receipt beside it shows what people get. */
export function HeroSignup({
  className,
  title = 'Send a link. Get paid.',
  text = 'Type the amount, share the link on WhatsApp, and the money lands in your bank the next morning. No website needed.',
  points = ['Free until your first payment', '1.5% for each payment', 'No monthly fee'],
  onSignup = wait,
}: HeroSignupProps) {
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState('');

  async function submit() {
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter an email like you@shop.com');
      throw new Error('email');
    }
    await onSignup(email);
  }

  return (
    <section className={cn('bg-background px-6 py-16 sm:py-24', className)}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">{title}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{text}</p>
          <form className="mt-8 max-w-lg" noValidate onSubmit={(event) => event.preventDefault()}>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                size="lg"
                type="email"
                autoComplete="email"
                aria-label="Email"
                aria-invalid={!!error}
                aria-describedby="hero-signup-note"
                placeholder="you@shop.com"
                startAdornment={<Mail />}
                value={email}
                onChange={(event) => { setEmail(event.target.value); setError(''); }}
              />
              <ActionButton size="lg" type="submit" action={submit} pendingText="Sending" successText="Check your inbox" errorText="Check the email">Get my link</ActionButton>
            </div>
            <p id="hero-signup-note" aria-live="polite" className={cn('mt-2.5 text-sm', error ? 'text-destructive' : 'text-muted-foreground')}>{error || 'We send one email with your link. That is all.'}</p>
          </form>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {points.map((point) => <li key={point} className="flex items-center gap-2"><Check size={16} strokeWidth={2} /> {point}</li>)}
          </ul>
        </div>

        <div className="grid place-items-center rounded-[2rem] bg-muted px-6 py-14 sm:py-20">
          <motion.div className="w-full max-w-xs rounded-3xl border bg-card p-6 shadow-[0_24px_48px_-28px_rgb(13_14_17/0.3)]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.9, 0.3, 1] }}>
            <span className="grid size-12 place-items-center rounded-2xl bg-success/12 text-success"><PaymentSuccess size={26} /></span>
            <p className="mt-5 text-sm text-muted-foreground">Payment received</p>
            <p className="mt-1 flex items-center text-4xl font-semibold tracking-tight tabular-nums"><TakaSign size={34} strokeWidth={2} title="Taka" className="-mr-0.5 -ml-1.5" />4,500</p>
            <dl className="mt-6 grid gap-3 border-t border-dashed pt-5 text-sm">
              {receipt.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4"><dt className="text-muted-foreground">{label}</dt><dd className="text-right font-medium">{value}</dd></div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
