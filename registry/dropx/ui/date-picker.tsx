'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Close } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/registry/dropx/ui/popover';
import { cn } from '@/registry/dropx/lib/utils';

type DateRange = { from: Date; to?: Date };

type SharedProps = {
  /** The first day that can be picked. */
  min?: Date;
  /** The last day that can be picked. */
  max?: Date;
  /** Return true to close a day, for example every Sunday. */
  isClosed?: (day: Date) => boolean;
  /** A short note under the number, like a price. */
  note?: (day: Date) => React.ReactNode;
  /** 0 is Sunday, 1 is Monday. Default 0. */
  weekStartsOn?: number;
  /** Months side by side. They stack on phones. Default 1. */
  months?: 1 | 2;
  /** Used for the names of days and months. Default "en-US". */
  locale?: string;
};

const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const monthOf = (date: Date, step = 0) => new Date(date.getFullYear(), date.getMonth() + step, 1);
/** The same day in another month. The 31st becomes the last day of a shorter month. */
const addMonths = (date: Date, step: number) => {
  const last = new Date(date.getFullYear(), date.getMonth() + step + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + step, Math.min(date.getDate(), last));
};
const same = (a?: Date, b?: Date) => !!a && !!b && a.toDateString() === b.toDateString();
const keyOf = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
const never = () => () => {};

/** How many nights lie between two days. */
const nightsBetween = (from: Date, to: Date) => Math.round((Date.UTC(to.getFullYear(), to.getMonth(), to.getDate()) - Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())) / 864e5);

type GridProps = SharedProps & { from?: Date; to?: Date; range?: boolean; onPick: (day: Date) => void; className?: string };

