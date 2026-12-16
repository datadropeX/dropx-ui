'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';

/** Headline: highlight paints the words you name. Change key to play it again. */
export function TextRevealHeadline() {
  const [round, setRound] = React.useState(0);
  return (
    <div className="grid justify-items-center gap-7 text-center">
      <TextReveal key={round} as="h2" variant="blur" highlight="not a month" className="max-w-md text-4xl font-semibold tracking-tight text-balance">
        Open your shop in a weekend, not a month.
      </TextReveal>
      <Button variant="outline" size="sm" onClick={() => setRound(round + 1)}>Play again</Button>
    </div>
  );
}

/** Variants: Press one to see it. mask slides words up from behind an edge. */
export function TextRevealVariants() {
  const [variant, setVariant] = React.useState<'rise' | 'blur' | 'mask' | 'flip' | 'fade'>('mask');
  return (
    <div className="grid justify-items-center gap-8">
      <TextReveal key={variant} variant={variant} trigger="load" className="text-center text-3xl font-semibold tracking-tight">
        Packed today, home tomorrow.
      </TextReveal>
      <div className="flex flex-wrap justify-center gap-2">
        {(['rise', 'blur', 'mask', 'flip', 'fade'] as const).map((name) => (
          <Button key={name} size="sm" variant={name === variant ? 'default' : 'soft'} onClick={() => setVariant(name)}>{name}</Button>
        ))}
      </div>
    </div>
  );
}

/** By letter: Works for scripts with separate letters. Bangla keeps its words whole, so joined letters never break. */
export function TextRevealLetters() {
  return (
    <div className="grid gap-4 text-center text-3xl font-semibold">
      <TextReveal by="letter" repeat>Fresh from the farm</TextReveal>
      <TextReveal by="letter" repeat lang="bn">খামার থেকে সোজা আপনার ঘরে</TextReveal>
    </div>
  );
}

/** With the scroll: trigger="scroll" lights each word as the page moves. Good for one strong paragraph. */
export function TextRevealScroll() {
  return (
    <TextReveal trigger="scroll" highlight="one calm place" className="max-w-lg text-2xl leading-snug font-semibold">
      Orders from Facebook, calls from riders and cash from three banks used to live in five notebooks. Now they sit in one calm place, and you get your evenings back.
    </TextReveal>
  );
}
