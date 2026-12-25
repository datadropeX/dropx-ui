'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChartLine } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { countsHere, readConsent, saveConsent, SETTINGS_EVENT, startAnalytics } from '@/lib/analytics';

/** Asks once before any counting starts. Both answers are one press, and the site works the same with either. */
export function CookieNotice() {
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const answer = readConsent();
    if (answer === 'yes') startAnalytics();
    // Where nothing is counted there is nothing to ask. It still shows while you develop, so you can see it.
    const ask = !answer && (countsHere() || process.env.NODE_ENV === 'development');
    const timer = !ask ? 0 : window.setTimeout(() => setOpen(true), 1800);
    const show = () => setOpen(true);
    window.addEventListener(SETTINGS_EVENT, show);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(SETTINGS_EVENT, show);
    };
  }, []);

  function answer(value: 'yes' | 'no') {
    saveConsent(value);
    setOpen(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          aria-labelledby="cookie-title"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 360, damping: 34 }}
          className="fixed inset-x-4 bottom-4 z-40 rounded-2xl border bg-popover p-5 text-popover-foreground shadow-dx-3 sm:right-auto sm:left-6 sm:bottom-6 sm:w-[380px]"
        >
          <h2 id="cookie-title" className="flex items-center gap-2.5 font-semibold"><ChartLine size={19} /> Can we count your visit?</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Google Analytics cookies show us how many people come and which components they copy. No ads. <Link href="/privacy/" className="font-medium text-foreground underline underline-offset-4">What we store</Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => answer('no')}>No thanks</Button>
            <Button variant="outline" onClick={() => answer('yes')}>Yes, count me</Button>
          </div>
          {!countsHere() && <p className="mt-3 text-xs text-muted-foreground">This copy of the site is not counted, whatever you pick.</p>}
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export function CookieSettings({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>Cookie settings</button>;
}
