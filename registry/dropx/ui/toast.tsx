'use client';

import * as React from 'react';
import { Toast as ToastPrimitive } from 'radix-ui';
import { Close, Error as ErrorIcon, Info, Success, Warning } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

type ToastVariant = 'default' | 'success' | 'warning' | 'destructive' | 'loading';
type ToastLook = 'card' | 'glass' | 'solid' | 'pill';
type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** A button shown in the toast, for example Undo. */
  action?: { label: string; onClick: () => void };
  /** card has room for detail. pill is one short line. solid stands out most. Default: what the Toaster uses. */
  look?: ToastLook;
  /** Shows a line that runs out with the time left. */
  timer?: boolean;
  /** Milliseconds before it closes. Default 4000. A loading toast stays. */
  duration?: number;
};
type ToastItem = ToastInput & { id: number; open: boolean };

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<(t: ToastItem[]) => void>();
const emit = () => listeners.forEach((l) => l(items));

/** Shows a toast. Put one <Toaster /> near the root of your app first. */
function toast(input: ToastInput | string) {
  const t = typeof input === 'string' ? { title: input } : input;
  const id = nextId++;
  items = [...items.slice(-4), { ...t, id, open: true }];
  emit();
  return id;
}
toast.success = (title: string, description?: string) => toast({ title, description, variant: 'success' });
toast.error = (title: string, description?: string) => toast({ title, description, variant: 'destructive' });
toast.warning = (title: string, description?: string) => toast({ title, description, variant: 'warning' });
/** Changes a toast that is already on screen. */
toast.update = (id: number, change: Partial<ToastInput>) => {
  items = items.map((i) => (i.id === id ? { ...i, ...change } : i));
  emit();
};
/** One toast that loads, then turns into the result. Returns the same promise. */
toast.promise = <T,>(work: Promise<T>, text: { loading: string; success: string | ((value: T) => string); error: string }) => {
  const id = toast({ title: text.loading, variant: 'loading' });
  work.then(
    (value) => toast.update(id, { title: typeof text.success === 'function' ? text.success(value) : text.success, variant: 'success' }),
    () => toast.update(id, { title: text.error, variant: 'destructive' }),
  );
  return work;
};
toast.dismiss = (id: number) => {
  items = items.map((i) => (i.id === id ? { ...i, open: false } : i));
  emit();
};

function Spinner({ className }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('animate-spin', className)} fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const icons: Record<ToastVariant, React.ComponentType<{ className?: string; strokeWidth?: number }>> = { default: Info, success: Success, warning: Warning, destructive: ErrorIcon, loading: Spinner };
const tone: Record<ToastVariant, string> = {
  default: 'text-brand bg-accent',
  success: 'text-success bg-success/12',
  warning: 'text-warning bg-warning/14',
  destructive: 'text-destructive bg-destructive/12',
  loading: 'text-brand bg-accent',
};
const solid: Record<ToastVariant, string> = {
  default: 'bg-primary text-primary-foreground',
  loading: 'bg-primary text-primary-foreground',
  success: 'bg-[color-mix(in_oklab,var(--success)_72%,black)] text-white dark:bg-[color-mix(in_oklab,var(--success)_52%,black)]',
  warning: 'bg-[color-mix(in_oklab,var(--warning)_62%,black)] text-white dark:bg-[color-mix(in_oklab,var(--warning)_48%,black)]',
  destructive: 'bg-[color-mix(in_oklab,var(--destructive)_80%,black)] text-white dark:bg-[color-mix(in_oklab,var(--destructive)_58%,black)]',
};
const places = {
  'bottom-right': 'right-0 bottom-0 items-end',
  'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2 items-center',
  'bottom-left': 'bottom-0 left-0 items-start',
  'top-right': 'top-0 right-0 items-end',
  'top-center': 'top-0 left-1/2 -translate-x-1/2 items-center',
  'top-left': 'top-0 left-0 items-start',
};

