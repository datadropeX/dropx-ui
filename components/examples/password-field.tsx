'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { PasswordField } from '@/registry/dropx/ui/password-field';

/** New password: The bars fill and the rules tick themselves off as you type. Press the eye to see it blink. */
export function PasswordFieldNew() {
  return <PasswordField label="New password" className="max-w-sm" />;
}

/** Your own rules: Each rule is a label and a test. Four rules fit the meter best. */
export function PasswordFieldRules() {
  const rules = [
    { label: '6 characters', test: (value: string) => value.length >= 6 },
    { label: 'No spaces', test: (value: string) => value.length > 0 && !value.includes(' ') },
  ];
  return <PasswordField label="Staff PIN word" rules={rules} levels={['Too short', 'Almost', 'Almost', 'Good']} className="max-w-sm" />;
}

/** For signing in: Turn the meter and the list off, and use error when the password is wrong. */
export function PasswordFieldSignIn() {
  const [attempt, setAttempt] = React.useState(0);
  return (
    <form className="grid w-full max-w-sm gap-4" onSubmit={(event) => { event.preventDefault(); setAttempt(attempt + 1); }}>
      <PasswordField meter={false} checklist={false} rules={[]} autoComplete="current-password" attempt={attempt} error={attempt ? 'That is not the password for this shop' : undefined} />
      <Button size="lg">Sign in</Button>
    </form>
  );
}
