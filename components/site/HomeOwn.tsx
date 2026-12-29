'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';
import { CommandLine } from './CopyButton';

const vars = ['--brand', '--brand-2', '--ring', '--accent', '--accent-foreground'];
const agents = [['Claude', 'claude'], ['Cursor', 'cursor'], ['VS Code', 'vscode'], ['Codex', 'codex']];

function paint(hue?: number) {
  const { style } = document.documentElement;
  if (hue === undefined) return vars.forEach((name) => style.removeProperty(name));
  style.setProperty('--brand', `oklch(0.57 0.2 ${hue})`);
  style.setProperty('--brand-2', `oklch(0.6 0.19 ${hue + 24})`);
  style.setProperty('--ring', `oklch(0.6 0.19 ${hue})`);
  style.setProperty('--accent', `light-dark(oklch(0.955 0.025 ${hue}), oklch(0.27 0.06 ${hue}))`);
  style.setProperty('--accent-foreground', `light-dark(oklch(0.46 0.19 ${hue}), oklch(0.82 0.1 ${hue}))`);
}

const card = 'flex min-w-0 min-h-[420px] flex-col rounded-[20px] p-7 sm:p-10 xl:p-12';
const title = 'text-[clamp(28px,3vw,44px)] leading-[1.04] font-semibold tracking-[-0.05em] text-balance';

/** One theme, one slider: the whole site changes colour. And the way to let an agent install things. */
export function HomeOwn() {
  const [hue, setHue] = React.useState(275);
  const [agent, setAgent] = React.useState(0);
  const change = (next?: number) => { setHue(next ?? 275); paint(next); };
  return (
    <div className="grid gap-3.5 lg:grid-cols-2">
      <div className={cn(card, 'bg-brand text-white')}>
        <h2 className={title}>Your colour, everywhere at once</h2>
        <p className="mt-4 max-w-[40ch] text-lg">Slide it. The whole site follows, because every part reads one theme.</p>
        <div className="mt-auto pt-10">
          <input type="range" min={0} max={360} value={hue} aria-label="Brand colour" onChange={(event) => change(Number(event.target.value))} className="hue-slider" />
          <div className="mt-2.5 flex items-center justify-between gap-4 font-medium">Light and dark both follow <button type="button" onClick={() => change()} className="h-10 shrink-0 rounded-lg bg-white/18 px-4 font-semibold outline-none transition-colors hover:bg-white/28 focus-visible:ring-2 focus-visible:ring-white">DropX purple</button></div>
        </div>
      </div>
      <div className={cn(card, 'bg-muted')}>
        <h2 className={title}>Let your agent install it</h2>
        <p className="mt-4 max-w-[42ch] text-lg text-muted-foreground">Connect once. It can then search DropX, read the real props and add blocks for you.</p>
        <div className="mt-auto pt-10">
          <div role="group" aria-label="Agent" className="mb-2.5 grid grid-cols-4 rounded-xl bg-foreground/6 p-1">
            {agents.map(([name], i) => (
              <button key={name} type="button" aria-pressed={agent === i} onClick={() => setAgent(i)} className="relative isolate h-10 rounded-lg text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {agent === i && <motion.span layoutId="home-agent" className="absolute inset-0 -z-10 rounded-lg bg-card shadow-dx-1" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                {name}
              </button>
            ))}
          </div>
          <CommandLine command={`npx shadcn@latest mcp init --client ${agents[agent][1]}`} size="lg" />
        </div>
      </div>
    </div>
  );
}