function Toaster({ position = 'bottom-right', look: baseLook = 'card' }: { position?: keyof typeof places; look?: ToastLook }) {
  const [list, setList] = React.useState<ToastItem[]>(items);
  React.useEffect(() => {
    listeners.add(setList);
    return () => void listeners.delete(setList);
  }, []);
  return (
    <ToastPrimitive.Provider swipeDirection={position.endsWith('left') ? 'left' : 'right'}>
      {list.map((t) => {
        const v = t.variant ?? 'default';
        const Icon = icons[v];
        const look = t.look ?? baseLook;
        const pill = look === 'pill';
        const duration = v === 'loading' ? Infinity : (t.duration ?? 4000);
        return (
          <ToastPrimitive.Root
            key={t.id}
            open={t.open}
            duration={duration}
            onOpenChange={(o) => {
              if (!o) {
                toast.dismiss(t.id);
                setTimeout(() => {
                  items = items.filter((i) => i.id !== t.id);
                  emit();
                }, 300);
              }
            }}
            data-slot="toast"
            className={cn(
              'pointer-events-auto relative flex overflow-hidden shadow-dx-3',
              pill ? 'w-fit max-w-full items-center gap-2 rounded-full py-2 pr-11 pl-2' : 'w-full items-start gap-3 rounded-xl p-4 pr-10',
              look === 'solid' ? solid[v] : look === 'glass' ? 'dx-glass border text-popover-foreground' : 'border bg-popover text-popover-foreground',
              'data-[state=open]:animate-dx-pop-in data-[state=closed]:animate-dx-fade-out',
              position.endsWith('left') && 'data-[swipe=end]:animate-dx-slide-out-left',
              'data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-transform',
              !position.endsWith('left') && 'data-[swipe=end]:animate-dx-slide-out-right',
            )}
          >
            <span className={cn('grid shrink-0 place-items-center rounded-full', pill ? 'size-7' : 'size-8', look === 'solid' ? 'bg-white/18 dark:bg-current/15' : tone[v])}>
              <Icon className="size-[18px]" strokeWidth={2} />
            </span>
            <div className={cn('min-w-0 flex-1', pill ? 'flex items-center gap-3' : 'grid gap-0.5 pt-1')}>
              <ToastPrimitive.Title className="text-sm font-semibold">{t.title}</ToastPrimitive.Title>
              {t.description && !pill && <ToastPrimitive.Description className={cn('text-sm', look === 'solid' ? 'opacity-85' : 'text-muted-foreground')}>{t.description}</ToastPrimitive.Description>}
              {t.action && (
                <ToastPrimitive.Action altText={t.action.label} asChild>
                  <button type="button" onClick={t.action.onClick} className={cn('w-fit rounded-sm text-sm font-semibold outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring', !pill && 'mt-1.5', look === 'solid' ? 'underline underline-offset-4' : 'text-brand')}>
                    {t.action.label}
                  </button>
                </ToastPrimitive.Action>
              )}
            </div>
            <ToastPrimitive.Close
              aria-label="Close"
              className={cn('absolute grid size-7 place-items-center rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40', pill ? 'top-1/2 right-2.5 -translate-y-1/2 rounded-full' : 'top-3 right-3', look === 'solid' ? 'opacity-70 hover:opacity-100' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}
            >
              <Close className="size-4" strokeWidth={2} />
            </ToastPrimitive.Close>
            {t.timer && Number.isFinite(duration) && (
              <span
                aria-hidden
                className={cn('absolute inset-x-0 bottom-0 h-[3px] origin-left group-focus-within/toasts:[animation-play-state:paused] group-hover/toasts:[animation-play-state:paused]', look === 'solid' ? 'bg-current opacity-50' : 'dx-brand-gradient')}
                style={{ animation: `dx-timer ${duration}ms linear forwards` }}
              />
            )}
          </ToastPrimitive.Root>
        );
      })}
      <ToastPrimitive.Viewport
        className={cn(
          'group/toasts fixed z-[100] flex w-full max-w-sm flex-col gap-2.5 p-4 outline-none',
          places[position],
        )}
      />
    </ToastPrimitive.Provider>
  );
}

export { Toaster, toast };
export type { ToastInput };
