'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';
import { slugOf } from '@/lib/catalog';
import type { BlockCard } from '@/lib/site';
import { Shot } from './BlockTile';

const link = 'inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-[15px] font-medium outline-none transition-colors hover:bg-foreground/7 focus-visible:ring-2 focus-visible:ring-ring';

/** The glass bar. Blocks opens a menu inside it, so the bar grows instead of dropping a box. */
export function HeaderNav({ brand, iconsUrl, blocks, components, shelves, picks, children }: { brand: React.ReactNode; iconsUrl: string; blocks: number; components: number; shelves: { name: string; count: number }[]; picks: BlockCard[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [at, setAt] = React.useState(pathname);
  // A new page closes the menu.
  if (at !== pathname) { setAt(pathname); setOpen(false); }
  const here = (href: string) => (`${pathname.replace(/\/$/, '')}/`.startsWith(href) ? 'page' : undefined);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') setOpen(false); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      className={cn('group/bar overflow-hidden rounded-[14px] border border-(--dx-glass-border) shadow-[0_0_0_1px_rgb(13_14_17/0.05),0_12px_32px_-22px_rgb(13_14_17/0.45)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 dark:shadow-[0_0_0_1px_rgb(0_0_0/0.4)]', open ? 'bg-card' : 'bg-background/90')}
    >
      <div className="flex h-[58px] items-center gap-1 pr-2 pl-3.5">
        {brand}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          <button type="button" aria-expanded={open} aria-controls={id} aria-current={here('/blocks/')} onClick={() => setOpen(!open)} className={cn(link, 'aria-[current]:text-brand', open && 'bg-foreground/7')}>
            Blocks <span className="text-[11px] text-muted-foreground tabular-nums">{blocks}</span> <ChevronDown size={15} className={cn('transition-transform duration-300', open && 'rotate-180')} />
          </button>
          <Link href="/components/" aria-current={here('/components/')} className={cn(link, 'aria-[current]:text-brand')}>Components <span className="text-[11px] text-muted-foreground tabular-nums">{components}</span></Link>
          <Link href="/docs/" aria-current={here('/docs/')} className={cn(link, 'aria-[current]:text-brand')}>Docs</Link>
          <a href={iconsUrl} className={link}>Icons</a>
        </nav>
        {/* The Blocks and Components pages put their shelf button here. */}
        <div id="header-slot" className="flex min-w-0 lg:ml-2" />
        <div className="ml-auto flex items-center gap-1.5">{children}</div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: reduce ? 0 : 0.42, ease: [0.2, 0.85, 0.2, 1] }} className="hidden overflow-hidden lg:block">
            <div className="grid grid-cols-[230px_repeat(3,1fr)] gap-3.5 px-3.5 pt-2 pb-3.5">
              <ul>
                <li><Link href="/blocks/" onClick={() => setOpen(false)} className={cn(link, 'flex justify-between')}>All blocks <span className="text-muted-foreground tabular-nums">{blocks}</span></Link></li>
                {shelves.map(({ name, count }) => <li key={name}><a href={`/blocks/#${slugOf(name)}`} onClick={() => setOpen(false)} className={cn(link, 'flex justify-between')}>{name} <span className="text-muted-foreground tabular-nums">{count}</span></a></li>)}
              </ul>
              {picks.map((block, i) => (
                <motion.div key={block.name} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.06 + i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}>
                  <Link href={`/blocks/${block.name}/`} onClick={() => setOpen(false)} className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="block aspect-[16/10] overflow-hidden rounded-[10px] bg-muted"><Shot block={block} eager className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" /></span>
                    <span className="mt-2 block px-0.5 font-medium">{block.title}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
