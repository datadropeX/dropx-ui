'use client';

import * as React from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';
import { Button, type ButtonProps } from '@/registry/dropx/ui/button';

const MovingButton = motion.create(Button);

type Mark = { id: number; x: number; y: number; size: number };

type MotionButtonProps = Omit<ButtonProps, 'asChild' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> & {
  /**
   * ripple spreads from the press. fill floods in from the side the pointer enters.
   * magnet leans toward the pointer. roll turns the letters over, and needs plain text. spark throws light on press.
   */
  effect?: 'ripple' | 'fill' | 'magnet' | 'roll' | 'spark';
  /** How far magnet leans, in px. Default 10. */
  pull?: number;
};

const joined = /[֐-ࣿऀ-෿]/;

/** Each letter has a twin below. Hover pushes the first out and the second in. Joined scripts such as Bangla turn whole words. */
function RollText({ text, on }: { text: string; on: boolean }) {
  const pieces = joined.test(text) ? text.split(/(\s+)/) : [...text];
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex overflow-hidden leading-[1.5]">
        {pieces.map((piece, i) => (
          <motion.span
            key={i}
            className="relative inline-block whitespace-pre"
            initial={false}
            animate={{ y: on ? '-100%' : '0%' }}
            transition={{ type: 'spring', stiffness: 420, damping: 32, delay: i * 0.018 }}
          >
            {piece}
            <span className="absolute top-full left-0">{piece}</span>
          </motion.span>
        ))}
      </span>
    </>
  );
}

