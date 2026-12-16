'use client';

import * as React from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const rims = {
  glass: 'shadow-[inset_0_0_0_1px_rgb(255_255_255/0.65),inset_0_2px_10px_rgb(255_255_255/0.45),inset_0_-12px_24px_-8px_rgb(13_14_17/0.28),0_0_0_1px_rgb(13_14_17/0.12),0_18px_40px_-12px_rgb(13_14_17/0.5)]',
  ring: 'shadow-[inset_0_0_0_3px_var(--brand),0_12px_32px_-10px_rgb(13_14_17/0.45)]',
  bezel: 'shadow-[inset_0_0_0_1px_rgb(13_14_17/0.18),0_0_0_6px_var(--card),0_0_0_7px_var(--border),0_20px_40px_-12px_rgb(13_14_17/0.5)]',
  plain: '',
};

type LensProps = React.ComponentProps<'div'> & {
  /** How much bigger things look. Default 2. */
  zoom?: number;
  /** Width of the lens in px. Default 170. */
  size?: number;
  variant?: keyof typeof rims;
  shape?: 'circle' | 'square';
  /** Fixes the lens in place, in percent of the width and height. Without it the lens follows the pointer. */
  position?: { x: number; y: number };
  /** Classes for the lens itself. */
  lensClassName?: string;
};

/**
 * A magnifying glass over its children: photos, text or live components.
 * The zoomed picture is a second copy of the children, so avoid ids inside.
 * The background comes along; put padding on the children, not on the Lens.
 */
function Lens({ zoom = 2, size = 170, variant = 'glass', shape = 'circle', position, lensClassName, className, children, onPointerEnter, onPointerMove, onPointerDown, onPointerLeave, onPointerCancel, ...props }: LensProps) {
  const reduce = useReducedMotion();
  const fixed = position !== undefined;
  // The copy is added on first use, then kept so the lens can close smoothly.
  const [used, setUsed] = React.useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = reduce ? { duration: 0 } : { stiffness: 900, damping: 60, mass: 0.4 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const open = useMotionValue(fixed ? 1 : 0);
  const scale = useSpring(open, reduce ? { duration: 0 } : { stiffness: 420, damping: 30 });

  const followX = useMotionTemplate`${sx}px`;
  const followY = useMotionTemplate`${sy}px`;
  const x = fixed ? `${position.x}%` : followX;
  const y = fixed ? `${position.y}%` : followY;
  const radius = useTransform(scale, (v) => Math.max(0, v) * (size / 2));
  const width = useTransform(radius, (r) => r * 2);
  // Not the spring itself: an element that mounts mid-spring would pull it back to its start.
  const opacity = useTransform(scale, (v) => Math.min(1, Math.max(0, v)));
  const circle = useMotionTemplate`circle(${radius}px at ${x} ${y})`;
  const square = useMotionTemplate`inset(calc(${y} - ${radius}px) calc(100% - ${x} - ${radius}px) calc(100% - ${y} - ${radius}px) calc(${x} - ${radius}px) round 24px)`;
  const origin = useMotionTemplate`${x} ${y}`;

  function follow(event: React.PointerEvent<HTMLDivElement>, jump = false) {
    if (fixed) return;
    const box = event.currentTarget.getBoundingClientRect();
    const nextX = event.clientX - box.left;
    const nextY = event.clientY - box.top;
    px.set(nextX);
    py.set(nextY);
    if (jump) {
      sx.jump(nextX);
      sy.jump(nextY);
      setUsed(true);
      open.set(1);
    }
  }
  const close = () => {
    if (!fixed) open.set(0);
  };

  return (
    <div
      data-slot="lens"
      className={cn('relative touch-pan-y overflow-hidden rounded-2xl bg-card', !fixed && 'cursor-none', className)}
      onPointerEnter={(event) => { onPointerEnter?.(event); follow(event, true); }}
      onPointerDown={(event) => { onPointerDown?.(event); follow(event, event.pointerType === 'touch'); }}
      onPointerMove={(event) => { onPointerMove?.(event); follow(event); }}
      onPointerLeave={(event) => { onPointerLeave?.(event); close(); }}
      onPointerCancel={(event) => { onPointerCancel?.(event); close(); }}
      {...props}
    >
      {children}
      {(fixed || used) && (
        <>
          <motion.div aria-hidden inert className="pointer-events-none absolute inset-0 z-10 [background:inherit]" style={{ clipPath: shape === 'circle' ? circle : square }}>
            <motion.div className="size-full [background:inherit]" style={{ scale: zoom, transformOrigin: origin }}>{children}</motion.div>
          </motion.div>
          <motion.div
            aria-hidden
            className={cn('pointer-events-none absolute z-10 -translate-1/2', shape === 'circle' ? 'rounded-full' : 'rounded-[24px]', rims[variant], lensClassName)}
            style={{ left: x, top: y, width, height: width, opacity }}
          />
        </>
      )}
    </div>
  );
}

export { Lens };
