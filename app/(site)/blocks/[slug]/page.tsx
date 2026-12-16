import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import * as Icons from 'dropx-icons/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, type DropXIcon } from 'dropx-icons/react';
import { BlockFrame } from '@/components/site/BlockFrame';
import { CodeBlock } from '@/components/site/CodeBlock';
import { CommandLine, CopyButton } from '@/components/site/CopyButton';
import { blockPrompt } from '@/lib/markdown';
import { addCommand, getBlock, getBlocks, getIcons, getPropTypes, getSource, ICONS_URL } from '@/lib/site';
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
const heading = 'text-2xl font-semibold tracking-tight';

export default async function BlockPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = getBlock(slug);
  if (!b) notFound();
  const all = getBlocks();
  const i = all.findIndex((x) => x.name === slug);
  const prev = all[i - 1];
  const next = all[i + 1];
  const icons = getIcons(b);
  const name = exportName(b.name);
  return (
    <main className="wrap pt-10 pb-24">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
        <Link href="/blocks/" className="hover:text-foreground">Blocks</Link>
        <ChevronRight size={14} />
        <span>{b.category}</span>
        <ChevronRight size={14} />
        <span className="text-brand">{b.title}</span>
      </nav>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{b.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{b.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton ai value={blockPrompt(b)} label="Copy for AI" />
          <CopyButton value={addCommand(b.name)} label="Copy install" />
        </div>
      </div>
      <div className="mt-8">
        <BlockFrame name={b.name} title={b.title} />
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-14 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <section>
            <h2 className={heading}>Installation</h2>
            <p className="mt-2 text-muted-foreground">Copies the block into components/blocks, with the components and the icon package it needs.</p>
            <div className="mt-5"><CommandLine command={addCommand(b.name)} size="lg" /></div>
          </section>
          <section className="mt-14">
            <h2 className={heading}>Usage</h2>
            <CodeBlock
              code={`import { ${name} } from "@/components/blocks/${b.name}"\n\nexport default function Page() {\n  return <${name} />\n}`}
              className="mt-5 border bg-subtle shadow-none"
            />
          </section>
          <section className="mt-14">
            <h2 className={heading}>Your own content</h2>
            <p className="mt-2 text-muted-foreground">Every prop is optional. Leave one out and the example text stays.</p>
            <CodeBlock code={getPropTypes(b)} className="mt-5 border shadow-none" />
          </section>
          <section className="mt-14">
            <h2 className={heading}>Code</h2>
            <CodeBlock code={getSource(b)} className="mt-5 max-h-[640px] overflow-auto border shadow-none" />
          </section>
        </div>

        <aside className="xl:sticky xl:top-28 xl:self-start">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-semibold tracking-tight">{icons.length} DropX {icons.length === 1 ? 'icon' : 'icons'} in this block</h2>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">They install with the block. Need another one? Take it from the same set, so it fits.</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-4 xl:grid-cols-2">
            {icons.map((icon) => {
              const Icon = library[icon];
              return Icon && <li key={icon} className="flex min-w-0 items-center gap-2.5 py-1.5 text-sm"><span className="grid size-9 shrink-0 place-items-center rounded-lg border bg-card"><Icon size={18} /></span><span className="truncate">{icon}</span></li>;
            })}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <CopyButton value={`import { ${icons.join(', ')} } from "dropx-icons/react"`} label="Copy import" />
            <a href={ICONS_URL} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm font-medium text-brand">All 500 icons <ArrowUpRight size={15} /></a>
          </div>
        </aside>
      </div>

      <div className="mt-16 grid gap-4 border-t pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/blocks/${prev.name}/`} className="rounded-xl border p-4 hover:bg-muted">
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><ArrowLeft size={15} /> Previous</span>
            <span className="mt-1 block font-semibold">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/blocks/${next.name}/`} className="rounded-xl border p-4 text-right hover:bg-muted">
            <span className="flex items-center justify-end gap-1.5 text-sm text-muted-foreground">Next <ArrowRight size={15} /></span>
            <span className="mt-1 block font-semibold">{next.title}</span>
          </Link>
        )}
      </div>
    </main>
  );
}
