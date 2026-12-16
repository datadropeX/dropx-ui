'use client';

import * as React from 'react';
import { motion, useAnimationFrame, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const patterns = {
  grid: {
    backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
    backgroundSize: '36px 36px',
    backgroundPosition: 'center',
  },
  dots: {
    backgroundImage: 'radial-gradient(currentColor 1.3px, transparent 1.7px)',
    backgroundSize: '20px 20px',
    backgroundPosition: 'center',
  },
};

type SpotlightProps = React.ComponentProps<'div'> & {
  /** soft is a pool of light, grid and dots light up a pattern, stage is a lamp hanging from the top. */
  variant?: 'soft' | 'grid' | 'dots' | 'stage';
  /** Width of the light in px. Default 520. */
  size?: number;
  /** Any CSS colour. Default is your brand colour. */
  color?: string;
  /** Strength of the light from 0 to 1. Default 0.5. */
  strength?: number;
  /** The light wanders by itself until a pointer comes. Default true. */
  wander?: boolean;
};

/** A section lit by a light that follows the pointer. */
function Spotlight({ variant = 'soft', size = 520, color = 'var(--brand)', strength = 0.5, wander = true, className, children, style, onPointerMove, onPointerLeave, ...props }: SpotlightProps) {
  const reduce = useReducedMotion();
  const root = React.useRef<HTMLDivElement>(null);
  const near = React.useRef(false);
  const seen = useInView(root);
  // Where the light is, from 0 to 1 in each direction.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.35);
  const sx = useSpring(px, { stiffness: 90, damping: 22 });
  const sy = useSpring(py, { stiffness: 90, damping: 22 });

  useAnimationFrame((time) => {
    if (reduce || !wander || near.current || !seen) return;
    px.set(0.5 + Math.sin(time / 2600) * 0.28);
    py.set(0.42 + Math.cos(time / 3400) * 0.2);
  });

  const x = useTransform(sx, (v) => `${v * 100}%`);
  const y = useTransform(sy, (v) => `${v * 100}%`);
  const pool = useMotionTemplate`radial-gradient(${size / 2}px circle at ${x} ${y}, color-mix(in oklab, ${color} ${strength * 70}%, transparent), transparent 100%)`;
  const mask = useMotionTemplate`radial-gradient(${size / 2}px circle at ${x} ${y}, black, transparent 100%)`;
  const turn = useTransform(() => {
    const box = root.current;
    const [width, height] = box ? [box.offsetWidth, box.offsetHeight] : [2, 1];
    return (-Math.atan2((sx.get() - 0.5) * width, Math.max(0.25, sy.get()) * height + 60) * 180) / Math.PI;
  });

  return (
    <div
      ref={root}
      data-slot="spotlight"
      className={cn('relative isolate overflow-hidden', className)}
      style={style}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (reduce || event.pointerType === 'touch') return;
        const box = event.currentTarget.getBoundingClientRect();
        near.current = true;
        px.set((event.clientX - box.left) / box.width);
        py.set((event.clientY - box.top) / box.height);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        near.current = false;
      }}
      {...props}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {(variant === 'grid' || variant === 'dots') && (
          <>
            <div className={cn('absolute inset-0 text-border', variant === 'grid' && 'opacity-70')} style={patterns[variant]} />
            <motion.div className="absolute inset-0" style={{ ...patterns[variant], color, maskImage: mask, WebkitMaskImage: mask }} />
            <motion.div className="absolute inset-0 opacity-30" style={{ backgroundImage: pool }} />
          </>
        )}
        {variant === 'soft' && <motion.div className="absolute inset-0" style={{ backgroundImage: pool }} />}
        {variant === 'stage' && (
          <motion.div className="absolute -top-16 left-1/2 h-[170%] -translate-x-1/2 origin-top" style={{ width: size, rotate: turn }}>
            {[[1, 28, 0.55], [0.55, 14, 0.6]].map(([wide, blur, light]) => (
              <div
                key={wide}
                className="absolute inset-y-0 left-1/2 -translate-x-1/2"
                style={{ width: `${wide * 100}%`, opacity: strength * light * 1.6, filter: `blur(${blur}px)` }}
              >
                {/* The cut sits inside the blur, so the edges of the beam stay soft. */}
                <div className="size-full" style={{ clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)', backgroundImage: `linear-gradient(${color}, transparent 78%)` }} />
              </div>
            ))}
          </motion.div>
        )}
      </div>
      {children}
    </div>
  );
}

export { Spotlight };
