'use client';

import * as React from 'react';
import { animate, motion, useInView, useMotionValue, useTransform } from 'motion/react';

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to a number when it scrolls into view. Text that is not a number shows as is. */
export function CountUp({ value }: { value: string }) {
  const n = Number(value);
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => Math.round(v).toString());
  React.useEffect(() => {
    if (inView && !Number.isNaN(n)) animate(mv, n, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
  }, [inView, n, mv]);
  if (Number.isNaN(n)) return <span>{value}</span>;
  return <motion.span ref={ref}>{text}</motion.span>;
}
