'use client';

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/registry/dropx/lib/utils';
import { categoryNotes, tileSpan } from '@/lib/catalog';
import { BrowseHead, NothingFound, ShelfTitle, Shelves, useBrowse } from './Browse';
import { CopyButton } from './CopyButton';
import { Demo } from './demos';

export type CatalogItem = { name: string; title: string; category: string; description: string; command: string; words: string };
type Span = 2 | 3 | 4 | 6;

const spans: Record<Span, string> = { 2: 'md:col-span-3 xl:col-span-2', 3: 'md:col-span-3', 4: 'md:col-span-3 xl:col-span-4', 6: 'md:col-span-6' };

/** Fills every row to six columns, so no shelf has a hole. A later small tile may move up to close a gap. */
function rows(items: CatalogItem[]) {
  const rest = items.map((item) => ({ item, span: (tileSpan[item.name] ?? 2) as Span, close: false }));
  const out: typeof rest = [];
  while (rest.length) {
    const row = [rest.shift()!];
    let room = 6 - row[0].span;
    for (let at = rest.findIndex(({ span }) => span <= room); room > 0 && at >= 0; at = rest.findIndex(({ span }) => span <= room)) {
      row.push(...rest.splice(at, 1));
      room -= row[row.length - 1].span;
    }
    if (room > 0) row.forEach((tile) => { tile.span = row.length === 1 ? 6 : 3; });
    // Two fit side by side on a tablet, so the third takes the next row for itself.
    if (row.length === 3) row[2].close = true;
    out.push(...row);
  }
  return out;
}

function ComponentTile({ item, span, close }: { item: CatalogItem; span: Span; close?: boolean }) {
  return (
    <article className={cn('flex min-w-0 flex-col overflow-hidden rounded-2xl bg-muted transition-colors duration-300 hover:bg-[color-mix(in_oklab,var(--accent)_50%,var(--muted))]', spans[span], close && 'md:max-xl:col-span-6')}>
      <div className="grid min-h-60 flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-5 pt-10 pb-8 sm:px-8"><Demo name={item.name} /></div>
      <div className="flex items-end gap-4 px-5 pb-5 sm:px-6">
        <Link href={`/components/${item.name}/`} className="group min-w-0 flex-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <h3 className="text-[19px] font-semibold tracking-[-0.025em] transition-colors group-hover:text-brand">{item.title}</h3>
          <p className="mt-0.5 max-w-[58ch] text-[15px] leading-normal text-muted-foreground">{item.description}</p>
        </Link>
        <CopyButton value={item.command} ariaLabel={`Copy the install command for ${item.title}`} className="size-10" />
      </div>
    </article>
  );
}

export function Catalog({ items }: { items: CatalogItem[] }) {
  const shelves = React.useMemo(() => [...new Set(items.map((item) => item.category))].map((name) => ({ name, list: items.filter((item) => item.category === name) })), [items]);
  const { query, words, pick, top, choose, search } = useBrowse(shelves.map((shelf) => shelf.name));
  const found = items.filter((item) => words.every((word) => item.words.includes(word)));
  const grid = 'grid gap-3.5 md:grid-cols-6';

  return (
    <main className="pb-28">
      <BrowseHead title="Components" placeholder="Try date, button or upload" query={query} onQuery={search} />
      <Shelves label="Kind of component" total={items.length} shelves={shelves.map(({ name, list }) => ({ name, count: list.length }))} pick={pick} onPick={choose} />
      <div ref={top} className="wrap">
        <p role="status" className="sr-only">{words.length ? `${found.length} components` : ''}</p>
        {!found.length && <NothingFound what="component" onReset={() => search('')} />}
        {words.length > 0 ? (
          <div className={cn(grid, 'pt-10')}>{found.map((item) => <ComponentTile key={item.name} item={item} span={3} />)}</div>
        ) : (
          shelves.filter(({ name }) => !pick || pick === name).map(({ name, list }) => (
            <section key={name} data-shelf={name} className="pt-14 lg:pt-16">
              <ShelfTitle count={list.length} note={categoryNotes[name]}>{name}</ShelfTitle>
              <div className={cn(grid, 'mt-6')}>{rows(list).map((tile) => <ComponentTile key={tile.item.name} {...tile} />)}</div>
            </section>
          ))
        )}
      </div>
    </main>
  );
}
