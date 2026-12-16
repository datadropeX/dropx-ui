'use client';

import * as React from 'react';
import { ArrowDown, ArrowRight, ArrowUp, DarkMode, Dashboard, DeliveryTruck, Inventory, Invoice, OrderList, Plus, Search, Settings, UserAdd, UserCircle, type DropXIcon } from 'dropx-icons/react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/registry/dropx/ui/dialog';
import { Kbd } from '@/registry/dropx/ui/kbd';
import { cn } from '@/registry/dropx/lib/utils';

type Command = { id: string; group: string; label: string; note?: string; icon: DropXIcon; keys?: string[] };

type CommandPaletteProps = { className?: string; commands?: Command[]; onRun?: (command: Command) => void };

const defaultCommands: Command[] = [
  { id: 'order-1042', group: 'Recent', label: 'Nusrat Jahan', note: 'Order #1042', icon: OrderList },
  { id: 'customer-rafiq', group: 'Recent', label: 'Rafiq Hasan', note: 'Customer, 8 orders', icon: UserCircle },
  { id: 'new-order', group: 'Make', label: 'New order', icon: Plus, keys: ['N'] },
  { id: 'new-invoice', group: 'Make', label: 'New invoice', icon: Invoice, keys: ['I'] },
  { id: 'invite', group: 'Make', label: 'Invite a person', icon: UserAdd },
  { id: 'overview', group: 'Go to', label: 'Overview', icon: Dashboard },
  { id: 'stock', group: 'Go to', label: 'Stock', icon: Inventory },
  { id: 'delivery', group: 'Go to', label: 'Delivery', icon: DeliveryTruck },
  { id: 'theme', group: 'Shop', label: 'Dark mode', icon: DarkMode },
  { id: 'settings', group: 'Shop', label: 'Settings', icon: Settings },
];

/** The searchable list on its own, so you can place it anywhere. */
export function CommandPanel({ className, commands = defaultCommands, onRun, autoFocus = false }: CommandPaletteProps & { autoFocus?: boolean }) {
  const [query, setQuery] = React.useState('');
  const [at, setAt] = React.useState(0);
  const id = React.useId();
  const list = commands.filter((command) => `${command.label} ${command.note ?? ''} ${command.group}`.toLowerCase().includes(query.trim().toLowerCase()));
  const groups = [...new Set(list.map((command) => command.group))];

  function move(next: number) {
    const i = (next + list.length) % list.length;
    setAt(i);
    document.getElementById(`${id}-${i}`)?.scrollIntoView({ block: 'nearest' });
  }

  return (
    <div className={cn('w-full max-w-xl overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-dx-3', className)}>
      <label className="flex items-center gap-3 border-b px-5">
        <Search size={19} />
        <input
          autoFocus={autoFocus}
          role="combobox"
          aria-expanded
          aria-controls={`${id}-list`}
          aria-activedescendant={list.length ? `${id}-${at}` : undefined}
          aria-label="Search"
          placeholder="Search, or type what you want to do"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setAt(0); }}
          onKeyDown={(event) => {
            if (!list.length) return;
            if (event.key === 'ArrowDown') { event.preventDefault(); move(at + 1); }
            if (event.key === 'ArrowUp') { event.preventDefault(); move(at - 1); }
            if (event.key === 'Enter') { event.preventDefault(); onRun?.(list[at]); }
          }}
          className="h-15 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
      </label>
      <div id={`${id}-list`} role="listbox" aria-label="Results" className="max-h-[370px] overflow-y-auto overscroll-contain p-2">
        {!list.length && <p className="py-12 text-center text-sm text-muted-foreground">Nothing found for &ldquo;{query}&rdquo;</p>}
        {groups.map((group) => (
          <div key={group} role="group" aria-label={group} className="pb-2">
            <p aria-hidden className="px-3 pt-2 pb-1.5 text-xs font-medium text-muted-foreground">{group}</p>
            {list.map((command, i) => command.group === group && (
              <div
                key={command.id}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === at}
                onPointerMove={() => setAt(i)}
                onClick={() => onRun?.(command)}
                className={cn('flex h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-[15px]', i === at && 'bg-muted')}
              >
                <command.icon size={19} />
                <span className="truncate">{command.label}</span>
                {command.note && <span className="truncate text-sm text-muted-foreground">{command.note}</span>}
                <span className="ml-auto flex items-center gap-1">{command.keys?.map((key) => <Kbd key={key}>{key}</Kbd>)}{!command.keys && i === at && <ArrowRight size={16} />}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden className="hidden items-center gap-5 border-t px-5 py-3 text-xs text-muted-foreground sm:flex">
        <span className="flex items-center gap-1.5"><Kbd size="sm"><ArrowUp size={12} /></Kbd><Kbd size="sm"><ArrowDown size={12} /></Kbd> Move</span><span className="flex items-center gap-1.5"><Kbd size="sm">Enter</Kbd> Open</span><span className="flex items-center gap-1.5"><Kbd size="sm">Esc</Kbd> Close</span>
      </div>
    </div>
  );
}

/** A search button that opens the list in a dialog, from anywhere, with Ctrl K or ⌘ K. */
export function CommandPalette({ className, commands, onRun }: CommandPaletteProps) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      setOpen((now) => !now);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn('flex h-11 w-full max-w-sm items-center gap-3 rounded-xl border bg-card px-4 text-[15px] text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring', className)}>
        <Search size={17} /> Search the shop <span className="ml-auto flex gap-1"><Kbd>Ctrl</Kbd><Kbd>K</Kbd></span>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showClose={false} position="top" className="max-w-xl bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Search</DialogTitle>
          <DialogDescription className="sr-only">Type to search. Use the arrow keys to move and Enter to open.</DialogDescription>
          <CommandPanel autoFocus commands={commands} onRun={(command) => { setOpen(false); onRun?.(command); }} />
        </DialogContent>
      </Dialog>
    </>
  );
}
