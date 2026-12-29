'use client';

import * as React from 'react';
import { Bank, Check, FilePdf, Link, MobilePayment, Store } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type Party = { name: string; lines: string[] };

type InvoiceProps = {
  className?: string;
  number?: string;
  issued?: string;
  due?: string;
  paid?: boolean;
  from?: Party;
  to?: Party;
  items?: { name: string; note?: string; quantity: number; price: number }[];
  /** VAT as a share, like 0.05 for 5%. */
  vat?: number;
  /** Already paid, for example a deposit. */
  deposit?: number;
  onPay?: () => void;
};

const defaultItems = [
  { name: 'Shop interior design', note: 'Two rounds of changes', quantity: 1, price: 1800 },
  { name: 'Display shelf', note: 'Solid oak, 180 cm', quantity: 4, price: 500 },
  { name: 'Fitting and transport', quantity: 1, price: 320 },
];

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">{amount < 0 && '−'}${Math.abs(amount).toLocaleString('en-US')}</span>;
}

/** An invoice that adds itself up, prints on one page, and can be paid from the screen. */
export function Invoice({
  className,
  number = 'INV-0218',
  issued = '2 December 2026',
  due = '16 December 2026',
  paid = false,
  from = { name: 'Oak Studio', lines: ['11 Mare Street, Hackney, London', 'VAT GB 000 0000 00', 'hello@oak.example'] },
  to = { name: 'Tara Home', lines: ['12 Mill Road, Shoreditch, London', 'Nora Jensen'] },
  items = defaultItems,
  vat = 0.05,
  deposit = 1600,
  onPay,
}: InvoiceProps) {
  const [copied, setCopied] = React.useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const tax = Math.round(subtotal * vat);
  const left = paid ? 0 : subtotal + tax - deposit;

  async function copy() {
    await navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section className={cn('bg-muted px-4 py-10 sm:px-6 sm:py-14 print:bg-white print:p-0', className)}>
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between gap-3 print:hidden">
          <p className="font-medium">{number}</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={copy}>{copied ? <Check /> : <Link />} <span role="status">{copied ? 'Copied' : 'Copy link'}</span></Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}><FilePdf /> Print or PDF</Button>
          </div>
        </div>

        <Enter as="article" from="open" duration={1.1} className="rounded-3xl border bg-card p-6 sm:p-12 print:rounded-none print:border-0 print:p-0">
          <header className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground"><Store size={23} /></span><span className="text-lg font-semibold tracking-tight">{from.name}</span></div>
            <div className="text-right"><h1 className="text-2xl font-semibold tracking-tight">Invoice</h1><Badge className="mt-1.5" variant={paid ? 'success' : 'warning'}>{paid ? 'Paid' : 'To pay'}</Badge></div>
          </header>

          <div className="mt-10 grid gap-6 text-sm sm:grid-cols-[1fr_1fr_auto] sm:gap-10">
            {([['From', from], ['To', to]] as const).map(([label, party]) => (
              <div key={label}><p className="text-muted-foreground">{label}</p><p className="mt-1.5 font-medium">{party.name}</p>{party.lines.map((line) => <p key={line} className="mt-0.5 text-muted-foreground">{line}</p>)}</div>
            ))}
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-1"><div><dt className="text-muted-foreground">Sent</dt><dd className="mt-1 font-medium">{issued}</dd></div><div><dt className="text-muted-foreground">Pay before</dt><dd className="mt-1 font-medium">{due}</dd></div></dl>
          </div>

          <table className="mt-10 w-full text-[15px]">
            <thead><tr className="border-b text-left text-sm text-muted-foreground"><th className="pb-3 font-normal">Work</th><th className="hidden pb-3 text-right font-normal sm:table-cell">Quantity</th><th className="hidden pb-3 text-right font-normal sm:table-cell">Price</th><th className="pb-3 text-right font-normal">Amount</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.name} className="border-b align-top">
                  <td className="py-4 pr-4"><span className="font-medium">{item.name}</span>{item.note && <span className="block text-sm text-muted-foreground">{item.note}</span>}<span className="block text-sm text-muted-foreground sm:hidden">{item.quantity} × <Money amount={item.price} /></span></td>
                  <td className="hidden py-4 text-right tabular-nums sm:table-cell">{item.quantity}</td>
                  <td className="hidden py-4 text-right sm:table-cell"><Money amount={item.price} /></td>
                  <td className="py-4 text-right font-medium"><Money amount={item.quantity * item.price} /></td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="mt-5 ml-auto grid max-w-72 gap-2.5 text-[15px]">
            <div className="flex justify-between"><dt className="text-muted-foreground">Total of the work</dt><dd><Money amount={subtotal} /></dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">VAT, {vat * 100}%</dt><dd><Money amount={tax} /></dd></div>
            {deposit > 0 && <div className="flex justify-between"><dt className="text-muted-foreground">Already paid</dt><dd><Money amount={-deposit} /></dd></div>}
            <div className="mt-2 flex items-baseline justify-between border-t-2 border-foreground pt-4"><dt className="font-medium">Left to pay</dt><dd className="text-2xl font-semibold tracking-tight"><Money amount={left} /></dd></div>
          </dl>

          <footer className="mt-10 flex flex-col gap-5 rounded-2xl bg-muted p-5 sm:flex-row sm:items-center sm:justify-between print:border print:bg-white">
            <div className="grid gap-2 text-sm"><p className="flex items-center gap-2.5"><Bank size={18} /> Example Bank, 0000 1234 5678</p><p className="flex items-center gap-2.5"><MobilePayment size={18} /> Card, by secure link</p></div>
            {!paid && <Button size="lg" className="print:hidden" onClick={onPay}>Pay <Money amount={left} /></Button>}
          </footer>
        </Enter>
      </div>
    </section>
  );
}
