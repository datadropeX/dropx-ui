'use client';

import { leadBlock } from '@/lib/catalog';
import type { BlockCard } from '@/lib/site';
import { BlockTile } from './BlockTile';
import { BrowseHead, NothingFound, ShelfTitle, Shelves, useBrowse } from './Browse';

type Size = 1 | 2 | 3;

/** One wide, then two, then three, and again. Never a lonely tile at the end. */
function rhythm(count: number, photo: boolean) {
  const cycle: Size[] = photo ? [1, 2, 3] : [1, 3, 2, 3, 2, 3, 2, 3];
  const sizes: Size[] = [];
  for (let i = 0; count > 0; i++) {
    let row = cycle[i % cycle.length];
    if (row > count) row = count as Size;
    if (count === 4 && row === 3) row = 2;
    if (count === 3 && row === 2) row = 3;
    sizes.push(...Array<Size>(row).fill(row));
    count -= row;
  }
  return sizes;
}

const grid = 'grid gap-x-[18px] gap-y-9 md:grid-cols-6';

export function BlocksBrowser({ blocks }: { blocks: BlockCard[] }) {
  const shelves = [...new Set(blocks.map((block) => block.category))].map((name) => ({ name, list: blocks.filter((block) => block.category === name) }));
  const { query, words, pick, top, choose, search } = useBrowse(shelves.map((shelf) => shelf.name));
  const found = blocks.filter((block) => words.every((word) => block.words.includes(word)));

  return (
    <main className="pb-28">
      <BrowseHead title="Blocks" placeholder="Try booking, water or price" query={query} onQuery={search} />
      <Shelves label="Kind of block" total={blocks.length} shelves={shelves.map(({ name, list }) => ({ name, count: list.length }))} pick={pick} onPick={choose} />
      <div ref={top} className="wrap">
        <p role="status" className="sr-only">{words.length ? `${found.length} blocks` : ''}</p>
        {!found.length && <NothingFound what="block" onReset={() => search('')} />}
        {words.length > 0 ? (
          <div className={`${grid} pt-11`}>{found.map((block) => <BlockTile key={block.name} block={block} />)}</div>
        ) : (
          shelves.filter(({ name }) => !pick || pick === name).map(({ name, list }) => {
            const ordered = [...list].sort((a, b) => Number(b.name === leadBlock[name]) - Number(a.name === leadBlock[name]));
            const sizes = rhythm(list.length, name === 'Photo and motion');
            return (
              <section key={name} data-shelf={name} className="pt-14 lg:pt-16">
                <ShelfTitle count={list.length}>{name}</ShelfTitle>
                <div className={`${grid} mt-6`}>{ordered.map((block, i) => <BlockTile key={block.name} block={block} size={sizes[i]} />)}</div>
              </section>
            );
          })
        )}
      </div>
    </main>
  );
}
