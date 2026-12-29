'use client';

import * as React from 'react';
import { motion, useAnimationFrame, useInView, useReducedMotion } from 'motion/react';
import { Check, DeliveryBike } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type StockItem = { name: string; photo: string; left: number; full: number };

type ShopBentoProps = {
  className?: string;
  title?: string;
  stock?: StockItem[];
  /** Seven days, Monday first. */
  sales?: { day: string; amount: number }[];
  chat?: { question: string; answer: string; items: number; total: number; photo: string; alt: string };
  /** Two photos of the same mood, one by day and one by night. */
  photos?: { day: string; night: string };
  /** Hours on a 24 hour clock. */
  opens?: number;
  closes?: number;
};

const defaultStock: StockItem[] = [
  { name: 'Linen shirt', photo: '/media/cloth-linen.webp', left: 18, full: 40 },
  { name: 'Denim jacket', photo: '/media/cloth-denim.webp', left: 9, full: 40 },
  { name: 'Silk scarf', photo: '/media/cloth-silk.webp', left: 31, full: 40 },
];
const defaultSales = [
  { day: 'Monday', amount: 1840 }, { day: 'Tuesday', amount: 1410 }, { day: 'Wednesday', amount: 1625 }, { day: 'Thursday', amount: 1190 },
  { day: 'Friday', amount: 2070 }, { day: 'Saturday', amount: 2960 }, { day: 'Sunday', amount: 2480 },
];
const defaultChat = { question: 'Two blue shirts, size M?', answer: 'Yes, both in stock', items: 2, total: 126, photo: '/media/chat-shirt.webp', alt: 'Two folded blue shirts' };
const defaultPhotos = { day: '/media/harbor.webp', night: '/media/hills-sky.webp' };

const card = 'relative isolate flex min-h-[350px] flex-col overflow-hidden rounded-[20px] bg-[#f6f6f9] lg:h-[356px] dark:bg-[#14151b]';
const panel = 'rounded-[14px] border bg-card';
const purple = 'bg-linear-to-r from-brand to-brand-2';

function Head({ title, text, className }: { title: string; text?: string; className?: string }) {
  return (
    <div className={cn('relative z-10 px-6 pt-6', className)}>
      <h3 className="text-[19px] leading-tight font-semibold tracking-[-0.025em]">{title}</h3>
      {text && <p className="mt-1 max-w-[36ch] text-muted-foreground">{text}</p>}
    </div>
  );
}

const road = 'M128 315C190 306 250 330 311 317C302 279 302 239 298 206C350 194 400 198 461 205C464 184 468 164 468 144';

