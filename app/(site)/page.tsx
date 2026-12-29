import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'dropx-icons/react';
import { CommandLine } from '@/components/site/CopyButton';
import { Demo } from '@/components/site/demos';
import { HomeOwn } from '@/components/site/HomeOwn';
import { HomeRecipes } from '@/components/site/HomeRecipes';
import { HomeStage } from '@/components/site/HomeStage';
import { Button } from '@/registry/dropx/ui/button';
import { recipes } from '@/lib/catalog';
import { pageMeta } from '@/lib/seo';
import { addCommand, getBlock, getBlocks, getCard, getItems } from '@/lib/site';

export const metadata = pageMeta({
  description: 'Free MIT React components and page blocks by DataDropX. Real photos, smooth motion, glass and matching DropX Icons. Copy them into your project with the shadcn CLI.',
  path: '/',
});

const stage = ['hero-restaurant', 'hero-estate', 'hero-planet', 'hero-beauty', 'course-page', 'hero-harbor', 'event-seats', 'hero-spa', 'hotel-rooms', 'gym-classes', 'hero-fabric', 'pos-counter'];

// Four columns on a wide screen. They fold to two, then to one.
const wall = [
  ['slider', 'card', 'password-field'],
  ['date-picker', 'slide-button', 'avatar'],
  ['radio-group', 'accordion', 'toast'],
  ['tabs', 'file-upload', 'number-input'],
];

const card = (name: string) => getCard(getBlock(name)!);

export default function Home() {
  const items = getItems();
  const title = new Map(items.map((item) => [item.name, item.title]));
  return (
    <main>
      <section className="wrap">
        <div className="flex flex-col justify-between gap-x-16 gap-y-6 pt-10 pb-7 lg:flex-row lg:items-end lg:pt-14">
          <h1 className="shrink-0 text-[clamp(38px,4.7vw,72px)] leading-none font-semibold tracking-[-0.055em]">Click around first.<br />Copy it after.</h1>
          <div className="min-w-0 lg:w-[430px]">
            <p className="mb-3.5 text-lg leading-normal text-muted-foreground">{getBlocks().length} blocks and {items.length} components for React and Tailwind. Free, MIT, and yours to change.</p>
            <CommandLine command={addCommand('button')} />
          </div>
        </div>
        <HomeStage blocks={stage.map(card)} />
      </section>

      <section className="wrap pt-24 lg:pt-36">
        <HomeRecipes recipes={recipes.map(({ name, blocks }) => ({ name, blocks: blocks.map(card) }))} />
      </section>

      <section className="pt-24 lg:pt-36">
        <div className="wrap mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <h2 className="text-[clamp(34px,3.9vw,58px)] leading-[1.02] font-semibold tracking-[-0.05em]">Every part works. Try them.</h2>
          <Button asChild variant="outline" size="lg"><Link href="/components/">All {items.length} components <ArrowRight /></Link></Button>
        </div>
        <div className="mx-auto grid max-w-[1720px] gap-3.5 px-4 sm:grid-cols-2 xl:grid-cols-4">
          {wall.map((column, i) => (
            <div key={i} className={`grid min-w-0 content-start gap-3.5 ${i % 2 ? 'xl:mt-10' : ''}`}>
              {column.map((name) => (
                <article key={name} className="flex min-w-0 flex-col rounded-2xl bg-muted transition-colors duration-300 hover:bg-[color-mix(in_oklab,var(--accent)_55%,var(--muted))]">
                  <div className="grid min-h-36 flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-5 pt-7 pb-4"><Demo name={name} /></div>
                  <Link href={`/components/${name}/`} className="group flex items-center justify-between rounded-b-2xl px-5 pt-2 pb-4 text-[15px] font-medium text-muted-foreground outline-none transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring">
                    {title.get(name)} <ArrowUpRight size={16} />
                  </Link>
                </article>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-24 pb-24 lg:pt-36 lg:pb-36"><HomeOwn /></section>
    </main>
  );
}
