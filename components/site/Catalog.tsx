'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Search } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';
import { Input } from '@/registry/dropx/ui/input';
import { blockHeight, categoryNotes, slugOf, tileSpan } from '@/lib/catalog';
import { CopyButton } from './CopyButton';
import { Demo } from './demos';

export type CatalogItem = { name: string; title: string; category: string; description: string; command: string };

const spans = {
  2: 'md:col-span-3 xl:col-span-2',
  3: 'md:col-span-3',
  4: 'md:col-span-3 xl:col-span-4',
  6: 'md:col-span-6',
} as const;

function Caption({ item, href }: { item: CatalogItem; href: string }) {
  return (
    <div className="relative flex items-start gap-3 border-t bg-card px-5 py-4">
      <Link href={href} className="group/link min-w-0 flex-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <h3 className="flex items-center gap-1.5 font-semibold transition-colors group-hover/link:text-brand">
          {item.title}
          <ArrowUpRight size={16} className="text-muted-foreground! transition-[translate,color] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-brand!" />
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      </Link>
      <CopyButton value={item.command} ariaLabel={`Copy install command for ${item.title}`} />
    </div>
  );
}

const frame = 'group relative min-w-0 overflow-hidden rounded-2xl border bg-subtle transition-[border-color,box-shadow] duration-300 hover:border-brand/35 hover:shadow-dx-2';

function ComponentTile({ item, span }: { item: CatalogItem; span: keyof typeof spans }) {
  return (
    <article className={cn(frame, 'flex flex-col', spans[span])}>
      <div aria-hidden className="bg-lines fade-mask pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative grid min-h-[232px] flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-5 py-9 sm:px-7">
        <Demo name={item.name} />
      </div>
      <Caption item={item} href={`/components/${item.name}/`} />
    </article>
  );
}

const MAX_CROP = 820;
const heightOf = (name: string) => blockHeight[name] ?? 800;
const cropOf = (name: string) => Math.min(heightOf(name), MAX_CROP);

/** A live block, scaled to the card. Blocks taller than the card scroll through on hover. */
function BlockCard({ item }: { item: CatalogItem }) {
  const height = heightOf(item.name);
  const crop = cropOf(item.name);
  const hidden = height - crop;
  return (
    <article className={frame}>
      <Link href={`/blocks/${item.name}/`} tabIndex={-1} aria-hidden className="@container relative block overflow-hidden bg-background" style={{ aspectRatio: `1280 / ${crop}` }}>
        <iframe
          src={`/preview/${item.name}/`}
          title={`${item.title} preview`}
          loading="lazy"
          inert
          className="pointer-events-none absolute top-0 left-0 w-[1280px] origin-top-left transition-[translate] ease-in-out group-hover:[translate:0_var(--pan)] motion-reduce:transition-none motion-reduce:group-hover:[translate:0_0]"
          style={{
            height,
            scale: 'tan(atan2(100cqw, 1280px))',
            transitionDuration: `${600 + hidden * 4}ms`,
            '--pan': `${(-hidden / 1280) * 100}cqw`,
          } as React.CSSProperties}
        />
      </Link>
      <Caption item={item} href={`/blocks/${item.name}/`} />
    </article>
  );
}

/** Puts each block in the shorter column, so previews keep their real height without gaps. */
function twoColumns(items: CatalogItem[]) {
  const columns: CatalogItem[][] = [[], []];
  const heights = [0, 0];
  for (const item of items) {
    const i = heights[0] <= heights[1] ? 0 : 1;
    columns[i].push(item);
    heights[i] += cropOf(item.name) + 210;
  }
  return columns;
}

export function Catalog({ items, kind }: { items: CatalogItem[]; kind: 'components' | 'blocks' }) {
  const [query, setQuery] = React.useState('');
  const categories = React.useMemo(() => [...new Set(items.map((item) => item.category))], [items]);
  const [active, setActive] = React.useState(categories[0]);
  const words = query.trim().toLowerCase();
  const shown = words ? items.filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(words)) : items;
  const groups = categories.map((category) => ({ category, list: shown.filter((item) => item.category === category) }));

  React.useEffect(() => {
    const update = () => {
      let current = categories[0];
      for (const category of categories) {
        const top = document.getElementById(slugOf(category))?.getBoundingClientRect().top;
        if (top !== undefined && top < window.innerHeight * 0.35) current = category;
      }
      // The last sections may be too short to reach the line.
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = categories[categories.length - 1];
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [categories]);

  return (
    <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[208px_minmax(0,1fr)]">
      <div className="min-w-0">
        <div className="lg:sticky lg:top-28">
          <Input type="search" aria-label={`Search ${kind}`} placeholder={`Search ${kind}`} value={query} onChange={(event) => setQuery(event.target.value)} startAdornment={<Search />} />
          <nav aria-label="Categories" className="-mx-4 mt-4 flex gap-1 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:mt-5 lg:flex-col lg:overflow-visible">
            {groups.map(({ category, list }) => (
              <a
                key={category}
                href={`#${slugOf(category)}`}
                aria-current={active === category ? 'true' : undefined}
                className={cn(
                  'relative flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                  active === category ? 'text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
                  !list.length && 'pointer-events-none opacity-40',
                )}
              >
                {active === category && <motion.span layoutId={`catalog-${kind}`} className="absolute inset-0 rounded-lg bg-accent" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className="relative flex-1">{category}</span>
                <span className="relative text-xs tabular-nums opacity-70">{list.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="min-w-0">
        <p className="sr-only" role="status">{shown.length} {kind} shown</p>
        {!shown.length && (
          <div className="rounded-2xl border border-dashed py-20 text-center">
            <h2 className="font-medium">Nothing matches &ldquo;{query}&rdquo;</h2>
            <p className="mt-2 text-sm text-muted-foreground">Try a shorter word, like &ldquo;{kind === 'blocks' ? 'hero' : 'input'}&rdquo;.</p>
            <button type="button" className="mt-4 text-sm font-medium text-brand" onClick={() => setQuery('')}>Clear search</button>
          </div>
        )}
        <div className="grid gap-16">
          {groups.filter(({ list }) => list.length).map(({ category, list }) => (
            <section key={category} id={slugOf(category)} aria-labelledby={`${slugOf(category)}-title`}>
              <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 id={`${slugOf(category)}-title`} className="text-2xl font-semibold tracking-tight">{category}</h2>
                {categoryNotes[category] && <p className="text-muted-foreground">{categoryNotes[category]}</p>}
              </div>
              {kind === 'components' ? (
                <div className="grid gap-4 md:grid-cols-6">
                  {list.map((item) => <ComponentTile key={item.name} item={item} span={words ? 2 : tileSpan[item.name] ?? 2} />)}
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {twoColumns(list).map((column, i) => (
                    <div key={i} className="grid min-w-0 content-start gap-4">
                      {column.map((item) => <BlockCard key={item.name} item={item} />)}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
