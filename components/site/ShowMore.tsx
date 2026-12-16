'use client';

import * as React from 'react';
import { ChevronDown } from 'dropx-icons/react';

/** Folds long code to a short piece, with a button to open it. */
export function ShowMore({ lines, limit = 14, children }: { lines: number; limit?: number; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  if (lines <= limit + 4) return children;
  return (
    <div className="relative">
      <div className={open ? undefined : 'max-h-72 overflow-hidden'}>{children}</div>
      <div className={open ? 'flex justify-center border-t bg-card p-2' : 'absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-card via-card/90 to-transparent pt-16 pb-3'}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? 'Show less' : `Show all ${lines} lines`}
          <ChevronDown size={14} className={open ? 'rotate-180' : undefined} />
        </button>
      </div>
    </div>
  );
}
