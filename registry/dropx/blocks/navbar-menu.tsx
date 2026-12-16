'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight, ChartLine, ChevronDown, Close, DeliveryTruck, Inventory, Menu, MobilePayment, OrderList, PointOfSale, Store, type DropXIcon,
} from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { cn } from '@/registry/dropx/lib/utils';

type Product = { title: string; text: string; icon: DropXIcon; href: string };

type NavbarMenuProps = {
  className?: string;
  brand?: string;
  products?: Product[];
  links?: { label: string; href: string }[];
  /** Starts with the product menu open. */
  defaultOpen?: boolean;
};

const defaultProducts: Product[] = [
  { title: 'Orders', text: 'Every sale from Facebook, web and counter', icon: OrderList, href: '#orders' },
  { title: 'Payments', text: 'bKash, Nagad, cards and cash', icon: MobilePayment, href: '#payments' },
  { title: 'Delivery', text: 'Book couriers and print labels', icon: DeliveryTruck, href: '#delivery' },
  { title: 'Stock', text: 'Know what runs out this week', icon: Inventory, href: '#stock' },
  { title: 'Point of sale', text: 'Sell at the counter, online or not', icon: PointOfSale, href: '#pos' },
  { title: 'Reports', text: 'Profit by product, day and branch', icon: ChartLine, href: '#reports' },
];

const defaultLinks = [
  { label: 'Pricing', href: '#pricing' },
  { label: 'Customers', href: '#customers' },
  { label: 'Help', href: '#help' },
];

function ProductLinks({ products, onPick }: { products: Product[]; onPick: () => void }) {
  return products.map(({ title, text, icon: Icon, href }) => (
    <a key={title} href={href} onClick={onPick} className="group/item flex items-start gap-3 rounded-xl p-3 outline-none transition-colors hover:bg-muted focus-visible:bg-muted">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg border bg-card transition-colors group-hover/item:border-foreground/20"><Icon size={20} /></span>
      <span>
        <span className="block text-sm font-medium">{title}</span>
        <span className="mt-0.5 block text-sm text-muted-foreground">{text}</span>
      </span>
    </a>
  ));
}

/** A site header with a product menu on wide screens and a full menu on phones. */
export function NavbarMenu({ className, brand = 'Shopfront', products = defaultProducts, links = defaultLinks, defaultOpen = false }: NavbarMenuProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const [phone, setPhone] = React.useState(false);
  const root = React.useRef<HTMLElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <header ref={root} className={cn('sticky top-0 z-40 border-b bg-background', className)}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
        <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Store size={18} /></span>
          {brand}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium md:flex">
          <button
            ref={trigger}
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={cn('flex items-center gap-1.5 rounded-lg px-3 py-2 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring', open && 'bg-muted')}
          >
            Products <ChevronDown size={15} className={cn('transition-transform duration-200', open && 'rotate-180')} />
          </button>
          {links.map((link) => (
            <a key={link.label} href={link.href} className="rounded-lg px-3 py-2 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">{link.label}</a>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm">Sign in</Button>
          <Button size="sm">Start free</Button>
        </div>
        <Button variant="ghost" size="icon" className="-mr-2 ml-auto md:hidden" aria-label={phone ? 'Close menu' : 'Open menu'} aria-expanded={phone} onClick={() => setPhone(!phone)}>
          {phone ? <Close /> : <Menu />}
        </Button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-x-0 top-full hidden border-y bg-background shadow-[0_24px_40px_-24px_rgb(13_14_17/0.2)] md:block"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <div className="mx-auto grid max-w-6xl gap-8 px-6 py-6 lg:grid-cols-[1fr_280px]">
              <div className="-mx-3 grid grid-cols-2 gap-1 lg:grid-cols-3"><ProductLinks products={products} onPick={() => setOpen(false)} /></div>
              <a href="#switch" className="group flex flex-col justify-between gap-6 rounded-2xl bg-muted p-5">
                <span>
                  <span className="block font-medium">Moving from a notebook?</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Send us a photo of it. We type in your products for you.</span>
                </span>
                <span className="flex items-center gap-1.5 text-sm font-medium">See how it works <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phone && (
          <motion.div className="absolute inset-x-0 top-full overflow-hidden border-b bg-background md:hidden" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.26, ease: [0.2, 0.9, 0.3, 1] }}>
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto px-6 pt-3 pb-6">
              <div className="-mx-3"><ProductLinks products={products} onPick={() => setPhone(false)} /></div>
              <div className="mt-3 grid border-t pt-3">
                {links.map((link) => <a key={link.label} href={link.href} onClick={() => setPhone(false)} className="py-2.5 font-medium">{link.label}</a>)}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2"><Button variant="outline">Sign in</Button><Button>Start free</Button></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
