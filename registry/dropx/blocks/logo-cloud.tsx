import * as React from 'react';
import { ArrowUpRight, Bag, CategoryFashion, CategoryHome, FreshProduce, Gift, Store, StoreLocator, Warehouse, type DropXIcon } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

type Customer = { name: string; icon: DropXIcon; href: string };

type LogoCloudProps = { className?: string; text?: string; customers?: Customer[] };

const defaultCustomers: Customer[] = [
  { name: 'Kolmi', icon: CategoryFashion, href: '#' },
  { name: 'Tara Home', icon: CategoryHome, href: '#' },
  { name: 'Sabuj Organic', icon: FreshProduce, href: '#' },
  { name: 'Megh Bags', icon: Bag, href: '#' },
  { name: 'Upohar', icon: Gift, href: '#' },
  { name: 'Nodi Mart', icon: Store, href: '#' },
  { name: 'Godown 12', icon: Warehouse, href: '#' },
  { name: 'Mor Bazar', icon: StoreLocator, href: '#' },
];

/** Customer names on a quiet grid. Each one opens its story. */
export function LogoCloud({ className, text = '2,400 shops run on Shopfront, from one-person pages to chains with twelve branches.', customers = defaultCustomers }: LogoCloudProps) {
  return (
    <section className={cn('bg-background px-6 py-16', className)}>
      <div className="mx-auto max-w-6xl">
        <p className="max-w-xl text-xl font-medium tracking-tight text-balance">{text}</p>
        <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-4">
          {customers.map(({ name, icon: Icon, href }) => (
            <li key={name}>
              <a href={href} className="group relative flex h-full min-h-24 items-center justify-center gap-2.5 bg-card px-4 py-7 font-semibold tracking-tight text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
                <Icon size={22} variant="solid" /> {name}
                <ArrowUpRight size={15} className="absolute top-3 right-3 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
