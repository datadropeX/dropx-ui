'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Minus, Plus } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type MenuItem = { name: string; text: string; price: number; /** Words the filter can look for, like "Vegetarian". */ tags?: string[]; photo?: string };
type MenuPart = { title: string; items: MenuItem[] };

type FoodMenuProps = {
  className?: string;
  title?: string;
  note?: string;
  parts?: MenuPart[];
  filters?: string[];
  onOrder?: (lines: { item: MenuItem; quantity: number }[], total: number) => unknown;
};

const defaultParts: MenuPart[] = [
  { title: 'To share', items: [
    { name: 'Bread from the oven', text: 'Cultured butter, sea salt', price: 6, tags: ['Vegetarian'] },
    { name: 'Charred peppers', text: 'Almonds, sherry vinegar', price: 9, tags: ['Vegetarian', 'Vegan', 'No gluten'] },
    { name: 'White beans', text: 'Rosemary, good oil, lemon', price: 8, tags: ['Vegetarian', 'Vegan', 'No gluten'] },
  ] },
  { title: 'Plates', items: [
    { name: 'Tagliatelle', text: 'Slow tomatoes, basil, aged pecorino', price: 19, tags: ['Vegetarian'], photo: '/media/dish-tagliatelle.webp' },
    { name: 'Sea bass', text: 'Green beans, burnt lemon, herb oil', price: 27, tags: ['No gluten'], photo: '/media/dish-sea-bass.webp' },
    { name: 'Roast squash', text: 'Farro, sage, hazelnuts', price: 17, tags: ['Vegetarian', 'Vegan'] },
  ] },
  { title: 'After', items: [
    { name: 'Chocolate tart', text: 'Raspberries and vanilla cream', price: 11, tags: ['Vegetarian'], photo: '/media/dish-tart.webp' },
    { name: 'Lemon ice', text: 'Made this morning', price: 7, tags: ['Vegetarian', 'Vegan', 'No gluten'] },
  ] },
];