/** A rider who follows the road, with the minutes left. */
function RouteCard() {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  const line = React.useRef<SVGPathElement>(null);
  const rider = React.useRef<SVGGElement>(null);
  const dial = React.useRef<SVGCircleElement>(null);
  const seen = useInView(root);
  const [minutes, setMinutes] = React.useState(6);

  const place = React.useCallback((part: number) => {
    if (!line.current) return;
    const length = line.current.getTotalLength();
    const { x, y } = line.current.getPointAtLength(length * part);
    line.current.style.strokeDasharray = `${length}`;
    line.current.style.strokeDashoffset = `${length * (1 - part)}`;
    rider.current?.setAttribute('transform', `translate(${x} ${y})`);
    if (dial.current) dial.current.style.strokeDashoffset = `${1 - part}`;
    setMinutes(part > 0.985 ? 0 : Math.max(1, Math.ceil(12 * (1 - part))));
  }, []);

  React.useEffect(() => { if (reduce) place(0.55); }, [place, reduce]);
  useAnimationFrame((time) => { if (seen && !reduce) place(Math.min(1, (time % 16000) / 13500)); });

  return (
    <>
      <svg data-chart viewBox="0 0 720 356" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 -z-10 size-full">
        <defs><linearGradient id={uid} x1="110" y1="280" x2="610" y2="110" gradientUnits="userSpaceOnUse"><stop stopColor="var(--brand)" /><stop offset="1" stopColor="var(--brand-2)" /></linearGradient></defs>
        <g fill="none" className="stroke-white dark:stroke-[#262834]">
          <path strokeWidth="9" d="M-20 290C140 270 210 300 340 270S560 190 760 210M-20 190C120 200 250 150 400 170S620 110 760 90M90 -10C100 120 60 240 90 370M250 -10C240 130 290 230 270 370M430 -10C440 100 400 240 440 370M610 -10C590 120 640 240 600 370" />
          <path strokeWidth="4" d="M170 -10C180 120 150 250 180 370M340 -10C330 120 360 260 350 370M520 -10C530 110 500 250 530 370M680 -10C690 120 670 240 690 370M-20 240C200 230 420 240 760 150M-20 335C240 330 460 320 760 280" />
        </g>
        <g fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d={road} stroke="var(--brand)" strokeOpacity=".22" />
          <path ref={line} d={road} stroke={`url(#${uid})`} />
        </g>
        <circle cx="128" cy="315" r="6" fill="var(--card)" stroke="var(--brand)" strokeWidth="4" />
        <path d="M468 152C454 136 448 128 448 118a20 20 0 0 1 40 0C488 128 482 136 468 152Z" fill="var(--brand-2)" />
        <circle cx="468" cy="118" r="7" fill="#fff" />
        <g ref={rider}><circle r="13" fill="var(--card)" stroke="var(--border)" /><circle r="7" fill="var(--brand)" /></g>
      </svg>
      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(#f6f6f9_24%,transparent_48%)] dark:bg-[linear-gradient(#14151b_24%,transparent_48%)]" />
      <Head title="Watch the rider turn the corner" text="The customer sees the same map." />
      <div ref={root} className={cn(panel, 'absolute right-[18px] bottom-[18px] flex items-center gap-3 py-3 pr-4 pl-3')}>
        <span className="relative grid size-[42px] place-items-center text-brand">
          <svg data-chart viewBox="0 0 42 42" aria-hidden className="absolute inset-0 -rotate-90"><g fill="none" strokeWidth="4"><circle cx="21" cy="21" r="17" stroke="var(--border)" /><circle ref={dial} cx="21" cy="21" r="17" pathLength="1" strokeDasharray="1" stroke="currentColor" strokeLinecap="round" /></g></svg>
          <DeliveryBike size={18} />
        </span>
        <p>
          <span className="block text-[19px] leading-tight font-semibold tracking-[-0.02em] tabular-nums">{minutes ? `${minutes} min away` : 'At the door'}</span>
          <span className="text-sm text-muted-foreground">Elm Street, two stops</span>
        </p>
      </div>
    </>
  );
}

function ChatCard({ question, answer, items, total, photo, alt }: NonNullable<ShopBentoProps['chat']>) {
  const [made, setMade] = React.useState(false);
  return (
    <>
      <Head title="A chat becomes an order" text="Say yes and the stock is held." />
      <img src={photo} alt={alt} className="absolute top-[84px] -right-2 w-[150px] transition-transform duration-700 ease-dx-out group-hover:-translate-y-1.5 group-hover:scale-103 sm:top-[62px] sm:w-[206px]" />
      <div className="relative z-10 mt-auto grid gap-2 px-[18px] pb-[18px]">
        <p className={cn(panel, 'w-fit rounded-bl-[4px] px-3.5 py-2 text-[15px] font-medium')}>{question}</p>
        <p className={cn(purple, 'w-fit justify-self-end rounded-[14px] rounded-br-[4px] px-3.5 py-2 text-[15px] font-medium text-white')}>{answer}</p>
        <motion.div key={String(made)} initial={made ? { scale: 0.97 } : false} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }} className={cn(panel, 'flex items-center justify-between p-2 pl-4 font-semibold tabular-nums')}>
          <span>{items} items, ${total}</span>
          <button type="button" onClick={() => setMade(!made)} className="flex h-10 items-center gap-1.5 rounded-[9px] bg-foreground px-4 text-background outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{made && <Check size={16} />}{made ? 'Order made' : 'Make order'}</button>
        </motion.div>
      </div>
    </>
  );
}

