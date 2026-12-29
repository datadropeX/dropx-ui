'use client';

import * as React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'motion/react';

const looks: Record<'below' | 'left' | 'right' | 'depth' | 'open' | 'pop', Variants> = {
  below: { hidden: { opacity: 0, y: 36 }, shown: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -44 }, shown: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 44 }, shown: { opacity: 1, x: 0 } },
  depth: { hidden: { opacity: 0, y: 72, rotateX: 18, scale: 0.94 }, shown: { opacity: 1, y: 0, rotateX: 0, scale: 1 } },
  // Not clipped all the way, or the browser would never call it visible.
  open: { hidden: { opacity: 0, clipPath: 'inset(0% 0% 75% 0%)', y: 28 }, shown: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 } },
  pop: { hidden: { opacity: 0, scale: 0.55 }, shown: { opacity: 1, scale: 1 } },
};

const ease = [0.16, 1, 0.3, 1] as const;

type Tag = 'div' | 'span' | 'p' | 'li' | 'article' | 'section' | 'figure' | 'aside' | 'nav' | 'dl';

type EnterProps = Omit<HTMLMotionProps<'div'>, 'variants' | 'initial' | 'animate' | 'whileInView'> & {
  /** The HTML tag. Default "div". */
  as?: Tag;
  /** Where it comes from. In a tight box with overflow-hidden use a side, so it is not cut off before it starts. depth tips it up from a table, open uncovers it, pop springs it out. Default "below". */
  from?: keyof typeof looks;
  /** Its place in a row of siblings. Each one waits a little longer. */
  index?: number;
  /** Seconds between two siblings. Default 0.07. */
  stagger?: number;
  /** Seconds it takes. Default 0.8. */
  duration?: number;
  /** Seconds before it starts. */
  delay?: number;
  /** Play again each time it comes back on screen. */
  repeat?: boolean;
};

/** Brings any element in when it scrolls into view. Give siblings an index and they follow one another. */
function Enter({ as = 'div', from = 'below', index = 0, stagger = 0.07, duration = 0.8, delay = 0, repeat = false, style, ...props }: EnterProps) {
  const reduce = useReducedMotion();
  const Root = motion[as] as typeof motion.div;
  const wait = delay + index * stagger;
  return (
    <Root
      data-slot="enter"
      variants={looks[from]}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: !repeat, amount: 0.1 }}
      transition={reduce ? { duration: 0 } : from === 'pop' ? { type: 'spring', stiffness: 380, damping: 20, delay: wait } : { duration, delay: wait, ease }}
      style={from === 'depth' ? { transformPerspective: 1400, transformOrigin: '50% 100%', ...style } : style}
      {...props}
    />
  );
}

export { Enter };
export type { EnterProps };
