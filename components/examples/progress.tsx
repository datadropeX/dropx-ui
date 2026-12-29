'use client';

import * as React from 'react';
import { Check } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Progress, ProgressRing } from '@/registry/dropx/ui/progress';

/** Variants: Colour by what it means. striped moves while work is going on. */
export function ProgressVariants() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Progress aria-label="Brand" value={72} />
      <Progress aria-label="Mono" variant="mono" value={58} />
      <Progress aria-label="Storage, healthy" variant="success" value={34} />
      <Progress aria-label="Storage, filling up" variant="warning" value={81} />
      <Progress aria-label="Uploading photos" size="xl" striped value={64} />
    </div>
  );
}

/** Segments: Cuts one bar into steps, for a checkout or a password check. */
export function ProgressSegments() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Progress aria-label="Checkout, step 3 of 5" segments={5} value={3} max={5} />
      <Progress aria-label="Password strength" segments={4} size="sm" variant="warning" value={2} max={4} />
    </div>
  );
}

/** Ring: ProgressRing holds a number or an icon in the middle. */
export function ProgressRings() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ProgressRing aria-label="Profile" value={72}>72%</ProgressRing>
      <ProgressRing aria-label="Target" value={100} variant="success" size={56} thickness={5}><Check size={20} /></ProgressRing>
      <ProgressRing aria-label="Sales goal" value={64} size={120} thickness={12}>
        <span className="block text-center text-2xl">64</span>
        <span className="block text-center text-xs font-normal text-muted-foreground">orders</span>
      </ProgressRing>
    </div>
  );
}

/** Steps: Use max to count steps instead of percent. */
export function ProgressSteps() {
  const [step, setStep] = React.useState(1);

  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-2">
        <p className="text-sm font-medium">Step {step} of 4</p>
        <Progress aria-label="Shop setup" value={step} max={4} />
      </div>
      <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setStep(step === 4 ? 1 : step + 1)}>
        {step === 4 ? 'Start over' : 'Next step'}
      </Button>
    </div>
  );
}

/** Unknown length: Leave out value and the bar loops until you are done. */
export function ProgressUnknown() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <p className="text-sm font-medium">Checking payment with your bank</p>
      <Progress aria-label="Checking payment" />
    </div>
  );
}

/** Sizes: Small for cards and rows, large when it is the main thing on screen. */
export function ProgressSizes() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Progress aria-label="Small" size="sm" value={30} />
      <Progress aria-label="Medium" value={55} />
      <Progress aria-label="Large" size="lg" value={80} />
    </div>
  );
}
