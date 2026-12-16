'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChartLine } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { GA_ID, readConsent, saveConsent, SETTINGS_EVENT, startAnalytics } from '@/lib/analytics';

// Without an analytics ID there are no cookies to ask about. It still shows while you develop, so you can see it.
const active = !!GA_ID || process.env.NODE_ENV === 'development';

/** Asks once before any counting starts. Both answers are one press, and the site works the same with either. */
export function CookieNotice() {
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    if (!active) return;
    const answer = readConsent();
    if (answer === 'yes') startAnalytics();
    const timer = answer ? 0 : window.setTimeout(() => setOpen(true), 1800);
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
          {!GA_ID && <p className="mt-3 text-xs text-muted-foreground">Only on your computer: no analytics ID is set yet, so nothing is counted.</p>}
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export function CookieSettings({ className }: { className?: string }) {
  if (!active) return null;
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>Cookie settings</button>;
}
