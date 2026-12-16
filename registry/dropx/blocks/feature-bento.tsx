import * as React from 'react';
import { Bag, CategoryElectronics, CategoryFashion, Check, Chat, DeliveryBike, DeliveryTruck, DeliveryVan, Key, OrderList, TakaSign, type DropXIcon } from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Badge } from '@/registry/dropx/ui/badge';
import { cn } from '@/registry/dropx/lib/utils';

type FeatureBentoProps = { className?: string; title?: string; text?: string };

const stock: { name: string; left: number; icon: DropXIcon }[] = [
  { name: 'Canvas tote', left: 3, icon: Bag },
  { name: 'Linen shirt, L', left: 5, icon: CategoryFashion },
  { name: 'Desk lamp', left: 28, icon: CategoryElectronics },
];

const couriers: { name: string; when: string; price: number; icon: DropXIcon }[] = [
  { name: 'Same day', when: 'By 8 PM', price: 120, icon: DeliveryBike },
  { name: 'Next day', when: 'Tomorrow', price: 70, icon: DeliveryTruck },
  { name: 'Outside Dhaka', when: '2 to 3 days', price: 130, icon: DeliveryVan },
];

const team = [['Mitu Akter', 'Packs orders'], ['Rafiq Hasan', 'Sees reports'], ['Sadia Karim', 'Full access']];
const days = [32, 44, 38, 61, 52, 78, 70];

function Money({ amount }: { amount: number }) {
  return <span className="whitespace-nowrap tabular-nums"><TakaSign className="mx-[-0.1em] inline size-[1.1em] align-[-0.2em]" strokeWidth={2} />{amount.toLocaleString('en-IN')}</span>;
}

function Tile({ title, text, className, children }: { title: string; text: string; className?: string; children: React.ReactNode }) {
  return (
    <article className={cn('flex min-w-0 flex-col gap-8 overflow-hidden rounded-3xl bg-muted p-6 sm:p-8', className)}>
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 max-w-sm text-muted-foreground">{text}</p>
      </div>
      <div className="mt-auto">{children}</div>
    </article>
  );
}

const panel = 'rounded-2xl border bg-card';

/** Five features, each shown with a piece of the real screen. */
export function FeatureBento({ className, title = 'The jobs you do every day, done in fewer steps', text = 'No setup course. Most shops take their first order the same evening.' }: FeatureBentoProps) {
  return (
    <section className={cn('bg-background px-6 py-20 sm:py-24', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{text}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-6">
          <Tile className="md:col-span-6 lg:col-span-4" title="A message becomes an order" text="Read the chat and fill the order beside it. The customer gets a payment link in the same thread.">
            <div className="grid gap-3 sm:grid-cols-[1fr_0.9fr]">
              <div className={cn(panel, 'grid content-start gap-2.5 p-4 text-sm')}>
                <p className="flex items-center gap-2 text-muted-foreground"><Chat size={16} /> Nusrat Jahan</p>
                <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-muted px-3.5 py-2">Is the black tote still there?</p>
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-primary px-3.5 py-2 text-primary-foreground">Yes, three left. How many?</p>
                <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-muted px-3.5 py-2">Two please, to Dhanmondi</p>
              </div>
              <div className={cn(panel, 'p-4 text-sm')}>
                <p className="flex items-center gap-2 font-medium"><OrderList size={16} /> New order</p>
                <dl className="mt-4 grid gap-3">
                  <div className="flex justify-between"><dt className="text-muted-foreground">Canvas tote × 2</dt><dd><Money amount={1900} /></dd></div>
                  <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd><Money amount={70} /></dd></div>
                  <div className="flex justify-between border-t pt-3 font-semibold"><dt>Total</dt><dd><Money amount={1970} /></dd></div>
                </dl>
                <p className="mt-4 flex items-center gap-2 rounded-lg bg-success/12 px-3 py-2 font-medium text-success"><Check size={16} strokeWidth={2} /> Payment link sent</p>
              </div>
            </div>
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" title="Stock that warns you" text="See what runs out before a customer asks for it.">
            <ul className={cn(panel, 'divide-y text-sm')}>
              {stock.map(({ name, left, icon: Icon }) => (
                <li key={name} className="flex items-center gap-3 p-3.5">
                  <span className="grid size-9 place-items-center rounded-lg bg-muted"><Icon size={19} /></span>
                  <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
                  <Badge variant={left < 10 ? 'warning' : 'soft'}>{left} left</Badge>
                </li>
              ))}
            </ul>
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" title="Couriers side by side" text="Compare the price and the day, then book with one press.">
            <ul className="grid gap-2 text-sm">
              {couriers.map(({ name, when, price, icon: Icon }, i) => (
                <li key={name} className={cn(panel, 'flex items-center gap-3 px-3.5 py-3', i === 1 && 'border-foreground ring-1 ring-foreground')}>
                  <Icon size={20} />
                  <span className="min-w-0 flex-1"><span className="block font-medium">{name}</span><span className="text-muted-foreground">{when}</span></span>
                  <span className="font-medium"><Money amount={price} /></span>
                </li>
              ))}
            </ul>
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" title="Money in by morning" text="Each day's sales reach your bank the next day.">
            <div className={cn(panel, 'p-4')}>
              <p className="text-sm text-muted-foreground">This week</p>
              <p className="mt-0.5 text-2xl font-semibold tracking-tight"><Money amount={86420} /></p>
              <div className="mt-4 flex h-20 items-end gap-1.5" role="img" aria-label="Sales went up through the week and were highest on Friday">
                {days.map((value, i) => <span key={i} className={cn('flex-1 rounded-t-[4px]', i === 5 ? 'bg-brand' : 'bg-secondary')} style={{ height: `${value}%` }} />)}
              </div>
            </div>
          </Tile>

          <Tile className="md:col-span-3 lg:col-span-2" title="Give each person a role" text="Packers see parcels. Only you see the profit.">
            <ul className={cn(panel, 'divide-y text-sm')}>
              {team.map(([name, role]) => (
                <li key={name} className="flex items-center gap-3 p-3.5">
                  <Avatar size="sm" ring="none"><AvatarFallback name={name} /></Avatar>
                  <span className="min-w-0 flex-1"><span className="block truncate font-medium">{name}</span><span className="text-muted-foreground">{role}</span></span>
                  <span className="text-muted-foreground"><Key size={17} /></span>
                </li>
              ))}
            </ul>
          </Tile>
        </div>
      </div>
    </section>
  );
}
