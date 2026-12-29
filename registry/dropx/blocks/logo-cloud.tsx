import * as React from 'react';
import { ArrowUpRight, Bag, CategoryFashion, CategoryHome, FreshProduce, Gift, Store, StoreLocator, Warehouse, type DropXIcon } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Customer = { name: string; icon: DropXIcon; href: string };

type LogoCloudProps = { className?: string; text?: string; customers?: Customer[] };

const defaultCustomers: Customer[] = [
  { name: 'Calmly', icon: CategoryFashion, href: '#' },
  { name: 'Tara Home', icon: CategoryHome, href: '#' },
  { name: 'Sprout Organic', icon: FreshProduce, href: '#' },
  { name: 'Mellow Bags', icon: Bag, href: '#' },
  { name: 'Giftwell', icon: Gift, href: '#' },
  { name: 'Rivermart', icon: Store, href: '#' },
  { name: 'Depot 12', icon: Warehouse, href: '#' },
  { name: 'Corner Goods', icon: StoreLocator, href: '#' },
];

/** Customer names on a quiet grid. Each one opens its story. */
export function LogoCloud({ className, text = '2,400 shops run on Shopfront, from one-person pages to chains with twelve branches.', customers = defaultCustomers }: LogoCloudProps) {
  return (
    <section className={cn('bg-background px-6 py-16', className)}>
      <div className="mx-auto max-w-6xl">
        <TextReveal className="max-w-xl text-xl font-medium tracking-tight text-balance">{text}</TextReveal>
        <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-4">
          {customers.map(({ name, icon: Icon, href }, i) => (
            <li key={name}>
              <a href={href} className="group relative flex h-full min-h-24 items-center justify-center gap-2.5 bg-card px-4 py-7 font-semibold tracking-tight text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
                <Enter as="span" index={i} delay={0.15} className="flex items-center gap-2.5"><Icon size={22} variant="solid" className="transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" /> {name}</Enter>
                <ArrowUpRight size={15} className="absolute top-3 right-3 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
