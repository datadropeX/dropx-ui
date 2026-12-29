'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bag, BagAdd, CashOnDelivery, DeliveryTruck, Heart, ReturnBox, SizeGuide, Star, WeightScale, type DropXIcon } from 'dropx-icons/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/dropx/ui/accordion';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { Button } from '@/registry/dropx/ui/button';
import { NumberInput } from '@/registry/dropx/ui/number-input';
import { RadioChip, RadioGroup, RadioSwatch } from '@/registry/dropx/ui/radio-group';
import { Enter } from '@/registry/dropx/ui/enter';
import { cn } from '@/registry/dropx/lib/utils';

type ProductDetailProps = {
  className?: string;
  name?: string;
  price?: number;
  was?: number;
  rating?: number;
  reviews?: number;
  text?: string;
  /** Photos. The views below show when there are none. */
  images?: { src: string; alt: string }[];
  colours?: { name: string; value: string }[];
  sizes?: { name: string; soldOut?: boolean }[];
  details?: { title: string; text: string }[];
  /** Add to the cart here. Throw to show the error state. */
  onAdd?: (choice: { colour: string; size: string; quantity: number }) => unknown;
};

const views: { label: string; icon: DropXIcon }[] = [{ label: 'Front', icon: Bag }, { label: 'Size', icon: SizeGuide }, { label: 'Weight', icon: WeightScale }];

const promises: [DropXIcon, string, string][] = [
  [DeliveryTruck, 'At your door tomorrow', 'Inside the city, when you order before 6 PM'],
  [CashOnDelivery, 'Pay when it arrives', 'Cash, card or phone at the door'],
  [ReturnBox, '7 days to send it back', 'We collect it from your home'],
];

const defaultDetails = [
  { title: 'Material and care', text: '16 oz cotton canvas with leather handles. Wash it cold and let it dry in the shade.' },
  { title: 'Size and weight', text: 'Medium is 38 × 34 × 12 cm and fits a 14 inch laptop. It weighs 480 grams.' },
  { title: 'Who makes it', text: 'Sewn by a team of eleven in Porto. Each bag has the maker’s name inside.' },
];

const wait = () => new Promise((done) => setTimeout(done, 900));

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums">${amount.toLocaleString('en-US')}</span>;
}

/** One product: pictures, colour, size, quantity, and the delivery facts people look for before they buy. */
export function ProductDetail({
  className,
  name = 'Canvas tote',
  price = 38,
  was = 46,
  rating = 4.9,
  reviews = 212,
  text = 'A roomy everyday bag that keeps its shape. It has one inside pocket for keys and a phone, and handles long enough for the shoulder.',
  images = [],
  colours = [{ name: 'Sand', value: '#d8c7a6' }, { name: 'Ink', value: '#23262f' }, { name: 'Moss', value: '#6c7a52' }],
  sizes = [{ name: 'Small' }, { name: 'Medium' }, { name: 'Large', soldOut: true }],
  details = defaultDetails,
  onAdd = wait,
}: ProductDetailProps) {
  const [view, setView] = React.useState(0);
  const [colour, setColour] = React.useState(colours[0].name);
  const [size, setSize] = React.useState((sizes.find((item) => !item.soldOut) ?? sizes[0]).name);
  const [quantity, setQuantity] = React.useState(1);
  const [saved, setSaved] = React.useState(false);
  const tint = colours.find((item) => item.name === colour)?.value;
  const pictures = images.length ? images.map((image) => ({ label: image.alt, src: image.src, icon: Bag })) : views.map((item) => ({ ...item, src: '' }));
  const { icon: Main, src, label } = pictures[view];

  return (
    <section className={cn('bg-background px-4 py-10 sm:px-6 sm:py-14', className)}>
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="grid content-start gap-3 sm:grid-cols-[76px_1fr]">
          <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
            {pictures.map(({ label: name, src: thumb, icon: Icon }, i) => (
              <button key={name} type="button" aria-label={`Show ${name}`} aria-pressed={view === i} onClick={() => setView(i)} className={cn('grid size-19 place-items-center overflow-hidden rounded-xl bg-muted outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring', view === i && 'shadow-[inset_0_0_0_2px_var(--foreground)]')}>
                {thumb ? <img src={thumb} alt="" className="size-full object-cover" /> : <Icon size={28} strokeWidth={1.2} />}
              </button>
            ))}
          </div>
          <Enter from="open" duration={1.1} className="relative order-1 grid aspect-square place-items-center overflow-hidden rounded-3xl bg-muted sm:order-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={view} className="grid size-full place-items-center" initial={{ opacity: 0, scale: 0.8, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 1.08 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
                {src ? <img src={src} alt={label} className="size-full object-cover" /> : <Main size={240} strokeWidth={0.7} variant="duotone" secondaryColor={tint} title={`${name}, ${colour}`} />}
              </motion.div>
            </AnimatePresence>
          </Enter>
        </div>

        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{name}</h1>
            <Button variant="outline" size="icon" aria-label="Save for later" aria-pressed={saved} onClick={() => setSaved(!saved)} className={cn(saved && 'text-destructive')}><Heart variant={saved ? 'solid' : 'outline'} /></Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
            <p className="text-xl font-semibold"><Money amount={price} /> {was > price && <s className="ml-1 text-base font-normal text-muted-foreground"><Money amount={was} /></s>}</p>
            <a href="#reviews" className="flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"><Star size={15} variant="solid" /> {rating} from {reviews} reviews</a>
          </div>
          <p className="mt-5 leading-relaxed text-muted-foreground">{text}</p>

          <p id="detail-colour" className="mt-7 text-sm"><span className="font-medium">Colour</span> <span className="text-muted-foreground">{colour}</span></p>
          <RadioGroup aria-labelledby="detail-colour" value={colour} onValueChange={setColour} className="mt-3 flex gap-4">{colours.map((item) => <RadioSwatch key={item.name} value={item.name} color={item.value} aria-label={item.name} />)}</RadioGroup>
          <p id="detail-size" className="mt-6 text-sm font-medium">Size</p>
          <RadioGroup aria-labelledby="detail-size" value={size} onValueChange={setSize} className="mt-3 flex flex-wrap gap-2">{sizes.map((item) => <RadioChip key={item.name} value={item.name} disabled={item.soldOut}>{item.name}</RadioChip>)}</RadioGroup>

          <div className="mt-7 flex gap-3">
            <NumberInput size="lg" aria-label="Quantity" min={1} max={10} value={quantity} onValueChange={setQuantity} className="w-40 shrink-0" />
            <ActionButton size="lg" className="flex-1" action={() => onAdd({ colour, size, quantity })} pendingText="Adding" successText="In your cart" errorText="Try again"><BagAdd /> Add to cart</ActionButton>
          </div>

          <ul className="mt-8 grid gap-4 rounded-2xl bg-muted p-5">
            {promises.map(([Icon, title, note], i) => <Enter as="li" key={title} from="left" index={i} className="flex gap-3.5"><Icon size={21} className="mt-0.5 shrink-0" /><span><span className="block font-medium">{title}</span><span className="text-sm text-muted-foreground">{note}</span></span></Enter>)}
          </ul>
          <Accordion type="single" collapsible className="mt-4">
            {details.map((item) => <AccordionItem key={item.title} value={item.title}><AccordionTrigger>{item.title}</AccordionTrigger><AccordionContent>{item.text}</AccordionContent></AccordionItem>)}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
