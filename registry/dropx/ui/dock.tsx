'use client';

import * as React from 'react';
import { Slot } from 'radix-ui';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const bars = {
  glass: 'dx-glass border shadow-dx-3',
  raised: 'bg-card shadow-dx-3',
  bezel: 'bg-card shadow-dx-bezel',
  plain: '',
};

const tiles = {
  tile: 'bg-secondary text-secondary-foreground shadow-dx-1 hover:text-foreground',
  key: 'bg-card text-foreground shadow-dx-2',
  ghost: 'text-muted-foreground hover:text-foreground',
};

type Look = {
  pointer: MotionValue<number>;
  size: number;
  magnify: number;
  distance: number;
  vertical: boolean;
  items: keyof typeof tiles;
};
const DockContext = React.createContext<Look | null>(null);

type DockProps = React.ComponentProps<'div'> & {
  variant?: keyof typeof bars;
  /** The look of every item. */
  items?: keyof typeof tiles;
  /** Width of an item at rest, in px. Default 44. */
  size?: number;
  /** How much the item under the pointer grows. 1 turns it off. Default 1.6. */
  magnify?: number;
  /** How far the pointer reaches, in px. Default 130. */
  distance?: number;
  orientation?: 'horizontal' | 'vertical';
};

/** A bar of icons that swell as the pointer passes, like the one at the bottom of a Mac. */
function Dock({ variant = 'glass', items = 'tile', size = 44, magnify = 1.6, distance = 130, orientation = 'horizontal', className, style, onPointerMove, onPointerLeave, ...props }: DockProps) {
  const pointer = useMotionValue(Infinity);
  const vertical = orientation === 'vertical';
  const thickness = size + 16;
  return (
    <DockContext.Provider value={{ pointer, size, magnify, distance, vertical, items }}>
      <div
        data-slot="dock"
        role="group"
        className={cn('flex w-fit items-end gap-2 rounded-[20px] p-2', vertical && 'flex-col items-start', bars[variant], className)}
        style={{ [vertical ? 'width' : 'height']: thickness, ...style }}
        onPointerMove={(event) => {
          onPointerMove?.(event);
          if (event.pointerType !== 'touch') pointer.set(vertical ? event.clientY : event.clientX);
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          pointer.set(Infinity);
        }}
        {...props}
      />
    </DockContext.Provider>
  );
}

type DockItemProps = React.ComponentProps<'button'> & {
  /** Names the item. Shows beside it on hover and focus. */
  label: string;
  /** A dot under the item, for the open app or page. */
  active?: boolean;
  /** A small count on the corner. */
  count?: number;
  /** Use the child, for example a link, as the item. */
  asChild?: boolean;
};

function DockItem({ label, active, count, asChild, className, children, ...props }: DockItemProps) {
  const look = React.useContext(DockContext);
  if (!look) throw new Error('DockItem must be inside Dock');
  const { pointer, size, magnify, distance, vertical, items } = look;
  const reduce = useReducedMotion();
  const box = React.useRef<HTMLDivElement>(null);
  const target = useTransform(pointer, (at) => {
    if (reduce || !box.current || !Number.isFinite(at)) return size;
    const rect = box.current.getBoundingClientRect();
    const away = Math.abs(at - (vertical ? rect.top + rect.height / 2 : rect.left + rect.width / 2));
    return away >= distance ? size : size + size * (magnify - 1) * Math.cos((away / distance) * (Math.PI / 2)) ** 2;
  });
  const side = useSpring(target, { stiffness: 380, damping: 28, mass: 0.25 });
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <motion.div ref={box} data-slot="dock-item" className="group/dock relative shrink-0" style={{ width: side, height: side }}>
      <Comp
        {...(asChild ? {} : { type: 'button' as const })}
        aria-label={count ? `${label}, ${count} new` : label}
        aria-current={active || undefined}
        className={cn(
          'grid size-full place-items-center rounded-[28%] outline-none transition-[color,translate] duration-150 active:translate-y-px focus-visible:ring-[3px] focus-visible:ring-ring/50',
          '[&_svg]:size-[46%]',
          tiles[items],
          className,
        )}
        {...props}
      >
        {children}
      </Comp>
      {count ? (
        <span aria-hidden className="pointer-events-none absolute -top-1 -right-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-destructive px-1 text-[11px] font-semibold text-destructive-foreground tabular-nums shadow-dx-1">
          {count > 99 ? '99+' : count}
        </span>
      ) : null}
      {active && <span aria-hidden className={cn('absolute size-1 rounded-full bg-brand', vertical ? 'top-1/2 -left-1.5 -translate-y-1/2' : '-bottom-1.5 left-1/2 -translate-x-1/2')} />}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute z-20 rounded-lg bg-primary px-2.5 py-1 text-xs font-medium whitespace-nowrap text-primary-foreground opacity-0 shadow-dx-2 transition-[opacity,translate] duration-150 group-hover/dock:opacity-100 group-has-focus-visible/dock:opacity-100',
          vertical
            ? 'top-1/2 left-full ml-3 -translate-x-1 -translate-y-1/2 group-hover/dock:translate-x-0 group-has-focus-visible/dock:translate-x-0'
            : 'bottom-full left-1/2 mb-3 -translate-x-1/2 translate-y-1 group-hover/dock:translate-y-0 group-has-focus-visible/dock:translate-y-0',
        )}
      >
        {label}
      </span>
    </motion.div>
  );
}

/** A thin line between groups of items. */
function DockSeparator({ className, ...props }: React.ComponentProps<'div'>) {
  const vertical = React.useContext(DockContext)?.vertical;
  return <div aria-hidden data-slot="dock-separator" className={cn('shrink-0 self-center rounded-full bg-border', vertical ? 'h-px w-3/5' : 'h-3/5 w-px', className)} {...props} />;
}

export { Dock, DockItem, DockSeparator };
