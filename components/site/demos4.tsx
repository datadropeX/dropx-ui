'use client';

import * as React from 'react';
import { Example } from '@/components/examples';
import { ArrowRight } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { MotionButton } from '@/registry/dropx/ui/motion-button';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';

function MotionButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <MotionButton effect="fill" variant="outline" size="lg" shape="pill">Fill <ArrowRight /></MotionButton>
      <MotionButton effect="magnet" variant="brand" size="lg" shape="pill">Magnet</MotionButton>
      <MotionButton effect="roll" size="lg" shape="pill">Roll over</MotionButton>
      <MotionButton effect="spark" variant="soft" size="lg" shape="pill">Spark</MotionButton>
      <MotionButton effect="ripple" variant="tint" size="lg" shape="pill">Ripple</MotionButton>
    </div>
  );
}

function ActionButtonDemo() {
  const wait = () => new Promise((resolve) => setTimeout(resolve, 1300));
  const fail = () => new Promise((_, reject) => setTimeout(() => reject(new Error('Card declined')), 1300));
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ActionButton size="lg" variant="brand" action={wait} pendingText="Saving" successText="Saved">Save product</ActionButton>
      <ActionButton size="lg" variant="outline" action={fail} pendingText="Charging" errorText="Card declined">Pay now</ActionButton>
    </div>
  );
}

function RollingNumberDemo() {
  const [total, setTotal] = React.useState(128490);
  React.useEffect(() => {
    const steps = [3220, 890, -1450, 12600, 640];
    let turn = 0;
    const timer = setInterval(() => setTotal((now) => Math.max(100000, now + steps[turn++ % steps.length]) % 900000), 2200);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="text-center">
      <RollingNumber value={total} prefix="৳ " tint className="text-4xl font-semibold tracking-tight sm:text-5xl" />
      <p className="mt-2 text-sm text-muted-foreground">Sales today</p>
    </div>
  );
}

const from = (slug: string, name: string) => function FromExample() {
  return <Example slug={slug} name={name} />;
};

export const demos4: Record<string, React.ComponentType> = {
  'motion-button': MotionButtonDemo,
  'action-button': ActionButtonDemo,
  'hold-button': from('hold-button', 'HoldButtonDelete'),
  'slide-button': from('slide-button', 'SlideButtonPay'),
  'motion-field': from('motion-field', 'MotionFieldForm'),
  'password-field': from('password-field', 'PasswordFieldNew'),
  'code-input': from('code-input', 'CodeInputCheck'),
  'rolling-number': RollingNumberDemo,
};
