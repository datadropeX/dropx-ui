'use client';

import * as React from 'react';
import { Mail, Phone } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { MotionField } from '@/registry/dropx/ui/motion-field';

/** Try a wrong one: Send an empty or broken address to feel the error. attempt plays it again each time. */
export function MotionFieldForm() {
  const [email, setEmail] = React.useState('');
  const [attempt, setAttempt] = React.useState(0);
  const good = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const error = attempt > 0 && !good ? (email ? 'This address is missing a part, like name@shop.com' : 'We need an address to send the receipt') : undefined;
  return (
    <form noValidate className="grid w-full max-w-sm gap-4" onSubmit={(event) => { event.preventDefault(); setAttempt(attempt + 1); }}>
      <MotionField label="Email" type="email" startAdornment={<Mail />} value={email} onChange={(event) => setEmail(event.target.value)} hint="The receipt goes here" error={error} attempt={attempt} valid={good} />
      <Button size="lg">Send the receipt</Button>
    </form>
  );
}

/** Error motions: Press a name to see it. shake says no, nod asks again, bump is the quietest. */
export function MotionFieldErrors() {
  const [move, setMove] = React.useState<'shake' | 'nod' | 'bump'>('shake');
  const [attempt, setAttempt] = React.useState(0);
  return (
    <div className="grid w-full max-w-sm gap-5">
      <MotionField label="Coupon" defaultValue="EID-2019" error="This coupon ended in 2019" errorMotion={move} attempt={attempt} />
      <div className="flex justify-center gap-2">
        {(['shake', 'nod', 'bump'] as const).map((name) => (
          <Button key={name} size="sm" variant={name === move ? 'default' : 'soft'} onClick={() => { setMove(name); setAttempt(attempt + 1); }}>{name}</Button>
        ))}
      </div>
    </div>
  );
}

/** Variants: Click at the left or right end. The line of light starts there. */
export function MotionFieldVariants() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <MotionField label="Shop name" variant="box" />
      <MotionField label="Phone" variant="soft" startAdornment={<Phone />} placeholder="020 7946 0100" inputMode="tel" />
      <MotionField label="Street and house" variant="line" hint="As the rider would say it" />
    </div>
  );
}
