'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Bag, ChevronDown, Close, Heart, Menu, Search } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

type Fabric = { name: string; town: string; price: number; photo: string };
type Link = { label: string; href: string };

type HeroFabricProps = {
  className?: string;
  /** Fills the width. Five to eight letters fit best. */
  brand?: string;
  text?: string;
  /** Three to six photos. */
  fabrics?: Fabric[];
  links?: Link[];
  /** The list inside the shop menu. */
  shopLinks?: Link[];
  /** The three pictures inside the shop menu. */
  shopPictures?: (Link & { photo: string })[];
  inBag?: number;
  onShop?: (fabric: Fabric) => void;
};

const defaultFabrics: Fabric[] = [
  { name: 'Linen', town: 'Belfast', price: 58, photo: '/media/cloth-linen.webp' },
  { name: 'Raw silk', town: 'Como', price: 140, photo: '/media/cloth-silk.webp' },
  { name: 'Cotton', town: 'Porto', price: 38, photo: '/media/cloth-cotton.webp' },
  { name: 'Wool', town: 'Yorkshire', price: 96, photo: '/media/cloth-wool.webp' },
  { name: 'Denim', town: 'Okayama', price: 72, photo: '/media/cloth-denim.webp' },
];
const defaultLinks = [{ label: 'Fabrics', href: '#fabrics' }, { label: 'Mills', href: '#mills' }, { label: 'Journal', href: '#journal' }];
const defaultShopLinks = [{ label: 'New in', href: '#new' }, { label: 'Dresses', href: '#dresses' }, { label: 'Shirts', href: '#shirts' }, { label: 'Cloth by the yard', href: '#cloth' }];
const defaultShopPictures = [
  { label: 'Linen for summer', href: '#linen', photo: '/media/cloth-linen.webp' },
  { label: 'Wool for winter', href: '#wool', photo: '/media/cloth-wool.webp' },
  { label: 'Denim to keep', href: '#denim', photo: '/media/cloth-denim.webp' },
];

// Bodoni Moda, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Bodoni Moda';font-weight:400 900;font-display:swap;src:url('/media/fonts/bodoni-moda.woff2') format('woff2')}";
const display = 'font-[family-name:Bodoni_Moda,serif] font-medium';
const ease = [0.2, 0.85, 0.2, 1] as const;
const item = 'inline-flex h-[42px] items-center gap-2 rounded-[9px] outline-none transition-colors hover:bg-foreground/7 focus-visible:ring-2 focus-visible:ring-ring';

