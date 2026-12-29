'use client';

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/registry/dropx/lib/utils';
import type { BlockCard } from '@/lib/site';
import { CopyButton } from './CopyButton';

const ratios = { 1: [2, 1], 2: [16, 10], 3: [4, 3] } as const;
const spans = { 1: 'md:col-span-6', 2: 'md:col-span-3', 3: 'md:col-span-2' };

/** The picture of a block. It has a dark twin when the block follows the theme. */
export function Shot({ block, className, eager }: { block: Pick<BlockCard, 'name' | 'title' | 'shot'>; className?: string; eager?: boolean }) {
  if (!block.shot) return null;
  const shared = { width: 1000, height: Math.round(block.shot.height / 1.28), loading: eager ? 'eager' : 'lazy', decoding: 'async' } as const;
  return (
    <>
      <img {...shared} src={`/shots/${block.name}.webp`} alt={`${block.title} block`} className={cn(className, block.shot.dark && 'dark:hidden')} />
      {block.shot.dark && <img {...shared} src={`/shots/${block.name}-dark.webp`} alt="" className={cn(className, 'hidden dark:block')} />}
    </>
  );
}

/** A block on a shelf: a picture that comes alive under the pointer. size is how many share the row. */
export function BlockTile({ block, size = 3 }: { block: BlockCard; size?: 1 | 2 | 3 }) {
  const box = React.useRef<HTMLAnchorElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const [live, setLive] = React.useState<{ scale: number; pan: number }>();
  const [ready, setReady] = React.useState(false);
  const href = `/blocks/${block.name}/`;
  const photo = block.category === 'Photo and motion';
  const full = block.shot?.height ?? 800;
  const [x, y] = ratios[size];
  // Theme blocks stand on a little ground. Photos fill the whole tile.
  const share = photo ? 1 : size === 1 ? 0.72 : 0.86;
  const part = (full / 1280) * share * (x / y);
  const short = !photo && part < 0.9;

  React.useEffect(() => () => clearTimeout(timer.current), []);
  function enter(event: React.PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    timer.current = setTimeout(() => {
      const element = box.current;
      if (!element) return;
      const scale = (element.clientWidth * share) / 1280;
      const top = photo || short ? 0 : element.clientHeight * 0.09;
      setLive({ scale, pan: Math.max(0, full * scale - element.clientHeight + top * 2) });
    }, 260);
  }
  function leave() {
    clearTimeout(timer.current);
    setLive(undefined);
    setReady(false);
  }

  const place = photo ? 'inset-x-0 top-0' : cn(size === 1 ? 'inset-x-[14%]' : 'inset-x-[7%]', short ? 'top-1/2 -translate-y-1/2 rounded-lg' : 'top-[9%] rounded-t-lg', 'shadow-[0_0_0_1px_var(--border)]');
  return (
    <article className={cn('min-w-0', spans[size])}>
      <Link ref={box} href={href} tabIndex={-1} aria-hidden onPointerEnter={enter} onPointerLeave={leave} className="bg-muted relative isolate block overflow-hidden rounded-2xl" style={{ aspectRatio: photo && size === 3 ? '1000 / 672' : `${x} / ${y}` }}>
        <div className={cn('absolute overflow-hidden', place)}>
          <Shot block={block} className={cn('w-full', photo && 'min-h-full object-cover object-top')} />
          {live && (
            <iframe
              src={`/preview/${block.name}/`}
              title=""
              inert
              scrolling="no"
              onLoad={() => { timer.current = setTimeout(() => setReady(true), 500); }}
              className={cn('pointer-events-none absolute top-0 left-0 w-[1280px] origin-top-left bg-background transition-[opacity,translate] ease-in-out motion-reduce:transition-none', ready ? 'opacity-100' : 'opacity-0')}
              style={{ height: full, scale: live.scale, translate: ready ? `0 ${-live.pan}px` : undefined, transitionDuration: `400ms, ${900 + live.pan * 7}ms`, transitionDelay: '0ms, 900ms' }}
            />
          )}
        </div>
      </Link>
      <div className="flex items-start justify-between gap-4 px-0.5 pt-3.5">
        <Link href={href} className="group min-w-0 flex-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <h3 className="text-[19px] font-semibold tracking-[-0.025em] transition-colors group-hover:text-brand">{block.title}</h3>
          <p className="max-w-[62ch] text-muted-foreground">{block.description}</p>
        </Link>
        <CopyButton value={block.command} ariaLabel={`Copy the install command for ${block.title}`} className="size-10" />
      </div>
    </article>
  );
}
