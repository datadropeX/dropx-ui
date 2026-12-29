'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowRight, ArrowUp, Close, Code, DocsBook, LandingPage, Layers, Search, type DropXIcon } from 'dropx-icons/react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/registry/dropx/ui/dialog';
import { Kbd } from '@/registry/dropx/ui/kbd';
import { cn } from '@/registry/dropx/lib/utils';
import { track } from '@/lib/analytics';
import type { SearchEntry, SearchGroup } from '@/lib/search';

const icons: Record<SearchGroup, DropXIcon> = { Docs: DocsBook, Components: Layers, Blocks: LandingPage, Examples: Code };

/** Shown before anything is typed. */
const start = ['/docs/installation/', '/docs/ai/', '/components/button/', '/components/action-button/', '/components/dialog/', '/blocks/dashboard-shell/', '/blocks/product-detail/', '/blocks/checkout-summary/'];

// One download for the whole visit, started when someone reaches for the search.
let request: Promise<SearchEntry[]> | undefined;
const load = () => (request ??= fetch('/search.json').then((response) => {
  if (!response.ok) throw new Error('search.json');
  return response.json() as Promise<SearchEntry[]>;
}).catch((error) => { request = undefined; throw error; }));

/** Lower is better. Nothing when a word is missing. */
function score(entry: SearchEntry, words: string[]) {
  const title = entry.title.toLowerCase();
  const rest = `${entry.more ?? ''} ${entry.note} ${entry.group}`.toLowerCase();
  let total = entry.group === 'Examples' ? 3 : 0;
  for (const word of words) {
    if (title === word) total += 0;
    else if (title.startsWith(word)) total += 1;
    else if (title.includes(` ${word}`)) total += 2;
    else if (entry.more?.toLowerCase().includes(word)) total += 4;
    else if (title.includes(word)) total += 5;
    else if (rest.includes(word)) total += 8;
    else return undefined;
  }
  return total;
}

function find(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return start.flatMap((href) => entries.find((entry) => entry.href === href) ?? []);
  const hits = entries.flatMap((entry) => {
    const points = score(entry, words);
    return points === undefined ? [] : [{ entry, points }];
  }).sort((a, b) => a.points - b.points).slice(0, 24).map((hit) => hit.entry);
  // Keep each group together, best group first.
  return [...new Set(hits.map((entry) => entry.group))].flatMap((group) => hits.filter((entry) => entry.group === group));
}