function Grid({ from, to, range, onPick, min, max, isClosed, note, weekStartsOn = 0, months = 1, locale = 'en-US', className }: GridProps) {
  const reduce = useReducedMotion();
  const today = dayStart(new Date());
  const root = React.useRef<HTMLDivElement>(null);
  const moved = React.useRef(false);
  const [cursor, setCursor] = React.useState(() => dayStart(from ?? (min && min > today ? min : today)));
  const [view, setView] = React.useState(() => ({ month: monthOf(cursor), side: 1 }));
  const [over, setOver] = React.useState<Date>();

  const closed = (day: Date) => (!!min && day < dayStart(min)) || (!!max && day > dayStart(max)) || !!isClosed?.(day);
  const show = (step: number) => {
    setView({ month: monthOf(view.month, step), side: Math.sign(step) });
    setCursor(monthOf(view.month, step));
  };
  // While the second day of a range is open, the pointer or the keyboard shows where it would end.
  const end = to ?? (range && from && over && over > from ? over : undefined);

  React.useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    root.current?.querySelector<HTMLElement>(`[data-day="${keyOf(cursor)}"]`)?.focus();
  }, [cursor]);

  function onKeyDown(event: React.KeyboardEvent) {
    const place = (cursor.getDay() - weekStartsOn + 7) % 7;
    const next = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -place),
      End: () => addDays(cursor, 6 - place),
      PageUp: () => addMonths(cursor, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(cursor, event.shiftKey ? 12 : 1),
    }[event.key as 'Home']?.();
    if (!next) return;
    event.preventDefault();
    moved.current = true;
    setCursor(next);
    setOver(next);
    const last = monthOf(view.month, months - 1);
    if (monthOf(next) < view.month) setView({ month: monthOf(next), side: -1 });
    if (monthOf(next) > last) setView({ month: monthOf(next, 1 - months), side: 1 });
  }

  const names = Array.from({ length: 7 }, (_, i) => new Date(2023, 0, 1 + weekStartsOn + i));
  return (
    <div ref={root} data-slot="calendar" className={cn('relative w-fit select-none', className)} onPointerLeave={() => setOver(undefined)}>
      <div className="absolute inset-x-0 top-0 z-10 flex justify-between">
        <Button type="button" variant="ghost" size="icon-sm" aria-label="Month before" disabled={!!min && view.month <= monthOf(min)} onClick={() => show(-1)}><ChevronLeft /></Button>
        <Button type="button" variant="ghost" size="icon-sm" aria-label="Next month" disabled={!!max && monthOf(view.month, months) > max} onClick={() => show(1)}><ChevronRight /></Button>
      </div>
      <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
        {Array.from({ length: months }, (_, i) => monthOf(view.month, i)).map((month, at) => {
          const title = month.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
          const lead = (month.getDay() - weekStartsOn + 7) % 7;
          const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
          const weeks = Array.from({ length: Math.ceil((lead + count) / 7) }, (_, week) => Array.from({ length: 7 }, (_, i) => week * 7 + i - lead + 1));
          return (
            <div key={at} className="overflow-hidden">
              <p aria-live="polite" className="flex h-8 items-center justify-center text-sm font-semibold">{title}</p>
              <AnimatePresence mode="popLayout" initial={false} custom={view.side}>
                <motion.table
                  key={keyOf(month)}
                  role="grid"
                  aria-label={title}
                  onKeyDown={onKeyDown}
                  custom={view.side}
                  variants={{ start: (side: number) => ({ x: side * 40, opacity: 0 }), rest: { x: 0, opacity: 1 }, gone: (side: number) => ({ x: side * -40, opacity: 0 }) }}
                  initial="start"
                  animate="rest"
                  exit="gone"
                  transition={{ duration: reduce ? 0 : 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  className="mt-2 border-separate border-spacing-x-0 border-spacing-y-0.5"
                >
                  <thead>
                    <tr>{names.map((name) => <th key={name.getDay()} scope="col" abbr={name.toLocaleDateString(locale, { weekday: 'long' })} className="h-8 w-10 text-xs font-normal text-muted-foreground">{name.toLocaleDateString(locale, { weekday: 'short' }).slice(0, 2)}</th>)}</tr>
                  </thead>
                  <tbody>
                    {weeks.map((week, row) => (
                      <tr key={row}>
                        {week.map((number, column) => {
                          if (number < 1 || number > count) return <td key={column} />;
                          const day = new Date(month.getFullYear(), month.getMonth(), number);
                          const first = same(day, from);
                          const last = same(day, end);
                          const inside = !!from && !!end && day >= from && day <= end;
                          const picked = first || same(day, to);
                          return (
                            <td
                              key={column}
                              aria-selected={picked || (inside && !!to)}
                              className={cn('p-0', inside && !same(from, end) && 'bg-accent', (first || column === 0 || number === 1) && 'rounded-l-lg', (last || column === 6 || number === count) && 'rounded-r-lg')}
                            >
                              <button
                                type="button"
                                data-day={keyOf(day)}
                                tabIndex={same(day, cursor) ? 0 : -1}
                                aria-disabled={closed(day) || undefined}
                                aria-current={same(day, today) ? 'date' : undefined}
                                aria-label={`${day.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${closed(day) ? ', closed' : ''}`}
                                onPointerEnter={() => setOver(day)}
                                onClick={() => { setCursor(day); if (!closed(day)) onPick(day); }}
                                className={cn(
                                  'relative grid size-10 place-content-center rounded-lg text-sm leading-none tabular-nums outline-none transition-[background-color,color,transform] duration-150 focus-visible:z-10 focus-visible:ring-[3px] focus-visible:ring-ring/50',
                                  note && 'h-12 w-12',
                                  picked ? 'bg-primary font-medium text-primary-foreground shadow-dx-key' : 'hover:bg-secondary active:scale-95',
                                  !picked && inside && 'text-accent-foreground',
                                  closed(day) && !picked && 'cursor-not-allowed text-muted-foreground/45 line-through hover:bg-transparent active:scale-100',
                                )}
                              >
                                {number}
                                {note && !closed(day) && <span className={cn('mt-1 text-[11px]', !picked && 'text-muted-foreground')}>{note(day)}</span>}
                                {same(day, today) && !note && <span aria-hidden className="absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current" />}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </motion.table>
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// "Today" is read in the browser, so a page built yesterday still opens on the right day.
function BrowserGrid(props: GridProps) {
  const ready = React.useSyncExternalStore(never, () => true, () => false);
  return ready ? <Grid {...props} /> : <div data-slot="calendar" className={cn('min-h-[290px] min-w-[280px]', props.className)} />;
}

function useValue<T>(value: T | null | undefined, start: T | undefined, onChange?: (value: T | undefined) => void) {
  const [inner, setInner] = React.useState(start);
  const set = (next: T | undefined) => { setInner(next); onChange?.(next); };
  // null is an empty field you control. undefined leaves it to the component.
  return [value === undefined ? inner : (value ?? undefined), set] as const;
}

type CalendarProps = SharedProps & { value?: Date | null; defaultValue?: Date; onValueChange?: (day: Date | undefined) => void; className?: string };

/** A month to pick one day from. Arrow keys move, Enter picks. */
function Calendar({ value, defaultValue, onValueChange, ...props }: CalendarProps) {
  const [day, setDay] = useValue(value, defaultValue, onValueChange);
  return <BrowserGrid from={day} onPick={setDay} {...props} />;
}

type RangeCalendarProps = SharedProps & {
  value?: DateRange | null;
  defaultValue?: DateRange;
  /** Runs after each press. The range has no "to" until the second one. */
  onValueChange?: (range: DateRange | undefined) => void;
  className?: string;
};

const pickRange = (range: DateRange | undefined, day: Date, isClosed?: (day: Date) => boolean): DateRange => {
  if (!range || range.to || day <= range.from) return { from: day };
  // A closed day inside the range starts a new one.
  for (let at = addDays(range.from, 1); at < day; at = addDays(at, 1)) if (isClosed?.(at)) return { from: day };
  return { from: range.from, to: day };
};

/** A month to pick a first and a last day from. */
function RangeCalendar({ value, defaultValue, onValueChange, ...props }: RangeCalendarProps) {
  const [range, setRange] = useValue(value, defaultValue, onValueChange);
  return <BrowserGrid range from={range?.from} to={range?.to} onPick={(day) => setRange(pickRange(range, day, props.isClosed))} {...props} />;
}

type FieldProps = {
  id?: string;
  placeholder?: string;
  disabled?: boolean;
  /** Shows a cross that empties the field. */
  clearable?: boolean;
  /** How the date is written in the field. */
  format?: Intl.DateTimeFormatOptions;
  align?: 'start' | 'center' | 'end';
  'aria-label'?: string;
  'aria-labelledby'?: string;
};

const written: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' };

function Field({ text, open, onOpenChange, onClear, className, placeholder, disabled, clearable, align = 'start', children, ...props }: Omit<FieldProps, 'format'> & { text?: string; open: boolean; onOpenChange: (open: boolean) => void; onClear: () => void; className?: string; children: React.ReactNode }) {
  const cross = clearable && !!text && !disabled;
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <div data-slot="date-picker" className={cn('relative w-full', className)}>
        <PopoverTrigger
          disabled={disabled}
          {...props}
          aria-label={props['aria-label'] && `${props['aria-label']}: ${text ?? placeholder}`}
          className={cn('flex h-10 w-full items-center gap-2 rounded-lg bg-card px-3 text-left text-sm shadow-dx-inset outline-none transition-[box-shadow,background-color] hover:bg-muted/60 focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30', cross && 'pr-10')}
        >
          <CalendarIcon size={17} className="shrink-0 text-muted-foreground" />
          <span className={cn('truncate tabular-nums', !text && 'text-muted-foreground')}>{text ?? placeholder}</span>
        </PopoverTrigger>
        {cross && <button type="button" aria-label="Clear the date" onClick={onClear} className="absolute inset-y-1 right-1 grid w-8 place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><Close size={15} /></button>}
      </div>
      <PopoverContent size="auto" align={align} className="max-h-(--radix-popover-content-available-height) overflow-y-auto p-3">{children}</PopoverContent>
    </Popover>
  );
}

/** A field that opens a calendar and holds one day. */
function DatePicker({ value, defaultValue, onValueChange, className, format = written, placeholder = 'Pick a day', id, disabled, clearable, align, 'aria-label': label, 'aria-labelledby': labelledby, ...calendar }: CalendarProps & FieldProps) {
  const [day, setDay] = useValue(value, defaultValue, onValueChange);
  const [open, setOpen] = React.useState(false);
  return (
    <Field {...{ id, disabled, clearable, align, placeholder, className, open }} aria-label={label} aria-labelledby={labelledby} onOpenChange={setOpen} onClear={() => setDay(undefined)} text={day?.toLocaleDateString(calendar.locale ?? 'en-US', format)}>
      <Grid from={day} onPick={(next) => { setDay(next); setOpen(false); }} {...calendar} />
    </Field>
  );
}

/** A field that holds a first and a last day, for a stay or a report. */
function DateRangePicker({ value, defaultValue, onValueChange, className, format = written, placeholder = 'Pick the days', id, disabled, clearable, align, 'aria-label': label, 'aria-labelledby': labelledby, months = 2, ...calendar }: RangeCalendarProps & FieldProps) {
  const [range, setRange] = useValue(value, defaultValue, onValueChange);
  const [open, setOpen] = React.useState(false);
  const write = (day: Date) => day.toLocaleDateString(calendar.locale ?? 'en-US', format);
  return (
    <Field {...{ id, disabled, clearable, align, placeholder, className, open }} aria-label={label} aria-labelledby={labelledby} onOpenChange={setOpen} onClear={() => setRange(undefined)} text={range && `${write(range.from)} to ${range.to ? write(range.to) : '...'}`}>
      <Grid
        range
        from={range?.from}
        to={range?.to}
        months={months}
        onPick={(day) => {
          const next = pickRange(range, day, calendar.isClosed);
          setRange(next);
          if (next.to) setOpen(false);
        }}
        {...calendar}
      />
    </Field>
  );
}

export { Calendar, RangeCalendar, DatePicker, DateRangePicker, nightsBetween };
export type { DateRange };
