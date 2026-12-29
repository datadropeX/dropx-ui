'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';
import type { BlockCard } from '@/lib/site';
import { ScreenSwitch } from './BlockLab';
import { BlockStage } from './BlockStage';
import { Shot } from './BlockTile';
import { CopyButton } from './CopyButton';

/** The first thing on the site: a real block, running. The row of pictures changes it. */
export function HomeStage({ blocks }: { blocks: BlockCard[] }) {
  const [at, setAt] = React.useState(0);
  const [phone, setPhone] = React.useState(false);
  const block = blocks[at];
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
        <div role="group" aria-label="Choose a block" className="-m-1 flex min-w-0 flex-1 gap-2 overflow-x-auto p-1 [scrollbar-width:none] max-sm:basis-full">
          {blocks.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={item.title}
              aria-pressed={i === at}
              onClick={(event) => { setAt(i); event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }}
              className={cn('h-[58px] w-[94px] shrink-0 overflow-hidden rounded-[9px] outline-offset-2 outline-brand transition-[opacity,translate] duration-300 focus-visible:outline-2', i === at ? 'outline-[2.5px]' : 'opacity-60 hover:-translate-y-0.5 hover:opacity-100')}
            >
              <Shot block={item} eager className="size-full object-cover object-top" />
            </button>
          ))}
        </div>
        <div className="hidden sm:block"><ScreenSwitch phone={phone} onChange={setPhone} /></div>
        <CopyButton key={block.name} value={block.command} label="Copy this block" className="h-11 px-4 text-[15px]" />
      </div>
      <BlockStage name={block.name} title={block.title} height={block.shot?.height ?? 860} phone={phone} />
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 px-0.5 pt-3.5 text-muted-foreground">
        <p><b className="font-semibold text-foreground">{block.title}</b>, running live. Drag, tap and type in it.</p>
        <Link href={`/blocks/${block.name}/`} className="inline-flex items-center gap-1.5 rounded font-medium text-brand outline-none focus-visible:ring-2 focus-visible:ring-ring">Code and props <ArrowUpRight size={16} /></Link>
      </div>
    </div>
  );
}