/** A Button that answers the hand: to the hover, or to the press. */
function MotionButton({ effect = 'ripple', pull = 10, className, children, style, disabled, loading, onPointerEnter, onPointerLeave, onPointerMove, onPointerDown, onClick, onFocus, onBlur, ...props }: MotionButtonProps) {
  const reduce = useReducedMotion();
  const [on, setOn] = React.useState(false);
  const [entry, setEntry] = React.useState({ x: 0, y: 0, reach: 0 });
  const [marks, setMarks] = React.useState<Mark[]>([]);
  const count = React.useRef(0);
  const x = useSpring(0, { stiffness: 260, damping: 14, mass: 0.35 });
  const y = useSpring(0, { stiffness: 260, damping: 14, mass: 0.35 });
  // The label leans a little further than the button, so the two feel like separate layers.
  const labelX = useTransform(x, (v) => v * 0.45);
  const labelY = useTransform(y, (v) => v * 0.45);
  const still = Boolean(reduce || disabled || loading);

  /** Where the pointer is inside the button, and how far the furthest corner is. Without a pointer: the middle. */
  function spot(button: HTMLElement, pointer?: { clientX: number; clientY: number }) {
    const box = button.getBoundingClientRect();
    const at = pointer ? { x: pointer.clientX - box.left, y: pointer.clientY - box.top } : { x: box.width / 2, y: box.height / 2 };
    return { ...at, reach: Math.hypot(Math.max(at.x, box.width - at.x), Math.max(at.y, box.height - at.y)) + 2 };
  }
  function mark(button: HTMLElement, pointer?: { clientX: number; clientY: number }) {
    const at = spot(button, pointer);
    const id = ++count.current;
    setMarks((now) => [...now.slice(-4), { id, x: at.x, y: at.y, size: at.reach * 2 }]);
  }
  const clear = (id: number) => setMarks((now) => now.filter((item) => item.id !== id));

  const handlers = {
    onPointerEnter: (event: React.PointerEvent<HTMLButtonElement>) => {
      onPointerEnter?.(event);
      if (event.pointerType === 'touch') return;
      if (effect === 'fill') setEntry(spot(event.currentTarget, event));
      setOn(true);
    },
    onPointerMove: (event: React.PointerEvent<HTMLButtonElement>) => {
      onPointerMove?.(event);
      if (effect !== 'magnet' || still || event.pointerType === 'touch') return;
      const box = event.currentTarget.getBoundingClientRect();
      // Measured from where the button rests, not from where it has leaned to.
      x.set(((event.clientX - (box.left - x.get()) - box.width / 2) / (box.width / 2)) * pull);
      y.set(((event.clientY - (box.top - y.get()) - box.height / 2) / (box.height / 2)) * pull);
    },
    onPointerLeave: (event: React.PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(event);
      if (effect === 'fill') setEntry(spot(event.currentTarget, event));
      setOn(false);
      x.set(0);
      y.set(0);
    },
    onFocus: (event: React.FocusEvent<HTMLButtonElement>) => {
      onFocus?.(event);
      if (!event.currentTarget.matches(':focus-visible')) return;
      if (effect === 'fill') setEntry(spot(event.currentTarget));
      setOn(true);
    },
    onBlur: (event: React.FocusEvent<HTMLButtonElement>) => {
      onBlur?.(event);
      setOn(false);
    },
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      onPointerDown?.(event);
      if (effect === 'ripple' && !still) mark(event.currentTarget, event);
    },
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (still) return;
      // detail is 0 for a press from the keyboard.
      if (effect === 'spark') mark(event.currentTarget, event.detail ? event : undefined);
      else if (effect === 'ripple' && !event.detail) mark(event.currentTarget);
    },
  };

  return (
    <MovingButton
      disabled={disabled}
      loading={loading}
      className={cn('isolate transition-[box-shadow,background-color,filter,opacity]', className)}
      style={effect === 'magnet' ? { ...style, x, y } : style}
      {...handlers}
      {...props}
      data-slot="motion-button"
    >
      {effect === 'fill' && (
        <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <motion.span
            className="dx-brand-gradient absolute rounded-full"
            style={{ left: entry.x - entry.reach, top: entry.y - entry.reach, width: entry.reach * 2, height: entry.reach * 2 }}
            initial={false}
            animate={{ scale: on && !disabled ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </span>
      )}
      {effect === 'ripple' && marks.length > 0 && (
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          {marks.map((item) => (
            <motion.span
              key={item.id}
              className="absolute rounded-full bg-[radial-gradient(circle,transparent_15%,currentColor_70%)]"
              style={{ left: item.x - item.size / 2, top: item.y - item.size / 2, width: item.size, height: item.size }}
              initial={{ scale: 0, opacity: 0.4 }}
              animate={{ scale: 1.2, opacity: 0 }}
              transition={{ scale: { duration: 0.7, ease: [0.2, 0.8, 0.3, 1] }, opacity: { duration: 0.8, ease: 'easeOut' } }}
              onAnimationComplete={() => clear(item.id)}
            />
          ))}
        </span>
      )}
      {effect === 'spark' &&
        marks.map((item) => (
          <span key={item.id} aria-hidden className="pointer-events-none absolute z-10" style={{ left: item.x, top: item.y }}>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="absolute" style={{ rotate: `${i * 30 + item.id * 11}deg` }}>
                <motion.span
                  className={cn('absolute -top-px left-0 h-[2.5px] rounded-full', i % 3 === 0 ? 'bg-warning' : i % 2 ? 'bg-brand-2' : 'bg-brand')}
                  initial={{ x: 8, width: 0, opacity: 1 }}
                  animate={{ x: i % 2 ? 52 : 72, width: [0, i % 2 ? 11 : 18, 0], opacity: [1, 1, 0] }}
                  transition={{ duration: 0.65, ease: [0.1, 0.75, 0.3, 1] }}
                  onAnimationComplete={i === 0 ? () => clear(item.id) : undefined}
                />
              </span>
            ))}
          </span>
        ))}
      {effect === 'roll' && typeof children === 'string' ? (
        <RollText text={children} on={on && !still} />
      ) : (
        <motion.span
          className={cn('relative inline-flex items-center gap-2 transition-colors duration-200', effect === 'fill' && on && 'text-brand-foreground')}
          style={effect === 'magnet' ? { x: labelX, y: labelY } : undefined}
        >
          {children}
        </motion.span>
      )}
    </MovingButton>
  );
}

export { MotionButton };
export type { MotionButtonProps };
