'use client';

import * as React from 'react';
import { Bank, CashOnDelivery, Check, CreditCard, Mail, MobilePayment, Phone, Store, type DropXIcon } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type FooterNewsletterProps = {
  className?: string;
  brand?: string;
  /** Shown after the © sign. Left out when you don't set it. */
  year?: number;
  columns?: { title: string; links: { label: string; href: string }[] }[];
  payments?: { label: string; icon: DropXIcon }[];
  onSubscribe?: (email: string) => void;
};

const links = (...labels: string[]) => labels.map((label) => ({ label, href: '#' }));

const defaultColumns = [
  { title: 'Product', links: links('Orders', 'Payments', 'Delivery', 'Stock', 'Pricing') },
  { title: 'Help', links: links('Getting started', 'Courier prices', 'Returns', 'System status') },
  { title: 'Company', links: links('About', 'Jobs', 'Press', 'Contact') },
];

const defaultPayments = [
  { label: 'Cards and wallets', icon: MobilePayment },
  { label: 'Cards', icon: CreditCard },
  { label: 'Bank', icon: Bank },
  { label: 'Cash on delivery', icon: CashOnDelivery },
];

/** A footer with link columns, a newsletter box, a phone number and the ways to pay. */
export function FooterNewsletter({ className, brand = 'Shopfront', year, columns = defaultColumns, payments = defaultPayments, onSubscribe }: FooterNewsletterProps) {
  const [done, setDone] = React.useState(false);
  return (
    <footer className={cn('border-t bg-background px-6 pt-14 pb-8', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <a href="#" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight"><span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><Store size={20} /></span> {brand}</a>
            <p className="mt-6 font-medium">One selling tip each Sunday</p>
            {done ? (
              <p role="status" className="mt-3 flex h-10 items-center gap-2 text-sm font-medium text-success"><Check size={17} strokeWidth={2} /> You are in. See you on Sunday.</p>
            ) : (
              <form className="mt-3 flex gap-2" onSubmit={(event) => { event.preventDefault(); onSubscribe?.(String(new FormData(event.currentTarget).get('email'))); setDone(true); }}>
                <Input name="email" type="email" required aria-label="Email" placeholder="you@shop.com" startAdornment={<Mail />} />
                <Button type="submit">Join</Button>
              </form>
            )}
            <a href="tel:+442079460123" className="mt-6 inline-flex items-center gap-2.5 text-sm font-medium underline-offset-4 hover:underline"><Phone size={17} /> 020 7946 0123, until 11 PM</a>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {columns.map((column, i) => (
              <Enter as="nav" key={column.title} index={i} stagger={0.12} aria-label={column.title}>
                <p className="font-medium">{column.title}</p>
                <ul className="mt-4 grid gap-3 text-[15px] text-muted-foreground">{column.links.map((link) => <li key={link.label}><a href={link.href} className="inline-block transition-[color,translate] duration-300 hover:translate-x-1 hover:text-foreground">{link.label}</a></li>)}</ul>
              </Enter>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-x-10 gap-y-5 border-t pt-6 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">{payments.map(({ label, icon: Icon }) => <li key={label} className="flex items-center gap-2"><Icon size={18} /> {label}</li>)}</ul>
          <p className="flex flex-wrap gap-x-6 gap-y-2"><a href="#" className="hover:text-foreground">Privacy</a><a href="#" className="hover:text-foreground">Terms</a><span>© {year} {brand}</span></p>
        </div>
      </div>
    </footer>
  );
}
