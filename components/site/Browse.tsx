'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { ChevronDown, Search } from 'dropx-icons/react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/registry/dropx/ui/dropdown-menu';
import { cn } from '@/registry/dropx/lib/utils';
import { slugOf } from '@/lib/catalog';

/** The big title and the search line at the top of Blocks and Components. */
export function BrowseHead({ title, placeholder, query, onQuery }: { title: string; placeholder: string; query: string; onQuery: (query: string) => void }) {
  return (
    <div className="wrap flex flex-col justify-between gap-x-12 gap-y-6 pt-10 md:flex-row md:items-end sm:pt-14">
      <h1 className="-ml-[0.05em] text-[clamp(52px,8.6vw,132px)] leading-[0.92] font-semibold tracking-[-0.07em]">{title}</h1>
      <label className="flex items-center gap-3 border-b-2 border-foreground pb-1 transition-colors focus-within:border-brand md:mb-3 md:w-[min(420px,34vw)] md:shrink-0">
        <Search size={20} />
        <input type="search" aria-label={`Search ${title.toLowerCase()}`} placeholder={placeholder} value={query} onChange={(event) => onQuery(event.target.value)} className="h-12 min-w-0 flex-1 bg-transparent text-xl tracking-[-0.02em] outline-none placeholder:text-muted-foreground" />
      </label>
    </div>
  );
}

type ShelvesProps = { label: string; total: number; shelves: { name: string; count: number }[]; pick: string; onPick: (name: string) => void };

/** The row of shelves. Once it has scrolled away, a small button in the header takes over, so there is only ever one bar. */
export function Shelves({ label, total, shelves, pick, onPick }: ShelvesProps) {
  const id = React.useId();
  const row = React.useRef<HTMLDivElement>(null);
  const [slot, setSlot] = React.useState<Element | null>(null);
  const [near, setNear] = React.useState('');
  const all = [{ name: '', count: total }, ...shelves];

  React.useEffect(() => {
    const update = () => {
      const gone = !!row.current && row.current.getBoundingClientRect().bottom < 72;
      setSlot(gone ? document.getElementById('header-slot') : null);
      if (!gone) return;
      // The last shelf whose title has passed the upper part of the window.
      const passed = [...document.querySelectorAll<HTMLElement>('[data-shelf]')].filter((shelf) => shelf.getBoundingClientRect().top < innerHeight * 0.4);
      setNear(passed[passed.length - 1]?.dataset.shelf ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  return (
    <>
      <div ref={row} className="wrap mt-8">
        <div role="group" aria-label={label} className="-mx-1 flex gap-1 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
          {all.map(({ name, count }) => (
            <button key={name} type="button" aria-pressed={pick === name} onClick={() => onPick(name)} className={cn('relative isolate h-11 shrink-0 rounded-lg px-4 text-[15px] font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', pick === name ? 'text-primary-foreground' : 'bg-muted hover:bg-secondary')}>
              {pick === name && <motion.span layoutId={id} className="absolute inset-0 -z-10 rounded-lg bg-primary" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
              {name || 'All'} <span className="ml-0.5 text-[13px] tabular-nums opacity-65">{count}</span>
            </button>
          ))}
        </div>
      </div>
      {slot && createPortal(
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`${label}: ${pick || near || 'All'}`} data-shelf-button className="flex h-10 min-w-0 animate-dx-float-in items-center gap-1.5 rounded-lg bg-primary px-3 text-sm sm:gap-2 sm:px-3.5 sm:text-[15px] font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:animate-none">
            <span className="truncate">{pick || near || 'All'}</span> <ChevronDown size={15} className="shrink-0" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" sideOffset={14} className="w-60">
            {all.map(({ name, count }) => (
              <DropdownMenuItem key={name} onSelect={() => onPick(name)} className={cn('justify-between text-[15px]', (pick || near) === name && 'font-semibold')}>{name || 'All'} <span className="ml-auto text-muted-foreground tabular-nums">{count}</span></DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>,
        slot,
      )}
    </>
  );
}

/** What is typed and which shelf is open. The shelf lives in the address, like /blocks/#shop. */
export function useBrowse(categories: string[]) {
  const [query, setQuery] = React.useState('');
  const [pick, setPick] = React.useState('');
  const top = React.useRef<HTMLDivElement>(null);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  React.useEffect(() => {
    const read = () => setPick(categories.find((category) => slugOf(category) === location.hash.slice(1)) ?? '');
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function choose(category: string) {
    setPick(category);
    history.replaceState(null, '', category ? `#${slugOf(category)}` : location.pathname);
    const place = top.current!.getBoundingClientRect().top + scrollY - 60;
    if (scrollY > place) scrollTo({ top: place, behavior: 'instant' });
  }
  // A search looks on every shelf.
  const search = (next: string) => {
    setQuery(next);
    if (next && pick) choose('');
  };
  return { query, words, pick, top, choose, search };
}

export function ShelfTitle({ children, count, note }: { children: React.ReactNode; count: number; note?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
      <h2 className="text-[clamp(32px,3.7vw,54px)] leading-none font-semibold tracking-[-0.05em]">{children}<sup className="ml-2 align-[1.1em] text-[0.36em] font-medium tracking-normal text-muted-foreground tabular-nums">{count}</sup></h2>
      {note && <p className="max-w-[44ch] text-muted-foreground lg:text-right">{note}</p>}
    </div>
  );
}

export function NothingFound({ what, onReset }: { what: string; onReset: () => void }) {
  return <p className="py-24 text-xl text-muted-foreground">No {what} matches that. Try a shorter word, or <button type="button" onClick={onReset} className="rounded font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">show all of them</button>.</p>;
}