function StockCard({ stock }: { stock: StockItem[] }) {
  const reduce = useReducedMotion();
  const root = React.useRef<HTMLUListElement>(null);
  const seen = useInView(root);
  const [left, setLeft] = React.useState(() => stock.map((item) => item.left));

  // One sale at a time, down the list. An empty shelf fills up again.
  React.useEffect(() => {
    if (!seen || reduce) return;
    let turn = 0;
    const timer = setInterval(() => {
      const at = turn++ % stock.length;
      setLeft((now) => now.map((count, i) => (i !== at ? count : count <= 3 ? stock[i].full - 4 : count - 1)));
    }, 1100);
    return () => clearInterval(timer);
  }, [seen, reduce, stock]);

  const low = stock.find((_, i) => left[i] < 8);
  return (
    <>
      <Head title="Shelves that count themselves" text={low ? `${low.name} runs out this week.` : 'Nothing to reorder today.'} />
      <ul ref={root} className={cn(panel, 'mx-[18px] mt-auto mb-[18px] divide-y')}>
        {stock.map((item, i) => (
          <li key={item.name} className="grid grid-cols-[44px_1fr_auto] items-center gap-3 py-2.5 pr-3.5 pl-2.5 font-medium">
            <img src={item.photo} alt="" className="size-11 rounded-[9px] object-cover" />
            <span>
              {item.name}
              <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-border"><span className={cn(purple, 'block h-full rounded-full transition-[width] duration-700 ease-dx-out')} style={{ width: `${(left[i] / item.full) * 100}%` }} /></span>
            </span>
            <span className={cn('text-sm font-normal tabular-nums', left[i] < 8 ? 'text-brand' : 'text-muted-foreground')}>{left[i]} left</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const W = 392;
const H = 172;

function SalesCard({ sales }: { sales: { day: string; amount: number }[] }) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const amounts = sales.map(({ amount }) => amount);
  const top = Math.max(...amounts);
  const low = Math.min(...amounts);
  const best = amounts.indexOf(top);
  const [index, setIndex] = React.useState(best);
  const points = amounts.map((amount, i) => [31 + (i * (W - 62)) / Math.max(1, sales.length - 1), H - 34 - ((amount - low) / Math.max(1, top - low)) * (H - 54)]);
  let line = `M0 ${points[0][1] + 10}L${points[0]}`;
  for (let i = 1; i < points.length; i++) {
    const [[ax, ay], [bx, by]] = [points[i - 1], points[i]];
    const middle = (ax + bx) / 2;
    line += `C${middle} ${ay} ${middle} ${by} ${bx} ${by}`;
  }
  line += `L${W} ${points[points.length - 1][1] + 8}`;
  const slide = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 320, damping: 30 };
  return (
    <>
      <div className="px-6 pt-6">
        <h3 className="text-[19px] leading-tight font-semibold tracking-[-0.025em]">{sales[index].day} sales</h3>
        <RollingNumber value={sales[index].amount} prefix="$" className="text-[34px] leading-[1.1] font-semibold tracking-[-0.04em]" />
      </div>
      <div
        className="absolute inset-x-0 bottom-11 h-[172px] touch-pan-y"
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          const at = (((event.clientX - box.left) / box.width) * W - 31) / ((W - 62) / (sales.length - 1));
          setIndex(Math.max(0, Math.min(sales.length - 1, Math.round(at))));
        }}
        onPointerLeave={() => setIndex(best)}
      >
        <svg data-chart viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`Sales by day, highest on ${sales[best].day}`} className="size-full overflow-visible">
          <defs><linearGradient id={uid} x2="0" y2="1"><stop stopColor="var(--brand)" stopOpacity=".26" /><stop offset="1" stopColor="var(--brand)" stopOpacity="0" /></linearGradient></defs>
          <path d={`${line}V${H + 44}H0Z`} fill={`url(#${uid})`} />
          <motion.path d={line} fill="none" stroke="var(--brand)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.6, delay: 0.4, ease: 'easeInOut' }} />
        </svg>
        <motion.span aria-hidden className="absolute inset-y-0 border-l border-dashed border-brand/40" initial={false} animate={{ left: `${(points[index][0] / W) * 100}%` }} transition={slide} />
        <motion.span aria-hidden className="absolute -mt-1.5 -ml-1.5 size-3 rounded-full border-[3px] border-brand bg-card" initial={false} animate={{ left: `${(points[index][0] / W) * 100}%`, top: `${(points[index][1] / H) * 100}%` }} transition={slide} />
      </div>
      <p aria-hidden className="absolute inset-x-[18px] bottom-4 flex justify-between text-sm text-muted-foreground">{sales.map(({ day }) => <span key={day}>{day.slice(0, 3)}</span>)}</p>
    </>
  );
}