/** A fashion hero with its own shop header. The photos open as you point at them, or tap them. */
export function HeroFabric({
  className,
  brand = 'Linnea',
  text = 'Cloth from five mill towns. Choose a cloth to see it closer.',
  fabrics = defaultFabrics,
  links = defaultLinks,
  shopLinks = defaultShopLinks,
  shopPictures = defaultShopPictures,
  inBag = 2,
  onShop,
}: HeroFabricProps) {
  const reduce = useReducedMotion();
  const menu = React.useId();
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(Math.min(1, fabrics.length - 1));

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section className={cn('relative flow-root overflow-clip bg-background pb-7 text-foreground', className)}>
      <style href="dropx-bodoni-moda" precedence="default">{font}</style>
      <header className="sticky top-3 z-30 mx-auto mt-3 h-[58px] w-[min(1240px,100%-40px)]" onPointerLeave={(event) => { if (event.pointerType === 'mouse') setOpen(false); }}>
        <div className={cn('overflow-hidden rounded-[14px] border backdrop-blur-lg transition-colors', open ? 'bg-card' : 'bg-card/80')}>
          <div className="flex items-center gap-0.5 px-2 py-[7px] font-medium">
            <button type="button" aria-expanded={open} aria-controls={menu} onClick={() => setOpen(!open)} className={cn(item, 'hidden px-[15px] md:inline-flex', open && 'bg-foreground/7')}>
              Shop <motion.span animate={{ rotate: open ? 180 : 0 }}><ChevronDown size={15} /></motion.span>
            </button>
            <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls={menu} onClick={() => setOpen(!open)} className={cn(item, 'w-[42px] justify-center md:hidden')}>{open ? <Close size={20} /> : <Menu size={20} />}</button>
            {links.map(({ label, href }) => <a key={label} href={href} className={cn(item, 'hidden px-[15px] md:inline-flex')}>{label}</a>)}
            <button type="button" aria-label="Search" className={cn(item, 'ml-auto w-[42px] justify-center')}><Search size={20} /></button>
            <button type="button" aria-label="Saved" className={cn(item, 'hidden w-[42px] justify-center md:inline-flex')}><Heart size={20} /></button>
            <button type="button" aria-label={`Bag, ${inBag} items`} className={cn(item, 'relative w-[42px] justify-center')}>
              <Bag size={20} />
              {inBag > 0 && <span className="absolute top-1 right-0.5 h-[17px] min-w-[17px] rounded-full bg-foreground px-1 text-center text-[11px] leading-[17px] font-semibold text-background tabular-nums">{inBag}</span>}
            </button>
          </div>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div id={menu} className="overflow-hidden" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: reduce ? 0 : 0.5, ease }}>
                <div className="grid gap-3.5 border-t px-4 pt-3 pb-4 md:grid-cols-[200px_repeat(3,1fr)]">
                  <ul>
                    {[...shopLinks, ...links.map((link) => ({ ...link, phone: true }))].map((link) => (
                      <li key={link.label} className={cn('phone' in link && 'md:hidden')}><a href={link.href} className="block rounded-md py-2 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">{link.label}</a></li>
                    ))}
                  </ul>
                  {shopPictures.map(({ label, href, photo }, i) => (
                    <motion.a key={label} href={href} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 0.08 + i * 0.07, duration: 0.5, ease }} className="group relative hidden h-[150px] overflow-hidden rounded-[9px] font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-ring md:block">
                      <img src={photo} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-107" />
                      <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-black/65 px-3.5 pt-8 pb-3">{label}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <h1 aria-label={brand} className={cn('pt-[0.14em] pb-[0.16em] text-center text-[max(84px,min(23.2vw,350px))] leading-[0.74] tracking-[-0.055em] whitespace-nowrap', display)}>
        {[...brand].map((letter, i) => (
          <motion.span key={i} aria-hidden className="inline-block" initial={{ y: '45%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : 1.1, delay: i * 0.055, ease }}>{letter}</motion.span>
        ))}
      </h1>

      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <div className="relative -mt-0.5 flex h-[640px] flex-col gap-2.5 md:-mt-[3.4vw] md:h-[480px] md:flex-row">
          {fabrics.map(({ name, town, price, photo }, i) => {
            const on = i === index;
            return (
              <motion.button
                key={name}
                type="button"
                aria-label={`${name}, $${price} a yard`}
                aria-pressed={on}
                onClick={() => setIndex(i)}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setIndex(i); }}
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: reduce ? 0 : 1.2, delay: 0.25 + i * 0.09, ease }}
                className={cn('relative min-h-0 min-w-0 overflow-hidden rounded-md text-left text-white outline-none transition-[flex] duration-1000 ease-[cubic-bezier(.2,.85,.2,1)] focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset', on ? 'flex-[3.3]' : 'flex-1')}
              >
                <img src={photo} alt="" draggable={false} className={cn('absolute -inset-[4%] h-[108%] w-[108%] max-w-none object-cover transition-transform duration-1000 ease-out', !on && 'scale-112')} />
                <span className={cn('absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-black/60 transition-opacity duration-500', !on && 'opacity-0')} />
                <span className={cn('absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3.5 whitespace-nowrap transition-[opacity,translate] md:inset-x-[22px] md:bottom-5', on ? 'delay-300 duration-700' : 'translate-y-4 opacity-0 duration-300')}>
                  <span><span className={cn('block text-[27px] leading-[1.05] md:text-[34px]', display)}>{name}</span>Made in {town}</span>
                  <span className="text-lg font-medium tabular-nums">${price} a yard</span>
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="flex flex-col items-start justify-between gap-6 pt-[22px] md:flex-row md:items-center">
          <p className="max-w-[52ch] text-lg">{text}</p>
          <button type="button" onClick={() => onShop?.(fabrics[index])} className="h-[50px] shrink-0 rounded-[9px] bg-foreground px-6 font-semibold text-background outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]">Shop {fabrics[index].name.toLowerCase()}</button>
        </div>
      </div>
    </section>
  );
}
