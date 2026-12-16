'use client';

import * as React from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const looks = {
  raised: 'bg-card shadow-dx-3',
  bezel: 'bg-card shadow-dx-bezel',
  glass: 'dx-glass border shadow-dx-3',
  beam: 'dx-beam-border animate-dx-beam shadow-dx-3 motion-reduce:animate-none',
  plain: '',
};

type TiltCardProps = React.ComponentProps<'div'> & {
  variant?: keyof typeof looks;
  /** Largest tilt in degrees. Default 10. */
  maxTilt?: number;
  /** Scale while the pointer is over the card. Default 1.02. */
  hoverScale?: number;
  /** Soft light that follows the pointer. "holo" adds rainbow foil, like a collector card. Default true. */
  glare?: boolean | 'holo';
  /** Camera distance in px. Smaller means stronger 3D. Default 1000. */
  perspective?: number;
  /** Classes for the outer box that sets size and position. className styles the card itself. */
  containerClassName?: string;
};

const TiltContext = React.createContext<{ px: MotionValue<number>; py: MotionValue<number> } | null>(null);

/**
 * A card that tilts toward the pointer in 3D. Put TiltLayer children inside
 * to lift parts of it off the surface. Stays still for people who ask for reduced motion.
 */
function TiltCard({
  className,
  children,
  variant = 'raised',
  maxTilt = 10,
  hoverScale = 1.02,
  glare = true,
  perspective = 1000,
  containerClassName,
  style,
  ...props
}: TiltCardProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const scale = useSpring(1, spring);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.35), transparent 55%)`;
  const foil = useTransform(() => `${(sx.get() + sy.get()) * 60}% 50%`);
  const glareOpacity = useSpring(0, spring);

  const foilOpacity = useTransform(glareOpacity, [0, 1], [0, 0.55]);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onEnter(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === 'touch') return;
    scale.set(hoverScale);
    glareOpacity.set(1);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
    scale.set(1);
    glareOpacity.set(0);
  }

  return (
    <div
      data-slot="tilt-card"
      className={cn('w-full', containerClassName)}
      style={{ perspective, ...style }}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      {...props}
    >
      <TiltContext.Provider value={{ px: sx, py: sy }}>
        <motion.div
          className={cn('relative rounded-2xl text-card-foreground will-change-transform', looks[variant], className)}
          style={reduce ? undefined : { rotateX, rotateY, scale, transformStyle: 'preserve-3d' }}
        >
          {children}
          {glare === 'holo' && !reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(115deg,transparent_15%,#ff6bd6_28%,#ffe66b_38%,#5dffb0_48%,#5cc8ff_58%,#b08cff_68%,transparent_85%)] bg-[length:220%_100%] mix-blend-color-dodge"
              style={{ backgroundPosition: foil, opacity: foilOpacity }}
            />
          )}
          {glare && !reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
              style={{ background: glareBg, opacity: glareOpacity }}
            />
          )}
        </motion.div>
      </TiltContext.Provider>
    </div>
  );
}

type TiltLayerProps = React.ComponentProps<typeof motion.div> & {
  /** How far the layer floats above the card, in px. Default 30. */
  depth?: number;
};

/** A part of a TiltCard that floats above its surface and drifts with the pointer. */
function TiltLayer({ depth = 30, className, style, ...props }: TiltLayerProps) {
  const ctx = React.useContext(TiltContext);
  const reduce = useReducedMotion();
  const fallback = useMotionValue(0.5);
  const x = useTransform(ctx?.px ?? fallback, [0, 1], [-depth * 0.25, depth * 0.25]);
  const y = useTransform(ctx?.py ?? fallback, [0, 1], [-depth * 0.25, depth * 0.25]);
  return (
    <motion.div
      data-slot="tilt-layer"
      className={cn('will-change-transform', className)}
      style={reduce ? style : { x, y, z: depth, transformStyle: 'preserve-3d', ...style }}
      {...props}
    />
  );
}

export { TiltCard, TiltLayer };
