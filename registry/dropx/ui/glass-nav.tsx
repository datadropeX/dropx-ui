'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

type GlassNavProps = Omit<React.ComponentProps<'header'>, 'children'> & {
  /** Your name or logo. */
  brand: React.ReactNode;
  /** Where the name leads. Default "/". */
  brandHref?: string;
  links?: { label: string; href: string }[];
  /** The button at the end. */
  action?: { label: string; href: string };
  brandClassName?: string;
};

/**
 * A site header that floats over the page as glass, with a menu that opens on phones.
 * Its colours are --nav, --nav-open, --nav-line, --nav-hover, --nav-button and --nav-ink. Set them on it or on a parent.
 */
function GlassNav({ brand, brandHref = '/', links = [], action, brandClassName, className, ...props }: GlassNavProps) {
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();
  const id = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-current';
  return (
    <header data-slot="glass-nav" className={cn('sticky top-3.5 z-30 mx-auto h-[60px] w-[min(1240px,100%-40px)]', className)} {...props}>
      <div className={cn('overflow-hidden rounded-xl border border-(--nav-line,var(--dx-glass-border)) backdrop-blur-lg transition-colors duration-300', open ? 'bg-(--nav-open,var(--card))' : 'bg-(--nav,var(--dx-glass))')}>
        <div className="flex h-[58px] items-center gap-0.5 pr-[7px] pl-[18px]">
          <a href={brandHref} className={cn('mr-auto rounded-md text-xl font-semibold tracking-tight', ring, brandClassName)}>{brand}</a>
          <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
            {links.map(({ label, href }) => (
              <a key={label} href={href} className={cn('rounded-lg px-3.5 py-2.5 font-medium transition-colors hover:bg-(--nav-hover,var(--muted))', ring)}>{label}</a>
            ))}
          </nav>
          {action && <a href={action.href} className={cn('ml-1 inline-flex h-11 items-center rounded-lg bg-(--nav-button,var(--primary)) px-5 font-semibold whitespace-nowrap text-(--nav-ink,var(--primary-foreground)) transition-transform active:scale-[0.97]', ring)}>{action.label}</a>}
          {links.length > 0 && (
            <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className={cn('ml-1 grid size-11 place-content-center gap-1.5 rounded-lg md:hidden', ring)}>
              <motion.span className="block h-[1.6px] w-5 bg-current" animate={open ? { y: 3.8, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className="block h-[1.6px] w-5 bg-current" animate={open ? { y: -3.8, rotate: -45 } : { y: 0, rotate: 0 }} />
            </button>
          )}
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.nav id={id} aria-label="Phone menu" className="overflow-hidden md:hidden" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: reduce ? 0 : 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
              <div className="px-[18px] pt-1 pb-3">
                {links.map(({ label, href }) => (
                  <a key={label} href={href} onClick={() => setOpen(false)} className={cn('block rounded-md py-3 text-lg font-medium', ring)}>{label}</a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export { GlassNav };
export type { GlassNavProps };