// Young Serif, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Young Serif';font-display:swap;src:url('/media/fonts/young-serif.woff2') format('woff2')}";
const display = 'font-[family-name:Young_Serif,serif] font-normal';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-[#7a2412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#efe3cf]';
const wait = () => new Promise((done) => setTimeout(done, 900));

/** A menu people can order from. Point at a dish and its plate slides in. The filters cross out what someone can't eat. */
export function FoodMenu({
  className,
  title = 'Today, until it runs out',
  note = 'Tell us about allergies. The kitchen reads every note.',
  parts = defaultParts,
  filters = ['Vegetarian', 'Vegan', 'No gluten'],
  onOrder = wait,
}: FoodMenuProps) {
  const reduce = useReducedMotion();
  const all = parts.flatMap((part) => part.items);
  const pictured = all.filter((item) => item.photo);
  const [shown, setShown] = React.useState(pictured[0]?.name);
  const [filter, setFilter] = React.useState('');
  const [order, setOrder] = React.useState<Record<string, number>>({});
  const [state, setState] = React.useState<'open' | 'sending' | 'sent' | 'failed'>('open');
  const plate = pictured.find((item) => item.name === shown) ?? pictured[0];
  const place = pictured.indexOf(plate);
  const lines = all.filter((item) => order[item.name]).map((item) => ({ item, quantity: order[item.name] }));
  const total = lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  function add(item: MenuItem, step: number) {
    setOrder({ ...order, [item.name]: Math.max(0, (order[item.name] ?? 0) + step) });
    if (item.photo) setShown(item.name);
    setState('open');
  }
  async function send() {
    setState('sending');
    try {
      await onOrder(lines, total);
      setState('sent');
      setOrder({});
    } catch {
      setState('failed');
    }
  }

  return (
    <section className={cn('relative bg-[#efe3cf] text-[#2b150c]', className)}>
      <style href="dropx-young-serif" precedence="default">{font}</style>
      <div className="mx-auto grid w-[min(1240px,100%-40px)] gap-x-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]">
        <div className="pt-12 lg:sticky lg:top-0 lg:h-fit lg:pt-20">
          <TextReveal as="h2" variant="mask" className={cn('max-w-[8em] text-[44px] leading-[1.02] tracking-[-0.02em] text-balance lg:text-[68px]', display)}>{title}</TextReveal>
          <div role="group" aria-label="Show dishes that are" className="mt-6 flex flex-wrap gap-2">
            {filters.map((name) => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(filter === name ? '' : name)} className={cn('flex h-11 items-center gap-1.5 rounded-lg border px-4 font-medium transition-colors', filter === name ? 'border-[#2b150c] bg-[#2b150c] text-[#fbf3e4]' : 'border-[#2b150c40] hover:bg-[#2b150c0f]', ring)}>
                {filter === name && <Check size={16} />} {name}
              </button>
            ))}
          </div>
          {plate && (
            <div className="relative mt-8 aspect-square w-full max-w-[500px] max-lg:mx-auto max-lg:w-[min(300px,76vw)]">
              <AnimatePresence initial={false} mode="popLayout" custom={place}>
                <motion.img
                  key={plate.name}
                  src={plate.photo}
                  alt={plate.name}
                  className="absolute inset-0 size-full rounded-full shadow-[0_26px_40px_-14px_#2b150c80]"
                  initial={reduce ? { opacity: 0 } : { x: '-115%', rotate: -200, opacity: 1 }}
                  animate={{ x: 0, rotate: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { scale: 0.86, opacity: 0, transition: { duration: 0.3 } }}
                  transition={{ type: 'spring', stiffness: 70, damping: 16 }}
                />
              </AnimatePresence>
            </div>
          )}
          <p className="mt-7 max-w-[36ch] text-[15px] text-[#2b150cc4] max-lg:hidden">{note}</p>
        </div>

        <div className="pt-10 pb-28 lg:pt-20">
          {parts.map((part) => (
            <section key={part.title} className="mb-12">
              <h3 className={cn('text-[30px] tracking-[-0.01em]', display)}>{part.title}</h3>
              <ul className="mt-2">
                {part.items.map((item, i) => {
                  const quantity = order[item.name] ?? 0;
                  const out = !!filter && !item.tags?.includes(filter);
                  return (
                    <Enter as="li" key={item.name} index={i} className="border-b border-[#2b150c26]" onPointerEnter={() => item.photo && setShown(item.name)}>
                      <div className={cn('flex items-center gap-4 py-4 transition-opacity duration-300', out && 'opacity-35')}>
                        <div className="min-w-0 flex-1">
                          <p className="flex items-baseline gap-3 text-lg font-semibold"><span className={cn('bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-[position:0_58%] bg-no-repeat transition-[background-size] duration-500', out && 'bg-[length:100%_1.5px]')}>{item.name}</span> <span className="ml-auto tabular-nums">${item.price}</span></p>
                          <p className="text-[#2b150cc4]">{item.text}</p>
                        </div>
                        <div className="flex h-11 items-center rounded-lg bg-[#2b150c12]">
                          <AnimatePresence initial={false}>
                            {quantity > 0 && (
                              <motion.span initial={{ width: 0, opacity: 0 }} animate={{ width: 'auto', opacity: 1 }} exit={{ width: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="flex items-center overflow-hidden">
                                <button type="button" aria-label={`One ${item.name} less`} onClick={() => add(item, -1)} className={cn('grid size-11 place-items-center rounded-lg hover:bg-[#2b150c14]', ring, 'focus-visible:ring-inset')}><Minus size={17} /></button>
                                <span className="w-6 text-center font-semibold tabular-nums">{quantity}</span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                          <button type="button" aria-label={`Add ${item.name}`} onClick={() => add(item, 1)} className={cn('grid size-11 place-items-center rounded-lg transition-colors hover:bg-[#2b150c] hover:text-[#fbf3e4]', ring)}><Plus size={18} /></button>
                        </div>
                      </div>
                    </Enter>
                  );
                })}
              </ul>
            </section>
          ))}
          <p className="text-[15px] text-[#2b150cc4] lg:hidden">{note}</p>
        </div>
      </div>

      <AnimatePresence>
        {(count > 0 || state === 'sent') && (
          <div className="pointer-events-none sticky inset-x-0 bottom-4 z-20 mx-auto -mt-20 w-[min(1240px,100%-40px)]">
            <motion.div initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }} className="pointer-events-auto ml-auto flex max-w-[568px] items-center gap-4 rounded-xl bg-[#2b150c] p-2.5 pl-5 text-[#fbf3e4]">
              <p role="status" className="min-w-0 flex-1 truncate">{state === 'sent' ? 'The kitchen has it. About 25 minutes.' : <>{count} {count === 1 ? 'dish' : 'dishes'}, <b className="font-semibold">$<RollingNumber value={total} /></b></>}</p>
              {state === 'sent'
                ? <button type="button" onClick={() => setState('open')} className={cn('h-11 rounded-lg px-4 font-semibold hover:bg-white/10', ring)}>Close</button>
                : <button type="button" disabled={state === 'sending'} onClick={send} className={cn('h-11 rounded-lg bg-[#f2683c] px-5 font-semibold whitespace-nowrap text-[#2b0d04] transition-transform enabled:active:scale-[0.98]', ring)}>{{ open: 'Send to the kitchen', sending: 'Sending', failed: 'Try again' }[state]}</button>}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
