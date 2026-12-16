'use client';

import * as React from 'react';
import { cn } from '@/registry/dropx/lib/utils';
import { CopyButton } from './CopyButton';

const managers = ['npm', 'pnpm', 'yarn', 'bun'] as const;
type Manager = (typeof managers)[number];
const KEY = 'dxui-pm';

const runner: Record<Manager, string> = { npm: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn dlx', bun: 'bunx --bun' };
const script: Record<Manager, string> = { npm: 'npm run', pnpm: 'pnpm', yarn: 'yarn', bun: 'bun run' };
const install: Record<Manager, string> = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add', bun: 'bun add' };

/** Rewrites an npm command for the chosen package manager. */
const translate = (command: string, manager: Manager) =>
  command.replace(/^npx /, `${runner[manager]} `).replace(/^npm run /, `${script[manager]} `).replace(/^npm install /, `${install[manager]} `);

// One choice for every command on the site, remembered between visits.
const listeners = new Set<() => void>();
let chosen: Manager | null = null;
const read = (): Manager => {
  if (!chosen) {
    try {
      chosen = managers.find((m) => m === localStorage.getItem(KEY)) ?? 'npm';
    } catch {
      chosen = 'npm';
    }
  }
  return chosen;
};
const choose = (manager: Manager) => {
  chosen = manager;
  try { localStorage.setItem(KEY, manager); } catch {}
  listeners.forEach((listener) => listener());
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/**
 * A terminal command with a package manager switch. Write it for npm.
 * Keep quotes around @dropx names: PowerShell reads a bare @ as its own syntax.
 */
export function Command({ children }: { children: string }) {
  const manager = React.useSyncExternalStore(subscribe, read, () => 'npm' as Manager);
  const text = translate(children.trim(), manager);
  return (
    <div className="my-5 overflow-hidden rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b py-1 pr-1.5 pl-2">
        <div role="group" aria-label="Package manager" className="flex gap-0.5">
          {managers.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={m === manager}
              onClick={() => choose(m)}
              className={cn('rounded-md px-2.5 py-1.5 font-mono text-[13px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', m === manager ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground')}
            >
              {m}
            </button>
          ))}
        </div>
        <CopyButton value={text} ariaLabel="Copy command" className="border-0 bg-transparent shadow-none" />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed"><code>{text}</code></pre>
    </div>
  );
}
