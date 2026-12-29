'use client';

import { CodeInput } from '@/registry/dropx/ui/code-input';

/** Try both: 123456 is right. Any other code shakes, clears and waits for another go. */
export function CodeInputCheck() {
  const check = (code: string) => new Promise<boolean>((resolve) => setTimeout(() => resolve(code === '123456'), 1100));
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] justify-items-center gap-4 text-center">
      <CodeInput aria-label="Code from the text message" group={3} size="lg" onComplete={check} />
      <p className="text-sm text-muted-foreground">We sent 6 digits to •••• ••• 482</p>
    </div>
  );
}

/** Variants: box is pressed in, key stands up, line is the lightest. */
export function CodeInputVariants() {
  return (
    <div className="grid justify-items-center gap-6">
      {(['box', 'key', 'line'] as const).map((variant) => (
        <CodeInput key={variant} variant={variant} length={4} aria-label={`${variant} code`} />
      ))}
    </div>
  );
}

/** States: state shows a result you already have. */
export function CodeInputStates() {
  return (
    <div className="grid justify-items-center gap-6">
      <CodeInput length={4} value="4821" state="checking" aria-label="Checking" />
      <CodeInput length={4} value="4821" state="success" aria-label="Right" />
      <CodeInput length={4} value="4821" state="error" aria-label="Wrong" />
    </div>
  );
}

/** A secret PIN: mask shows dots. type="text" would take letters too. */
export function CodeInputPin() {
  return <CodeInput mask length={4} variant="key" size="lg" aria-label="Card PIN" autoComplete="off" />;
}
