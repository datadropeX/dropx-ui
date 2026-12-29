'use client';

import * as React from 'react';
import { cn } from '@/registry/dropx/lib/utils';

export type BlockEdit = { props: Record<string, string>; color?: { name: string; value: string } };

/** How tall the block itself is, without the empty rest of the frame. */
function contentHeight(doc: Document) {
  let bottom = 0;
  for (const child of doc.body.children) {
    if (/^(SCRIPT|STYLE|NEXTJS-PORTAL|TEMPLATE)$/.test(child.tagName) || doc.defaultView?.getComputedStyle(child).position === 'fixed') continue;
    bottom = Math.max(bottom, child.getBoundingClientRect().bottom + (doc.defaultView?.scrollY ?? 0));
  }
  return Math.ceil(bottom);
}

/** Runs one block in a frame, scaled to fit. phone shows it at 390px. edit passes props into it. */
export function BlockStage({ name, title, height, phone = false, edit, className }: { name: string; title: string; height: number; phone?: boolean; edit?: BlockEdit; className?: string }) {
  const box = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef<HTMLIFrameElement>(null);
  const [width, setWidth] = React.useState(0);
  const [tall, setTall] = React.useState({ name, height });
  const [loaded, setLoaded] = React.useState('');

  React.useEffect(() => {
    const element = box.current;
    if (!element) return;
    const watch = new ResizeObserver(() => setWidth(element.clientWidth));
    watch.observe(element);
    return () => watch.disconnect();
  }, []);

  React.useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let watch: ResizeObserver | undefined;
    const start = () => {
      const doc = element.contentDocument;
      if (!doc?.body || doc.location.href === 'about:blank') return;
      const measure = () => { const next = contentHeight(doc); if (next > 200) setTall({ name, height: Math.min(next, 2600) }); };
      measure();
      setLoaded(name);
      watch?.disconnect();
      watch = new ResizeObserver(measure);
      for (const child of doc.body.children) watch.observe(child);
    };
    element.addEventListener('load', start);
    if (element.contentDocument?.readyState === 'complete') start();
    return () => { element.removeEventListener('load', start); watch?.disconnect(); };
  }, [name]);

  const message = JSON.stringify(edit ?? null);
  React.useEffect(() => {
    if (loaded === name) frame.current?.contentWindow?.postMessage({ dropx: JSON.parse(message) }, location.origin);
  }, [message, loaded, name]);

  const real = tall.name === name ? tall.height : height;
  const small = width < 700;
  const phoneView = phone && !small;
  const wide = small ? width : phoneView ? 390 : Math.max(1240, Math.round(width * 1.06));
  const pad = phoneView ? 28 : 0;
  const scale = small ? 1 : phoneView ? Math.min(1, 820 / real) : width / wide;

  return (
    <div
      ref={box}
      className={cn('relative overflow-hidden rounded-2xl bg-accent transition-[height] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none', className)}
      style={width ? { height: real * scale + pad * 2 } : { aspectRatio: `1280 / ${height}` }}
    >
      <iframe
        key={name}
        ref={frame}
        src={`/preview/${name}/`}
        title={`${title}, live`}
        scrolling={real < 2600 ? 'no' : 'auto'}
        className={cn('absolute left-1/2 origin-top-left bg-background transition-opacity duration-500', phoneView && 'rounded-[28px]', loaded === name ? 'opacity-100' : 'opacity-0')}
        style={{ top: pad, width: wide || '100%', height: real, transform: `scale(${scale}) translateX(-50%)` }}
      />
    </div>
  );
}
