'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bag, BagAdd, CategoryBeauty, CategoryElectronics, CategoryFashion, CategoryHome, Cart, Check, Gift, GroceryBasket, Heart, Star, TakaSign, type DropXIcon } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/registry/dropx/ui/select';
import { cn } from '@/registry/dropx/lib/utils';

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  was?: number;
  rating: number;
  stock: number;
  /** A photo. The icon shows when there is none. */
  image?: string;
  icon: DropXIcon;
};

type ProductGridProps = { className?: string; title?: string; products?: Product[]; onAdd?: (product: Product) => void };

const defaultProducts: Product[] = [
  { id: 'tote', name: 'Canvas tote', category: 'Bags', price: 950, rating: 4.9, stock: 3, icon: Bag },
  { id: 'shirt', name: 'Linen shirt', category: 'Clothes', price: 1850, was: 2200, rating: 4.8, stock: 24, icon: CategoryFashion },
  { id: 'lamp', name: 'Desk lamp', category: 'Home', price: 2400, rating: 4.7, stock: 11, icon: CategoryElectronics },
  { id: 'balm', name: 'Lip balm set', category: 'Beauty', price: 480, rating: 4.6, stock: 40, icon: CategoryBeauty },
  { id: 'basket', name: 'Cane basket', category: 'Home', price: 1250, rating: 4.9, stock: 0, icon: GroceryBasket },
  { id: 'frame', name: 'Wall frame', category: 'Home', price: 780, rating: 4.5, stock: 16, icon: CategoryHome },
  { id: 'box', name: 'Gift box', category: 'Gifts', price: 1600, was: 1900, rating: 4.8, stock: 9, icon: Gift },
  { id: 'day', name: 'Day bag', category: 'Bags', price: 2950, rating: 4.7, stock: 7, icon: Bag },
];

const sorts = {
  popular: { label: 'Most popular', compare: (a: Product, b: Product) => b.rating - a.rating },
  low: { label: 'Price, low first', compare: (a: Product, b: Product) => a.price - b.price },
  high: { label: 'Price, high first', compare: (a: Product, b: Product) => b.price - a.price },
};

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums"><TakaSign className="mx-[-0.1em] inline size-[1.1em] align-[-0.2em]" strokeWidth={2} />{amount.toLocaleString('en-IN')}</span>;
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  const [added, setAdded] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const { name, price, was, rating, stock, image, icon: Icon } = product;

  React.useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <motion.article layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="group min-w-0">
      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl bg-muted">
        {image ? (
          <img src={image} alt={name} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <Icon size={96} strokeWidth={0.9} variant="duotone" secondaryOpacity={0.14} className={cn('transition-transform duration-500 group-hover:scale-105', !stock && 'opacity-40')} />
        )}
        {(was || stock < 5) && (
          <Badge variant="outline" className="absolute top-3 left-3 shadow-none">{!stock ? 'Sold out' : stock < 5 ? `${stock} left` : `${Math.round((1 - price / was!) * 100)}% off`}</Badge>
        )}
        <button type="button" aria-pressed={saved} aria-label={`Save ${name}`} onClick={() => setSaved(!saved)} className={cn('absolute top-2 right-2 grid size-9 place-items-center rounded-full outline-none transition-[background-color,scale] hover:bg-card active:scale-90 focus-visible:ring-2 focus-visible:ring-ring', saved && 'text-destructive')}>
          <Heart size={19} variant={saved ? 'solid' : 'outline'} />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-medium">{name}</h3>
          <p className="mt-0.5 text-sm"><span className="font-semibold"><Money amount={price} /></span> {was && <s className="ml-1 text-muted-foreground"><Money amount={was} /></s>}</p>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><Star size={13} variant="solid" /> {rating}</p>
        </div>
        <Button size="icon" variant="outline" disabled={!stock} aria-label={`Add ${name} to cart`} onClick={() => { setAdded(true); onAdd(); }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={String(added)} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.14 }}>{added ? <Check strokeWidth={2.5} /> : <BagAdd />}</motion.span>
          </AnimatePresence>
        </Button>
      </div>
    </motion.article>
  );
}

/** A product page with categories, sorting, saved items and a cart counter that work. */
export function ProductGrid({ className, title = 'New this week', products = defaultProducts, onAdd }: ProductGridProps) {
  const [category, setCategory] = React.useState('All');
  const [sort, setSort] = React.useState<keyof typeof sorts>('popular');
  const [count, setCount] = React.useState(0);
  const categories = ['All', ...new Set(products.map((product) => product.category))];
  const shown = products.filter((product) => category === 'All' || product.category === category).sort((a, b) => Number(!a.stock) - Number(!b.stock) || sorts[sort].compare(a, b));

  return (
    <section className={cn('bg-background px-4 py-14 sm:px-6 sm:py-16', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          <Button variant="outline" aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}><Cart /> Cart <span key={count} className="animate-dx-float-in tabular-nums">{count}</span></Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b">
          <div role="group" aria-label="Category" className="-mb-px flex gap-5 overflow-x-auto [scrollbar-width:none]">
            {categories.map((name) => (
              <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className={cn('shrink-0 border-b-2 py-3 text-[15px] outline-none transition-colors focus-visible:text-brand', category === name ? 'border-foreground font-medium' : 'border-transparent text-muted-foreground hover:text-foreground')}>{name}</button>
            ))}
          </div>
          <Select value={sort} onValueChange={(value) => setSort(value as keyof typeof sorts)}>
            <SelectTrigger variant="ghost" size="sm" aria-label="Sort" className="mb-1.5 w-auto"><SelectValue /></SelectTrigger>
            <SelectContent>{Object.entries(sorts).map(([value, { label }]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <p role="status" className="sr-only">{shown.length} products</p>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((product) => <ProductCard key={product.id} product={product} onAdd={() => { setCount((n) => n + 1); onAdd?.(product); }} />)}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
