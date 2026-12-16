'use client';

import * as React from 'react';
import { ArrowUp, Attachment, Microphone } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Label } from '@/registry/dropx/ui/label';
import { Textarea } from '@/registry/dropx/ui/textarea';

/** Variants: The same looks as Input, so both sit well in one form. */
export function TextareaVariants() {
  return (
    <div className="grid w-full max-w-2xl gap-5 sm:grid-cols-2">
      {(['inset', 'outline', 'soft', 'raised'] as const).map((variant) => (
        <div key={variant} className="grid gap-2">
          <Label htmlFor={`note-${variant}`}>{variant}</Label>
          <Textarea id={`note-${variant}`} variant={variant} placeholder="Leave it with the guard" />
        </div>
      ))}
    </div>
  );
}

/** Chat box: actions puts a bar of buttons inside the field. The field grows as people write. */
export function TextareaChat() {
  return (
    <div className="w-full max-w-lg">
      <Textarea
        size="lg"
        variant="beam"
        aria-label="Message"
        placeholder="Describe the page you want"
        actions={
          <>
            <Button size="icon" variant="ghost" aria-label="Attach a file"><Attachment /></Button>
            <Button size="icon" variant="ghost" aria-label="Speak"><Microphone /></Button>
            <Button size="icon" variant="brand" className="ml-auto" aria-label="Send"><ArrowUp /></Button>
          </>
        }
      />
    </div>
  );
}

/** With a character count: showCount needs maxLength to count against. */
export function TextareaCount() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="bio">About your shop</Label>
      <Textarea id="bio" maxLength={160} showCount defaultValue="Raw honey and mustard oil from Satkhira." />
    </div>
  );
}

/** In a form: It takes the same props as a normal textarea, so a form reads it by name. */
export function TextareaForm() {
  const [sent, setSent] = React.useState(false);

  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <Label htmlFor="review">Your review</Label>
      <Textarea id="review" name="review" placeholder="How was the honey?" required />
      <Button type="submit" className="justify-self-start">
        {sent ? 'Thanks for the review' : 'Post review'}
      </Button>
    </form>
  );
}

/** Error: Set aria-invalid and keep what the person wrote. */
export function TextareaError() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="reason">Reason for return</Label>
      <Textarea id="reason" defaultValue="Broken" aria-invalid aria-describedby="reason-error" />
      <p id="reason-error" className="text-sm text-destructive">
        Add a few more words so we can help.
      </p>
    </div>
  );
}