function clock(hour: number) {
  const whole = Math.floor(hour);
  const minutes = Math.round((hour - whole) * 60);
  return `${((whole + 11) % 12) + 1}${minutes ? `:${minutes}` : ''} ${whole < 12 ? 'am' : 'pm'}`;
}

function HoursCard({ photos, opens, closes }: { photos: { day: string; night: string }; opens: number; closes: number }) {
  const [hour, setHour] = React.useState(16);
  const open = hour >= opens && hour < closes;
  const dark = Math.max(0, Math.min(1, (hour - 17) / 3)) + Math.max(0, 1 - (hour - 6) / 1.2) * 0.8;
  return (
    <div className="contents text-white">
      <img src={photos.day} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
      <img src={photos.night} alt="" className="absolute inset-0 -z-20 size-full object-cover transition-opacity duration-500" style={{ opacity: Math.min(1, dark) }} />
      <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(#0007,transparent_42%,transparent_58%,#0008)]" />
      <div className="px-6 pt-6">
        <h3 className="text-[19px] leading-tight font-semibold tracking-[-0.025em] tabular-nums">{open ? 'Open' : 'Closed'} at {clock(hour)}</h3>
        <p className="mt-1">{open ? 'Orders go out today.' : 'Orders wait for the morning.'}</p>
      </div>
      <input
        type="range" min={6} max={23} step={0.25} value={hour} aria-label="Hour of the day" aria-valuetext={clock(hour)}
        onChange={(event) => setHour(Number(event.target.value))}
        className="mx-[22px] mt-auto mb-3.5 h-11 cursor-pointer appearance-none bg-transparent outline-none [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-white/55 [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-white/55 [&::-webkit-slider-thumb]:-mt-[11px] [&::-webkit-slider-thumb]:size-[26px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-white/50"
      />
    </div>
  );
}

/** One day in a shop, told by five live tiles: the route, a chat, the shelves, the sales and the opening hours. */
export function ShopBento({
  className,
  title = 'One shop day, from first message to last delivery',
  stock = defaultStock,
  sales = defaultSales,
  chat = defaultChat,
  photos = defaultPhotos,
  opens = 9,
  closes = 21,
}: ShopBentoProps) {
  return (
    <section className={cn('bg-background py-12 lg:py-[72px]', className)}>
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <TextReveal as="h2" variant="mask" className="mb-[34px] max-w-[13em] text-[34px] leading-[1.04] font-semibold tracking-[-0.045em] text-balance lg:text-[54px]">{title}</TextReveal>
        <div className="grid gap-3.5 lg:grid-cols-12">
          <Enter as="article" index={0} className={cn(card, 'lg:col-span-7')}><RouteCard /></Enter>
          <Enter as="article" index={1} className={cn(card, 'group bg-linear-150 from-[#ecebff] to-[#f6f6f9] to-70% lg:col-span-5 dark:from-[#23244a] dark:to-[#14151b]')}><ChatCard {...chat} /></Enter>
          <Enter as="article" index={2} className={cn(card, 'lg:col-span-4')}><StockCard stock={stock} /></Enter>
          <Enter as="article" index={3} className={cn(card, 'lg:col-span-4')}><SalesCard sales={sales} /></Enter>
          <Enter as="article" index={4} className={cn(card, 'lg:col-span-4')}><HoursCard photos={photos} opens={opens} closes={closes} /></Enter>
        </div>
      </div>
    </section>
  );
}
