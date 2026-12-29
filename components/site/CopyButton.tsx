'use client';

import * as React from 'react';
import { AiSparkle, Check, Copy } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { toast } from '@/registry/dropx/ui/toast';
import { cn } from '@/registry/dropx/lib/utils';
import { itemIn, track } from '@/lib/analytics';

export function CopyButton({ value, className, label, ariaLabel = 'Copy', ai, strong }: { value: string; className?: string; label?: string; ariaLabel?: string; ai?: boolean; /** The main action of a page. */ strong?: boolean }) {
  const [done, setDone] = React.useState(false);
  return (
    <Button
      type="button"
      variant={strong ? 'brand' : 'outline'}
      size={label ? 'sm' : 'icon-sm'}
      className={cn(!strong && 'bg-card/90', className)}
      aria-label={done ? 'Copied' : ariaLabel}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          // Browsers only allow copying on https and localhost.
          toast.error('Not copied', 'Your browser blocked it. Select the text and copy it by hand.');
          return;
        }
        track('copy', { kind: ai ? 'ai' : /shadcn/.test(value) ? 'install' : 'code', item: itemIn(value) || location.pathname });
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
    >
      {done ? <Check className={strong ? '' : 'text-success!'} /> : ai ? <AiSparkle /> : <Copy />}
      {label && (done ? 'Copied' : label)}
    </Button>
  );
}

export function CommandLine({ command, size = 'md' }: { command: string; size?: 'md' | 'lg' }) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-xl border bg-card pr-1.5 font-mono shadow-[0_1px_2px_rgb(16_24_40/0.05)]',
        size === 'lg' ? 'py-2 pl-5 text-sm' : 'py-1.5 pl-4 text-[13px]',
      )}
    >
      <span className="select-none text-muted-foreground">$</span>
      <code className="min-w-0 flex-1 truncate text-left">{command}</code>
      <CopyButton value={command} className="border-0 shadow-none" />
    </div>
  );
}
