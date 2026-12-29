'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';
import type { BlockCard } from '@/lib/site';
import { Shot } from './BlockTile';
import { CopyButton } from './CopyButton';

/** Pick a business and see its page, made from five blocks. The pointer scrolls it. */
export function HomeRecipes({ recipes }: { recipes: { name: string; blocks: BlockCard[] }[] }) {
  const reduce = useReducedMotion();
  const [at, setAt] = React.useState(0);
  const [part, setPart] = React.useState(0);
  const [room, setRoom] = React.useState(0);
  const view = React.useRef<HTMLDivElement>(null);
  const page = React.useRef<HTMLDivElement>(null);
  const held = React.useRef(false);
  const seen = useInView(view);
  const recipe = recipes[at];

  React.useEffect(() => {
    const [outer, inner] = [view.current, page.current];
    if (!outer || !inner) return;
    const watch = new ResizeObserver(() => setRoom(Math.max(0, inner.offsetHeight - outer.clientHeight + 28)));
    watch.observe(outer);
    watch.observe(inner);
    return () => watch.disconnect();
  }, []);
  // Without a pointer on it, the page walks down by itself.
  React.useEffect(() => {
    if (reduce || !seen) return;
    const timer = setInterval(() => { if (!held.current) setPart((now) => (now >= 0.99 ? 0 : Math.min(1, now + 0.25))); }, 2000);
    return () => clearInterval(timer);
  }, [reduce, seen, at]);

  function choose(index: number) {
    if (index === at) return;
    setAt(index);
    setPart(0);
  }

  return (
    <div className="grid gap-x-16 gap-y-9 lg:grid-cols-[minmax(300px,0.8fr)_1.5fr]">
      <div className="flex flex-col">
        <h2 className="text-[clamp(34px,3.9vw,58px)] leading-[1.02] font-semibold tracking-[-0.05em]">What are you building?</h2>
        <div role="group" aria-label="Kind of business" className="mt-7 grid justify-items-start">
          {recipes.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === at}
              onClick={() => choose(i)}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') choose(i); }}
              className={cn('rounded-md text-left text-[clamp(27px,2.8vw,42px)] leading-[1.24] font-semibold tracking-[-0.045em] outline-none transition-[color,translate] duration-300 focus-visible:ring-2 focus-visible:ring-ring', i === at ? 'translate-x-3.5 text-brand' : 'text-foreground/30 hover:text-foreground')}
            >{item.name}</button>
          ))}
        </div>
        <div className="mt-auto pt-7">
          <p className="max-w-[38ch] text-muted-foreground">{recipe.blocks.map((block) => block.title).join(', ')}.</p>
          <CopyButton
            key={recipe.name}
            ai
            strong
            value={`Build a website: ${recipe.name.toLowerCase()}.\nUse these DropX blocks in this order: ${recipe.blocks.map((block) => `@dropx/${block.name}`).join(', ')}.\nPass my own text through the props. Ask me for anything you are missing.`}
            label="Copy the prompt for this page"
            className="mt-4 h-11 px-4 text-[15px]"
          />
        </div>
      </div>
      <div
        ref={view}
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse') return;
          held.current = true;
          const box = event.currentTarget.getBoundingClientRect();
          setPart(Math.min(1, Math.max(0, (event.clientY - box.top - 60) / (box.height - 120))));
        }}
        onPointerLeave={() => { held.current = false; }}
        className="relative h-[480px] overflow-hidden rounded-2xl bg-accent px-4 pt-3 sm:px-7 lg:h-[680px]"
      >
        <motion.div ref={page} animate={{ y: -room * part }} transition={reduce ? { duration: 0 } : { duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
          {recipe.blocks.map((block, i) => (
            <motion.div key={`${recipe.name} ${block.name}`} initial={reduce ? false : { opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}>
              <Link href={`/blocks/${block.name}/`} tabIndex={-1} className="block">
                <span className="block py-2 text-[15px] font-semibold text-accent-foreground">{block.title}</span>
                <span className="block overflow-hidden rounded-[10px]"><Shot block={block} className="h-auto w-full" /></span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
