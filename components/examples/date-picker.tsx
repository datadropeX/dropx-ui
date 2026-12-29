'use client';

import * as React from 'react';
import { Calendar, DatePicker, DateRangePicker, nightsBetween, type DateRange } from '@/registry/dropx/ui/date-picker';
import { Label } from '@/registry/dropx/ui/label';

const inDays = (days: number) => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), now.getDate() + days); };

/** A field for one day: It opens a calendar and closes when a day is picked. */
export function DatePickerField() {
  return (
    <div className="grid w-full max-w-64 gap-2">
      <Label id="delivery-day">Delivery day</Label>
      <DatePicker aria-labelledby="delivery-day" clearable />
    </div>
  );
}

/** A range: The first press starts it, the second ends it. The days between fill up as you point. */
export function DatePickerRange() {
  const [stay, setStay] = React.useState<DateRange>();

  return (
    <div className="grid w-full max-w-72 gap-2">
      <Label id="stay-days">Your stay</Label>
      <DateRangePicker aria-labelledby="stay-days" onValueChange={setStay} />
      <p className="text-sm text-muted-foreground">{stay?.to ? `${nightsBetween(stay.from, stay.to)} nights` : 'Pick two days'}</p>
    </div>
  );
}

/** Prices and closed days: note puts a price under each number. isClosed takes days away. */
export function DatePickerPrices() {
  return (
    <Calendar
      min={new Date()}
      isClosed={(day) => day.getDay() === 0}
      note={(day) => (day.getDay() === 6 ? '$64' : '$48')}
    />
  );
}

/** Limits: Days before min and after max can't be picked. */
export function DatePickerLimits() {
  return (
    <div className="grid w-full max-w-64 gap-2">
      <Label id="return-day">Send it back by</Label>
      <DatePicker aria-labelledby="return-day" min={inDays(0)} max={inDays(14)} />
    </div>
  );
}
