import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';
import { promptFor } from '@/lib/markdown';
import { getBlocks, getItems } from '@/lib/site';
import { BlocksTeaser } from './BlocksTeaser';
import { CopyButton } from './CopyButton';
import { Demo } from './demos';
import { LooksSwitcher } from './LooksSwitcher';

// Three columns on desktop. Tiles marked wide-only stay off phones to keep the page short.
const columns: { name: string; wideOnly?: boolean }[][] = [
  [{ name: 'tilt-card' }, { name: 'slider' }, { name: 'accordion', wideOnly: true }],
  [{ name: 'card' }, { name: 'toast' }, { name: 'radio-group', wideOnly: true }],
  [{ name: 'tabs' }, { name: 'number-input' }, { name: 'avatar', wideOnly: true }, { name: 'checkbox', wideOnly: true }],
];

const featuredBlocks = ['dashboard-shell', 'hero-product', 'product-detail', 'orders-table', 'checkout-summary', 'booking-slots'];

const motions = [{ name: 'code-input' }, { name: 'action-button' }, { name: 'motion-field' }, { name: 'slide-button', wideOnly: true }];

const effects = [
  { name: 'globe', className: 'lg:row-span-2 lg:[&_[data-slot=globe]]:max-w-[480px]' },
  { name: 'animated-beam' },
  { name: 'lens' },
];

function Tile({ name, title, className }: { name: string; title?: string; className?: string }) {
  return (
    <article className={cn('relative flex min-w-0 shrink-0 grow flex-col overflow-hidden rounded-2xl border bg-subtle', className)}>
      <div aria-hidden className="bg-lines fade-mask pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative grid flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-5 pt-8 pb-4 sm:px-7">
        <Demo name={name} />
      </div>
      <Link href={`/components/${name}/`} className="group relative flex items-center justify-between px-5 pt-2 pb-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
        {title}
        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </article>
  );
}

function SectionHead({ title, text, href, link }: { title: string; text: string; href: string; link: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">{text}</p>
      </div>
      <Link href={href} className="group inline-flex items-center gap-2 text-sm font-semibold text-brand">
        {link} <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

export function HomeShowcase() {
  const items = getItems();
  const blocks = getBlocks();
  const titles = new Map(items.map((item) => [item.name, item.title]));
  const card = items.find((item) => item.name === 'card');
  const categories = [...new Set(items.map((item) => item.category))];

  return (
    <>
      <section className="wrap pt-20 sm:pt-28">
        <SectionHead
          title="Go on, press something."
          text="These are the real components, not screenshots. Drag the slider, switch the tabs, add the honey to your cart."
          href="/components/"
          link={`See all ${items.length} components`}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {columns.map((column, i) => (
            <div key={i} className={cn('flex min-w-0 flex-col gap-4', i === 2 && 'md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex')}>
              {column.map(({ name, wideOnly }) => (
                <Tile key={name} name={name} title={titles.get(name)} className={wideOnly ? 'hidden md:flex' : undefined} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-20 sm:pt-28">
        <SectionHead
          title="Get it wrong on purpose."
          text="Type a bad code. Let the card get declined. Waiting, working and failing each have a motion of their own, so people feel what happened before they read it."
          href="/components/#motion"
          link="See all motion"
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {motions.map(({ name, wideOnly }) => <Tile key={name} name={name} title={titles.get(name)} className={wideOnly ? 'hidden md:flex' : undefined} />)}
        </div>
      </section>

      <section className="wrap pt-20 sm:pt-28">
        <SectionHead
          title="Make them look twice."
          text="Turn the globe. Read a street name through the lens. Each effect is one file, and holds still for people who ask for less motion."
          href="/components/#effects"
          link="See all effects"
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {effects.map(({ name, className }) => <Tile key={name} name={name} title={titles.get(name)} className={className} />)}
        </div>
      </section>

      <section className="wrap pt-20 sm:pt-28">
        <SectionHead
          title="Same parts, your own look."
          text="Every component comes in several looks. Change the variant and the layout stays as it is."
          href="/docs/theming/"
          link="Change the colours too"
        />
        <LooksSwitcher />
        <div className="mt-4 flex flex-col gap-5 rounded-3xl border bg-subtle p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold tracking-tight">Building with AI? Give it the real props.</h3>
            <p className="mt-2 text-muted-foreground">Each component page copies its props, rules and examples for any chat. Claude, Cursor and VS Code can also search and install from DropX UI themselves.</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            {card && <CopyButton ai value={promptFor(card)} label="Copy the Card prompt" className="h-10 px-4 text-sm" />}
            <Link href="/docs/ai/" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand">
              AI setup <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap pt-20 sm:pt-28" aria-labelledby="all-components">
        <h2 id="all-components" className="text-3xl font-semibold tracking-tight sm:text-4xl">All {items.length} in the box.</h2>
        <dl className="mt-8 border-t">
          {categories.map((category) => (
            <div key={category} className="grid gap-2 border-b py-4 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-6">
              <dt className="text-sm text-muted-foreground">{category}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1.5">
                {items.filter((item) => item.category === category).map((item) => (
                  <Link key={item.name} href={`/components/${item.name}/`} className="text-lg font-medium tracking-tight transition-colors hover:text-brand sm:text-xl">
                    {item.title}
                  </Link>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pt-20 pb-20 sm:pt-28 sm:pb-28">
        <SectionHead
          title="Whole sections, already put together."
          text="A shop, a booking page, invoices, a dashboard. Pass in your own products and prices, and the block does the rest."
          href="/blocks/"
          link={`See all ${blocks.length} blocks`}
        />
        <BlocksTeaser picks={featuredBlocks.flatMap((name) => blocks.find((block) => block.name === name) ?? [])} />
      </section>
    </>
  );
}
