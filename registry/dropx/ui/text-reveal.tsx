'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

const looks: Record<'rise' | 'blur' | 'mask' | 'flip' | 'fade', Variants> = {
  rise: { hidden: { opacity: 0, y: '0.6em' }, shown: { opacity: 1, y: 0 } },
  blur: { hidden: { opacity: 0, filter: 'blur(12px)', y: '0.2em' }, shown: { opacity: 1, filter: 'blur(0px)', y: 0 } },
  mask: { hidden: { y: '115%' }, shown: { y: 0 } },
  flip: { hidden: { opacity: 0, rotateX: -90, y: '0.4em' }, shown: { opacity: 1, rotateX: 0, y: 0 } },
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
};

type Tag = 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'div' | 'blockquote';

type TextRevealProps = Omit<React.ComponentProps<'p'>, 'children' | 'ref'> & {
  /** The text. Plain words only. */
  children: string;
  /** The HTML tag. Default "p". */
  as?: Tag;
  variant?: keyof typeof looks;
  /** Move whole words or single letters. Joined scripts such as Bangla always move by word. */
  by?: 'word' | 'letter';
  /** view starts when the text is on screen, load starts at once, scroll lights the words as the page moves. */
  trigger?: 'view' | 'load' | 'scroll';
  /** Words to paint in the brand gradient, as they appear in the text. */
  highlight?: string;
  /** Seconds between two pieces. Default 0.06 for words, 0.025 for letters. */
  stagger?: number;
  /** Seconds one piece takes. Default 0.6. */
  duration?: number;
  /** Seconds before the first piece. */
  delay?: number;
  /** Play again each time the text comes back on screen. */
  repeat?: boolean;
};

/** Letters that stand alone, so a word can be cut into them. Bangla, Arabic and Hindi letters join up. */
const separable = /^[ -ɏͰ-ϿЀ-ӿ‐-‧₠-⃏]+$/;
const bare = (word: string) => word.toLowerCase().replace(/[.,!?;:।"'“”‘’()]/g, '');

/** Finds where the highlighted words sit, so "new" does not light up in every place. */
function findHighlight(words: string[], highlight?: string) {
  const wanted = highlight?.trim().split(/\s+/).map(bare) ?? [];
  if (!wanted.length) return [-1, -1];
  const start = words.findIndex((_, i) => wanted.every((word, j) => bare(words[i + j] ?? '') === word));
  return [start, start < 0 ? -1 : start + wanted.length];
}

const litClass = 'dx-brand-gradient -mb-[0.15em] bg-clip-text pb-[0.15em] text-transparent';

/** Cuts one gradient over many pieces: place 0 to 1 is where the piece starts, share is its part of the whole. */
function litStyle(place: number, share: number): React.CSSProperties {
  return share >= 1 ? {} : { backgroundSize: `${100 / share}% 100%`, backgroundPosition: `${(place / (1 - share)) * 100}% 0` };
}

type Lit = { place: number; share: number } | null;

function ScrollWord({ progress, range, lit, children }: { progress: MotionValue<number>; range: [number, number]; lit: Lit; children: string }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span className={cn('inline-block', lit && litClass)} style={{ ...(lit && litStyle(lit.place, lit.share)), opacity }}>{children}</motion.span>;
}

/** Text that arrives piece by piece. Screen readers get the whole sentence at once. */
function TextReveal({ children, as = 'p', variant = 'rise', by = 'word', trigger = 'view', highlight, stagger, duration = 0.6, delay = 0, repeat = false, className, ...props }: TextRevealProps) {
  const reduce = useReducedMotion();
  const root = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start 0.85', 'end 0.45'] });
  const words = children.trim().split(/\s+/);
  const [from, to] = findHighlight(words, highlight);
  const step = stagger ?? (by === 'letter' ? 0.025 : 0.06);
  const Root = motion[as] as typeof motion.p;
  let index = 0;

  const piece = (text: string, key: React.Key, lit: Lit) => {
    const order = index++;
    const moving = (
      <motion.span
        className={cn('inline-block', lit && litClass, variant === 'flip' && 'origin-bottom')}
        style={lit ? litStyle(lit.place, lit.share) : undefined}
        variants={looks[variant]}
        transition={reduce ? { duration: 0 } : { duration, delay: delay + order * step, ease: [0.2, 0.9, 0.3, 1] }}
      >
        {text}
      </motion.span>
    );
    return variant === 'mask' ? (
      <span key={key} className="-my-[0.2em] inline-block overflow-hidden py-[0.2em] align-bottom">{moving}</span>
    ) : (
      <React.Fragment key={key}>{moving}</React.Fragment>
    );
  };

  return (
    <Root
      ref={root as React.Ref<HTMLParagraphElement>}
      data-slot="text-reveal"
      className={cn('relative', variant === 'flip' && '[perspective:800px]', className)}
      {...(trigger === 'scroll' ? {} : { initial: 'hidden', ...(trigger === 'load' ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: !repeat, amount: 0.4 } }) })}
      {...(props as React.ComponentProps<typeof motion.p>)}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        {words.map((word, i) => {
          const share = 1 / (to - from);
          const lit: Lit = i >= from && i < to ? { place: (i - from) * share, share } : null;
          return (
            <React.Fragment key={i}>
              {trigger === 'scroll' ? (
                <ScrollWord progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} lit={lit}>{word}</ScrollWord>
              ) : by === 'letter' && separable.test(word) ? (
                <span className="inline-block whitespace-nowrap">{[...word].map((letter, j) => piece(letter, j, lit && { place: lit.place + (j / word.length) * share, share: share / word.length }))}</span>
              ) : (
                piece(word, 'word', lit)
              )}
              {i < words.length - 1 && ' '}
            </React.Fragment>
          );
        })}
      </span>
    </Root>
  );
}

export { TextReveal };