function Results({ onOpen }: { onOpen: (entry: SearchEntry, newTab: boolean) => void }) {
  const [entries, setEntries] = React.useState<SearchEntry[]>();
  const [failed, setFailed] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [at, setAt] = React.useState(0);
  const id = React.useId();
  const list = React.useMemo(() => find(entries ?? [], query), [entries, query]);

  const read = React.useCallback(() => {
    setFailed(false);
    load().then(setEntries, () => setFailed(true));
  }, []);
  React.useEffect(read, [read]);

  function move(step: number) {
    const next = (at + step + list.length) % list.length;
    setAt(next);
    document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: 'nearest' });
  }

  return (
    <>
      <div className="flex items-center gap-3 border-b pr-3 pl-5">
        <Search size={20} className="shrink-0" />
        <input
          autoFocus
          role="combobox"
          aria-expanded={list.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={list.length ? `${id}-${at}` : undefined}
          aria-label="Search DropX UI"
          placeholder="Search components, blocks and docs"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setAt(0); document.getElementById(`${id}-list`)?.scrollTo(0, 0); }}
          onKeyDown={(event) => {
            if (!list.length || event.nativeEvent.isComposing) return;
            if (event.key === 'ArrowDown') { event.preventDefault(); move(1); }
            if (event.key === 'ArrowUp') { event.preventDefault(); move(-1); }
            if (event.key === 'Enter') { event.preventDefault(); onOpen(list[at], event.ctrlKey || event.metaKey); }
          }}
          className="h-16 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <DialogClose aria-label="Close search" className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><Close size={17} /></DialogClose>
      </div>

      <div id={`${id}-list`} role="listbox" aria-label="Results" className="h-[min(440px,58vh)] overflow-y-auto overscroll-contain p-2 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]">
        {failed && <div className="grid h-full place-content-center justify-items-center gap-3 text-center text-sm"><p>The search list did not load.</p><button type="button" onClick={read} className="font-medium text-brand underline-offset-4 hover:underline">Try again</button></div>}
        {entries && !list.length && <div className="grid h-full place-content-center justify-items-center text-center"><p className="font-medium">Nothing for &ldquo;{query}&rdquo;</p><p className="mt-1 text-sm text-muted-foreground">Try a plain word, like form, menu or price.</p></div>}
        {list.map((entry, i) => {
          const Icon = icons[entry.group];
          const heading = query.trim() ? entry.group : 'Good places to start';
          const before = i && (query.trim() ? list[i - 1].group : heading);
          return (
            <React.Fragment key={entry.href}>
              {heading !== before && <p aria-hidden className="px-3 pt-3 pb-1.5 text-xs font-medium text-muted-foreground">{heading}</p>}
              <a
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === at}
                tabIndex={-1}
                href={entry.href}
                onPointerMove={() => i !== at && setAt(i)}
                onClick={(event) => {
                  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                  event.preventDefault();
                  onOpen(entry, false);
                }}
                className={cn('flex items-center gap-3.5 rounded-xl px-3 py-2.5', i === at && 'bg-muted')}
              >
                <span className={cn('grid size-9 shrink-0 place-items-center rounded-lg border bg-card', i === at && 'text-brand')}><Icon size={18} /></span>
                <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-medium">{entry.title}</span><span className="block truncate text-[13px] text-muted-foreground">{entry.note}</span></span>
                {i === at && <ArrowRight size={16} className="shrink-0" />}
              </a>
            </React.Fragment>
          );
        })}
      </div>

      <div aria-hidden className="hidden items-center gap-5 border-t px-5 py-3 text-xs text-muted-foreground sm:flex">
        <span className="flex items-center gap-1.5"><Kbd size="sm"><ArrowUp size={12} /></Kbd><Kbd size="sm"><ArrowDown size={12} /></Kbd> Move</span>
        <span className="flex items-center gap-1.5"><Kbd size="sm">Enter</Kbd> Open</span>
        <span className="flex items-center gap-1.5"><Kbd size="sm">Esc</Kbd> Close</span>
      </div>
      <p role="status" className="sr-only">{query.trim() && entries ? `${list.length} results` : ''}</p>
    </>
  );
}

/** The search icon in the header. Also opens with Ctrl K, ⌘ K or /. */
export function SiteSearch({ className }: { className?: string }) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const typing = (event.target as HTMLElement).closest?.('input, textarea, select, [contenteditable="true"]');
      const shortcut = (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === 'k';
      const slash = event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (!shortcut && !slash) return;
      // Another dialog or menu is open: leave the keys to it.
      if (slash && document.querySelector('[role="dialog"][data-state="open"]')) return;
      event.preventDefault();
      setOpen((now) => (shortcut ? !now : true));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function go(entry: SearchEntry, newTab: boolean) {
    track('search_open', { item: entry.href });
    if (newTab) return void window.open(entry.href, '_blank', 'noopener');
    setOpen(false);
    router.push(entry.href);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-label="Search"
        aria-keyshortcuts="Control+K Meta+K /"
        title="Search (Ctrl K)"
        onPointerEnter={() => void load().catch(() => {})}
        className={cn('flex h-10 min-w-10 shrink-0 items-center justify-center gap-2.5 rounded-lg text-[15px] text-muted-foreground outline-none transition-colors hover:bg-foreground/7 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring xl:w-60 xl:justify-start xl:bg-foreground/5 xl:px-3', className)}
      >
        <Search size={18} /> <span className="hidden flex-1 text-left xl:block">Search</span> <Kbd size="sm" className="hidden xl:inline-flex">/</Kbd>
      </DialogTrigger>
      <DialogContent showClose={false} size="lg" position="top" className="block max-w-[620px] overflow-hidden p-0">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <DialogDescription className="sr-only">Type to search. Use the arrow keys to move and Enter to open.</DialogDescription>
        <Results onOpen={go} />
      </DialogContent>
    </Dialog>
  );
}
