'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { Checkbox, CheckboxCard } from '@/registry/dropx/ui/checkbox';
import { Label } from '@/registry/dropx/ui/label';

/** Variants: outline keeps the box clear and only draws the tick. */
export function CheckboxVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-x-7 gap-y-4">
      {(['brand', 'mono', 'success', 'outline'] as const).map((variant) => (
        <Label key={variant}>
          <Checkbox variant={variant} defaultChecked /> {variant}
        </Label>
      ))}
    </div>
  );
}

/** Sizes and circles: Circles read well in a to-do list. */
export function CheckboxSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Checkbox size="sm" aria-label="Small" defaultChecked />
      <Checkbox aria-label="Medium" defaultChecked />
      <Checkbox size="lg" aria-label="Large" defaultChecked />
      <Checkbox size="sm" shape="circle" variant="success" aria-label="Small circle" defaultChecked />
      <Checkbox shape="circle" variant="success" aria-label="Medium circle" defaultChecked />
      <Checkbox size="lg" shape="circle" variant="success" aria-label="Large circle" defaultChecked />
    </div>
  );
}

/** Cards: CheckboxCard makes the whole card the target. Good for add-ons. */
export function CheckboxCards() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <CheckboxCard defaultChecked>
        <span className="font-semibold">Gift wrap</span>
        <span className="text-muted-foreground">Paper, ribbon and a card</span>
        <span className="mt-2 font-semibold">৳ 80</span>
      </CheckboxCard>
      <CheckboxCard>
        <span className="font-semibold">Insurance</span>
        <span className="text-muted-foreground">Money back if it breaks</span>
        <span className="mt-2 font-semibold">৳ 45</span>
      </CheckboxCard>
    </div>
  );
}

/** With a label: Wrap both in Label so the text is clickable as well. */
export function CheckboxWithLabel() {
  return (
    <Label>
      <Checkbox defaultChecked /> Send me order updates by SMS
    </Label>
  );
}

/** Required to continue: checked can be true, false or "indeterminate", so compare with true. */
export function CheckboxTerms() {
  const [agreed, setAgreed] = React.useState(false);

  return (
    <div className="grid justify-items-center gap-4">
      <Label>
        <Checkbox checked={agreed} onCheckedChange={(checked) => setAgreed(checked === true)} />
        I agree to the return policy
      </Label>
      <Button disabled={!agreed}>Continue</Button>
    </div>
  );
}

/** Error: Set aria-invalid when the box has to be ticked. */
export function CheckboxError() {
  return (
    <div className="grid gap-2">
      <Label>
        <Checkbox aria-invalid aria-describedby="age-error" /> I am 18 or older
      </Label>
      <p id="age-error" className="text-sm text-destructive">
        Tick this to create an account.
      </p>
    </div>
  );
}

/** Disabled: Use it for choices that are already decided. */
export function CheckboxDisabled() {
  return (
    <div className="grid gap-3">
      <Label>
        <Checkbox disabled defaultChecked /> Email receipt
      </Label>
      <Label>
        <Checkbox disabled /> Paper receipt
      </Label>
    </div>
  );
}
