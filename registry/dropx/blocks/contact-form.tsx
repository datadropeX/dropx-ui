'use client';

import * as React from 'react';
import { Chat, Clock, MailOpen, Phone, StoreLocator, type DropXIcon } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';
import { RadioChip, RadioGroup } from '@/registry/dropx/ui/radio-group';
import { Textarea } from '@/registry/dropx/ui/textarea';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type Message = { name: string; phone: string; topic: string; message: string };

type ContactFormProps = {
  className?: string;
  title?: string;
  text?: string;
  topics?: string[];
  details?: { label: string; value: string; icon: DropXIcon }[];
  /** Send the message here. Throw to show the error state. */
  onSend?: (message: Message) => unknown;
};

const defaultDetails = [
  { label: 'Call or WhatsApp', value: '020 7946 0123', icon: Phone },
  { label: 'Visit', value: '12 Mill Road, Shoreditch, London', icon: StoreLocator },
  { label: 'Open', value: 'Monday to Saturday, 10 AM to 7 PM', icon: Clock },
];

const wait = () => new Promise((done) => setTimeout(done, 1200));

/** A contact form with checks on each field, beside the phone, address and opening hours. */
export function ContactForm({ className, title = 'Tell us what you need', text = 'A person reads every message and calls you back the same day.', topics = ['New project', 'Price', 'Support', 'Something else'], details = defaultDetails, onSend = wait }: ContactFormProps) {
  const [errors, setErrors] = React.useState<Partial<Record<keyof Message, string>>>({});
  const [sent, setSent] = React.useState('');
  const form = React.useRef<HTMLFormElement>(null);

  async function send() {
    const data = Object.fromEntries(new FormData(form.current!)) as Message;
    const found: typeof errors = {};
    if (!data.name.trim()) found.name = 'Enter your name';
    if (data.phone.replace(/\D/g, '').length < 11) found.phone = 'Enter 11 digits, like 020 7946 0142';
    if (data.message.trim().length < 10) found.message = 'Write one sentence, so we call the right person';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
      throw new Error('fields');
    }
    await onSend(data);
    setTimeout(() => setSent(data.name.trim()), 900);
  }

  const field = (name: keyof Message) => ({ id: `contact-${name}`, name, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `contact-${name}-error` : undefined });
  const error = (name: keyof Message) => errors[name] && <p id={`contact-${name}-error`} className="text-sm text-destructive">{errors[name]}</p>;

  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <TextReveal as="h2" variant="mask" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</TextReveal>
          <Enter as="p" delay={0.15} className="mt-3 max-w-sm text-lg text-muted-foreground">{text}</Enter>
          <dl className="mt-10 grid gap-6">
            {details.map(({ label, value, icon: Icon }, i) => (
              <Enter key={label} from="left" index={i} stagger={0.12} delay={0.2} className="grid grid-cols-[2.75rem_1fr] items-center gap-x-4">
                <span className="row-span-2 grid size-11 place-items-center rounded-xl border bg-card"><Icon size={21} /></span>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </Enter>
            ))}
          </dl>
        </div>

        <Enter from="depth" className="rounded-3xl border bg-card p-6 sm:p-8">
          {sent ? (
            <div role="status" className="grid h-full min-h-96 place-content-center justify-items-center text-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-success/12 text-success"><MailOpen size={28} /></span>
              <p className="mt-5 text-xl font-semibold tracking-tight">We have your message, {sent}</p>
              <p className="mt-1.5 text-muted-foreground">We call you back today before 7 PM.</p>
              <Button variant="outline" className="mt-6" onClick={() => setSent('')}>Send another</Button>
            </div>
          ) : (
            <form ref={form} noValidate onSubmit={(event) => event.preventDefault()} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid content-start gap-2"><Label htmlFor="contact-name">Name</Label><Input {...field('name')} autoComplete="name" />{error('name')}</div>
                <div className="grid content-start gap-2"><Label htmlFor="contact-phone">Phone</Label><Input {...field('phone')} type="tel" autoComplete="tel" placeholder="020 7946 0142" />{error('phone')}</div>
              </div>
              <div className="grid gap-2">
                <p id="contact-topic" className="text-sm font-medium">What is it about?</p>
                <RadioGroup name="topic" defaultValue={topics[0]} aria-labelledby="contact-topic" className="flex flex-wrap gap-2">{topics.map((topic) => <RadioChip key={topic} value={topic}>{topic}</RadioChip>)}</RadioGroup>
              </div>
              <div className="grid gap-2"><Label htmlFor="contact-message">Message</Label><Textarea {...field('message')} size="lg" />{error('message')}</div>
              <ActionButton size="lg" type="submit" action={send} pendingText="Sending" successText="Sent" errorText="Check the form" className="w-full"><Chat /> Send message</ActionButton>
            </form>
          )}
        </Enter>
      </div>
    </section>
  );
}
