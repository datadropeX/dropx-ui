'use client';

import { Search } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Kbd, KbdGroup } from '@/registry/dropx/ui/kbd';

/** Variants and sizes: ghost takes the colour around it, so it works on any button. */
export function KbdVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Kbd>Esc</Kbd>
      <Kbd variant="solid">Esc</Kbd>
      <Kbd variant="soft">Esc</Kbd>
      <Kbd variant="outline">Esc</Kbd>
      <Kbd size="sm">Tab</Kbd>
      <Kbd size="lg">Enter</Kbd>
      <Button>Save <Kbd variant="ghost" size="sm">S</Kbd></Button>
    </div>
  );
}

/** Follows your keyboard: Set listen to a key name, then press D, R or X. */
export function KbdLive() {
  return (
    <div className="flex gap-3">
      {['D', 'R', 'O', 'P', 'X'].map((key) => (
        <Kbd key={key} size="lg" listen={key} className="size-12 text-base">{key}</Kbd>
      ))}
    </div>
  );
}

/** In a search field: Show the shortcut where people need it. */
export function KbdInInput() {
  return (
    <Input
      className="max-w-xs pr-20"
      aria-label="Search orders"
      placeholder="Search orders"
      startAdornment={<Search />}
      endAdornment={
        <KbdGroup className="pr-1.5">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      }
    />
  );
}

/** Shortcut list: One row for each action. */
export function KbdList() {
  const shortcuts = [
    { label: 'New order', keys: ['Ctrl', 'N'] },
    { label: 'Print invoice', keys: ['Ctrl', 'P'] },
    { label: 'Close', keys: ['Esc'] },
  ];

  return (
    <dl className="w-full max-w-xs divide-y rounded-xl border bg-card px-4 text-sm">
      {shortcuts.map(({ label, keys }) => (
        <div key={label} className="flex items-center justify-between py-3">
          <dt>{label}</dt>
          <dd>
            <KbdGroup>
              {keys.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </KbdGroup>
          </dd>
        </div>
      ))}
    </dl>
  );
}
