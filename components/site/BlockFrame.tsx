'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Fullscreen, Refresh } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

const sizes = [
  { id: 'desktop', label: 'Desktop', width: '100%' },
  { id: 'tablet', label: 'Tablet', width: '768px' },
  { id: 'phone', label: 'Phone', width: '390px' },
] as const;

/** Shows a block in an iframe, so its layout reacts to the frame width like a real page. */
export function BlockFrame({ name, title, minHeight = 520 }: { name: string; title: string; minHeight?: number }) {
  const ref = React.useRef<HTMLIFrameElement>(null);
  const [size, setSize] = React.useState<(typeof sizes)[number]['id']>('desktop');
  const [height, setHeight] = React.useState(minHeight);
  const [loaded, setLoaded] = React.useState(false);
  const src = `/preview/${name}/`;

  React.useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let ro: ResizeObserver | null = null;
    const hook = () => {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      setLoaded(true);
      const measure = () => setHeight(Math.max(minHeight, Math.min(doc.body.scrollHeight, 1400)));
      measure();
      ro?.disconnect();
      ro = new ResizeObserver(measure);
      ro.observe(doc.body);
    };
    frame.addEventListener('load', hook);
    if (frame.contentDocument?.readyState === 'complete') hook();
    return () => {
      frame.removeEventListener('load', hook);
      ro?.disconnect();
    };
  }, [minHeight]);

  const width = sizes.find((s) => s.id === size)!.width;
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-[0_1px_2px_rgb(16_24_40/0.05)]">
      <div className="flex items-center gap-2 border-b px-3 py-2">
        <span className="hidden gap-1.5 pl-1 sm:flex" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <div className="mx-auto flex rounded-lg bg-muted p-0.5" role="group" aria-label="Preview width">
          {sizes.map((s) => (
            <button
              key={s.id}
              onClick={() => setSize(s.id)}
              aria-pressed={size === s.id}
              className="relative rounded-md px-2.5 py-1 text-xs font-medium"
            >
              {size === s.id && <motion.span layoutId={`dx-frame-${name}`} className="absolute inset-0 rounded-md bg-card shadow-dx-1" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className={cn('relative', size === s.id ? 'text-foreground' : 'text-muted-foreground')}>{s.label}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => ref.current?.contentWindow?.location.reload()} className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground" aria-label={`Play ${title} again`}>
          <Refresh size={16} />
        </button>
        <a href={src} target="_blank" rel="noreferrer" className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground" aria-label={`Open ${title} full screen`}>
          <Fullscreen size={16} />
        </a>
      </div>
      <div className="bg-subtle relative flex justify-center">
        <motion.div animate={{ width }} transition={{ type: 'spring', stiffness: 260, damping: 32 }} className={cn('max-w-full', size !== 'desktop' && 'border-x bg-background')}>
          {!loaded && <div className="absolute inset-0 animate-pulse bg-muted/40" />}
          <iframe ref={ref} src={src} title={`${title} preview`} loading="lazy" className="block w-full" style={{ height }} />
        </motion.div>
      </div>
    </div>
  );
}
