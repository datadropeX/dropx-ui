import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import * as Icons from 'dropx-icons/react';
import { ArrowLeft, ArrowUpRight, type DropXIcon } from 'dropx-icons/react';
import { BlockLab } from '@/components/site/BlockLab';
import { BlockTile } from '@/components/site/BlockTile';
import { CodeBlock } from '@/components/site/CodeBlock';
import { CopyButton } from '@/components/site/CopyButton';
import { blockHeight, recipes } from '@/lib/catalog';
import { blockPrompt } from '@/lib/markdown';
import { addCommand, getBlock, getBlocks, getCard, getColor, getEditable, getIcons, getItems, getPropTypes, getSource, ICONS_URL } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return getBlocks().map((b) => ({ slug: b.name }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBlock((await params).slug);
  return b ? pageMeta({ title: `${b.title} block`, description: b.description, path: `/blocks/${b.name}/`, picture: b.name }) : {};
}

const exportName = (n: string) => n.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());
const library = Icons as unknown as Record<string, DropXIcon>;
const heading = 'text-[21px] font-semibold tracking-[-0.03em]';
const code = 'max-h-[620px] overflow-auto rounded-none bg-transparent shadow-none [&>div]:max-h-none [&>div]:px-5 sm:[&>div]:px-6';

export default async function BlockPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = getBlock(slug);
  if (!b) notFound();
  const all = getBlocks();
  const i = all.findIndex((x) => x.name === slug);
  const icons = getIcons(b);
  const source = getSource(b);
  const props = getPropTypes(b);
  const parts = getItems().filter((item) => source.includes(`/ui/${item.name}'`));
  const together = [...recipes.filter((recipe) => recipe.blocks.includes(slug)).flatMap((recipe) => recipe.blocks), ...all.filter((x) => x.category === b.category).map((x) => x.name)];
  const related = [...new Set(together)].filter((name) => name !== slug).slice(0, 3).map((name) => getCard(getBlock(name)!));

  return (
    <main className="wrap pt-8 pb-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <Link href="/blocks/" className="inline-flex h-9 items-center gap-1.5 rounded-md font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft size={17} /> Blocks</Link>
          <h1 className="mt-2 text-[clamp(36px,4.2vw,62px)] leading-none font-semibold tracking-[-0.055em]">{b.title}</h1>
          <p className="mt-4 max-w-[64ch] text-lg text-muted-foreground">{b.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton ai value={blockPrompt(b)} label="Copy for AI" className="h-11 px-4 text-[15px]" />
          <CopyButton strong value={addCommand(b.name)} label="Copy install" className="h-11 px-4 text-[15px]" />
        </div>
      </div>

      <div className="mt-7">
        <BlockLab
          name={b.name}
          component={exportName(b.name)}
          title={b.title}
          height={blockHeight[b.name] ?? 800}
          editable={getEditable(b)}
          color={getColor(b)}
          before={all[(i - 1 + all.length) % all.length].name}
          after={all[(i + 1) % all.length].name}
          tabs={[
            { label: 'Props', code: props, view: <CodeBlock code={props} copy={false} className={code} /> },
            { label: 'Full code', code: source, view: <CodeBlock code={source} copy={false} className={code} /> },
          ]}
        >
          <aside>
            <h2 className={heading}>Comes with it</h2>
            <ul className="mt-3 border-b">
              {parts.map((item) => <li key={item.name} className="border-t"><Link href={`/components/${item.name}/`} className="group flex items-center justify-between py-2.5 outline-none transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring">{item.title}<ArrowUpRight size={16} className="opacity-0 transition-opacity group-hover:opacity-100" /></Link></li>)}
              {!parts.length && <li className="border-t py-2.5 text-muted-foreground">Nothing else. It stands alone.</li>}
            </ul>
            <h2 className={`${heading} mt-9`}>Its icons</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {icons.map((icon) => {
                const Icon = library[icon];
                return Icon && <li key={icon} title={icon} className="grid size-11 place-items-center rounded-xl bg-muted transition-colors hover:bg-accent hover:text-accent-foreground"><Icon size={21} /><span className="sr-only">{icon}</span></li>;
              })}
            </ul>
            <a href={ICONS_URL} className="mt-4 inline-flex items-center gap-1 font-medium text-brand">All 500 icons <ArrowUpRight size={15} /></a>
          </aside>
        </BlockLab>
      </div>

      <section className="pt-20 lg:pt-24">
        <h2 className="text-[clamp(32px,3.7vw,54px)] leading-none font-semibold tracking-[-0.05em]">Goes well with it</h2>
        <div className="mt-7 grid gap-x-[18px] gap-y-9 md:grid-cols-6">{related.map((block) => <BlockTile key={block.name} block={block} />)}</div>
      </section>
    </main>
  );
}
