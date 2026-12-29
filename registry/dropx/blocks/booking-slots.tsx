'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, Clock, Sms, StoreLocator, Wallet, type DropXIcon } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Button } from '@/registry/dropx/ui/button';
import { RadioChip, RadioGroup } from '@/registry/dropx/ui/radio-group';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type BookingSlotsProps = {
  className?: string;
  service?: string;
  text?: string;
  person?: { name: string; role: string };
  price?: number;
  minutes?: number;
  place?: string;
  /** The free times on a day, like "10:30". An empty list closes the day. */
  getSlots?: (day: Date) => string[];
  /** The first day that can be booked. Default today. */
  from?: Date;
  /** Save the booking here. Throw to show the error state. */
  onBook?: (start: Date) => unknown;
};

const times = ['10:00', '10:30', '11:00', '12:00', '15:00', '15:30', '16:30', '17:00', '18:30'];
// Closed on Sunday. Other days lose a few times, so the example looks used.
const exampleSlots = (day: Date) => (day.getDay() === 0 ? [] : times.filter((_, i) => (i + day.getDate()) % 4 !== 0));
const wait = () => new Promise((done) => setTimeout(done, 1200));
const never = () => () => {};
const midnight = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime();
const say = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString('en-GB', options);
const startOf = (date: Date, time: string) => {
  const [hour, minute] = time.split(':').map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);
};
const clock = (time: string) => {
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
};

function Fact({ icon: Icon, children }: { icon: DropXIcon; children: React.ReactNode }) {
  return <li className="flex items-start gap-3"><Icon size={19} className="mt-0.5 shrink-0" /> <span>{children}</span></li>;
}

// Times that have already passed today are not free any more.
const freeOn = (date: Date, getSlots: (day: Date) => string[]) => getSlots(date).filter((slot) => startOf(date, slot).getTime() > Date.now());

function Picker({ getSlots, from, onBook }: Required<Pick<BookingSlotsProps, 'getSlots' | 'onBook'>> & Pick<BookingSlotsProps, 'from'>) {
  const free = (date: Date) => freeOn(date, getSlots);
  const [today] = React.useState(() => midnight(from ?? new Date()));
  // Opens on the first day with a free time.
  const [day, setDay] = React.useState(() => {
    const open = new Date(today);
    for (let i = 0; i < 60 && !free(open).length; i++) open.setDate(open.getDate() + 1);
    return open;
  });
  const [month, setMonth] = React.useState(() => new Date(day.getFullYear(), day.getMonth(), 1));
  const [time, setTime] = React.useState('');

  const move = (step: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1));
  const days = Array.from({ length: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1));
  const slots = free(day);

  async function book() {
    await onBook(startOf(day, time));
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1.35fr_1fr]">
      <div>
        <div className="flex items-center justify-between">
          <p aria-live="polite" className="font-semibold">{say(month, { month: 'long', year: 'numeric' })}</p>
          <div className="flex gap-1"><Button variant="ghost" size="icon-sm" aria-label="Month before" disabled={month <= today} onClick={() => move(-1)}><ChevronLeft /></Button><Button variant="ghost" size="icon-sm" aria-label="Next month" onClick={() => move(1)}><ChevronRight /></Button></div>
        </div>
        <div aria-hidden className="mt-4 grid grid-cols-7 text-center text-xs text-muted-foreground">{['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((name) => <span key={name}>{name}</span>)}</div>
        <div className="mt-2 grid grid-cols-7 gap-1">
          {days.map((date, i) => {
            const on = sameDay(date, day);
            const closed = date < today || !free(date).length;
            return (
              <button
                key={date.getDate()}
                type="button"
                disabled={closed}
                aria-pressed={on}
                aria-label={`${say(date, { weekday: 'long', day: 'numeric', month: 'long' })}${closed ? ', closed' : ''}`}
                style={i === 0 ? { gridColumnStart: date.getDay() + 1 } : undefined}
                onClick={() => { setDay(date); setTime(''); }}
                className={cn('relative grid aspect-square place-items-center rounded-xl text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:text-muted-foreground/45', on ? 'bg-primary font-medium text-primary-foreground' : 'enabled:bg-muted enabled:font-medium enabled:hover:bg-secondary')}
              >
                {date.getDate()}
                {sameDay(date, today) && <span className="absolute bottom-1.5 size-1 rounded-full bg-current" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col">
        <p id="booking-day" className="flex items-center gap-2 font-semibold"><Calendar size={18} /> {say(day, { weekday: 'long', day: 'numeric', month: 'short' })}</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={day.getTime()} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
            <RadioGroup aria-labelledby="booking-day" value={time} onValueChange={setTime} className="mt-4 grid grid-cols-2 gap-2">{slots.map((slot, i) => <Enter key={slot} index={i} stagger={0.045} duration={0.45} className="grid"><RadioChip value={slot} className="tabular-nums">{clock(slot)}</RadioChip></Enter>)}</RadioGroup>
          </motion.div>
        </AnimatePresence>
        <div className="mt-auto pt-6">
          <ActionButton size="lg" className="w-full" disabled={!time} action={book} pendingText="Booking" successText="Booked" errorText="Just taken, pick another">{time ? `Book ${clock(time)}` : 'Pick a time'}</ActionButton>
          <p className="mt-3 text-center text-sm text-muted-foreground">Free to change until the day before.</p>
        </div>
      </div>
    </div>
  );
}

/** Pick a day, pick a time, done. For clinics, salons, studios and home visits. */
export function BookingSlots({
  className,
  service = 'First visit',
  text = 'A full check, cleaning, and a plan with prices. Bring old X-rays if you have them.',
  person = { name: 'Dr. Freya Ingram', role: 'Dentist, 11 years' },
  price = 32,
  minutes = 45,
  place = '12 Mill Road, Shoreditch, London',
  getSlots = exampleSlots,
  from,
  onBook = wait,
}: BookingSlotsProps) {
  // The date is read in the browser, so a page built yesterday still opens on today.
  const ready = React.useSyncExternalStore(never, () => true, () => false);

  return (
    <section className={cn('bg-background px-4 py-12 sm:px-6 sm:py-16', className)}>
      <Enter from="depth" className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border bg-card lg:grid-cols-[290px_1fr]">
        <div className="bg-muted p-6 sm:p-7">
          <div className="flex items-center gap-3"><Avatar size="lg" ring="none"><AvatarFallback name={person.name.replace(/^Dr\. /, '')} /></Avatar><div className="text-sm"><p className="font-medium">{person.name}</p><p className="text-muted-foreground">{person.role}</p></div></div>
          <TextReveal as="h2" variant="mask" className="mt-6 text-2xl font-semibold tracking-tight">{service}</TextReveal>
          <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
          <ul className="mt-6 grid gap-3.5 text-[15px]">
            <Fact icon={Clock}>{minutes} minutes</Fact>
            <Fact icon={Wallet}>${price.toLocaleString('en-US')}, paid at the desk</Fact>
            <Fact icon={StoreLocator}>{place}</Fact>
            <Fact icon={Sms}>We remind you by SMS the day before</Fact>
          </ul>
        </div>

        <div className="min-h-[470px] p-5 sm:p-7">{ready && <Picker getSlots={getSlots} from={from} onBook={onBook} />}</div>
      </Enter>
    </section>
  );
}
