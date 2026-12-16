import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronRight } from 'dropx-icons/react';
import { Example } from '@/components/examples';
import { CodeBlock } from '@/components/site/CodeBlock';
import { Command } from '@/components/site/Command';
import { CopyButton } from '@/components/site/CopyButton';
import { Demo } from '@/components/site/demos';
import { C, P, Reference, Section } from '@/components/site/Doc';
import { ExampleGuide, ExampleTabs } from '@/components/site/ExampleTabs';
import { DocsToc } from '@/components/site/DocsNav';
import { ShowActive } from '@/components/site/ShowActive';
import { ShowMore } from '@/components/site/ShowMore';
import { Kbd } from '@/registry/dropx/ui/kbd';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';
import { api } from '@/lib/api';
import { slugOf } from '@/lib/catalog';
import { getExamples } from '@/lib/examples';
import { guideFor, promptFor } from '@/lib/markdown';
import { addCommand, getItem, getItems, getSource, usage } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

/** Code in a box that folds when it is long. */
function FoldedCode({ code }: { code: string }) {
  return (
    <ShowMore lines={code.trim().split('\n').length}>
      <CodeBlock code={code} full className="rounded-none bg-transparent shadow-none" />
    </ShowMore>
  );
}

/** The stage a live component stands on. */
function Stage({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative grid grid-cols-[minmax(0,1fr)] place-items-center bg-subtle px-5 py-12 sm:px-10 ${className}`}>
      <div aria-hidden className="bg-lines fade-mask pointer-events-none absolute inset-0" />
      <div className="relative grid w-full grid-cols-[minmax(0,1fr)] place-items-center">{children}</div>
    </div>
  );
}

export function generateStaticParams() {
  return getItems().map((i) => ({ slug: i.name }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getItem((await params).slug);
  return item ? pageMeta({ title: item.title, description: item.description, path: `/components/${item.name}/`, picture: item.name }) : {};
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();
  const all = getItems();
  const idx = all.findIndex((i) => i.name === slug);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const groups = [...new Set(all.map((i) => i.category))].map((c) => [c, all.filter((i) => i.category === c)] as const);
  const examples = getExamples(slug);
  const { parts, keys } = api[slug] ?? { parts: [] };
  const source = getSource(item);
  return (
    <>
      <main className="wrap grid gap-x-10 pt-10 pb-24 lg:grid-cols-[208px_minmax(0,1fr)] xl:grid-cols-[208px_minmax(0,1fr)_200px]">
        <aside className="hidden lg:block">
          <nav aria-label="Components" className="sticky top-28 grid max-h-[calc(100dvh-8rem)] gap-6 overflow-y-auto pr-2 pb-4 text-sm [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]">
            <ShowActive />
            {groups.map(([cat, list]) => (
              <div key={cat}>
                <p className="mb-2 flex items-center justify-between px-3 text-[13px] font-semibold">
                  {cat} <span className="font-normal text-muted-foreground">{list.length}</span>
                </p>
                <div className="grid gap-0.5 border-l pl-1.5">
                  {list.map((i) => (
                    <Link
                      key={i.name}
                      href={`/components/${i.name}/`}
                      aria-current={i.name === slug ? 'page' : undefined}
                      className={`rounded-md px-3 py-1.5 font-medium ${i.name === slug ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                    >
                      {i.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <article className="min-w-0">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <Link href="/components/" className="hover:text-foreground">Components</Link>
            <ChevronRight size={14} />
            <span>{item.category}</span>
            <ChevronRight size={14} />
            <span className="text-brand">{item.title}</span>
          </nav>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{item.title}</h1>
              <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{item.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <CopyButton value={promptFor(item)} label="Copy for AI" ariaLabel="Copy for AI" ai />
              <CopyButton value={addCommand(item.name)} label="Copy install" ariaLabel="Copy install" />
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border">
            <Stage className="min-h-[360px]"><Demo name={slug} /></Stage>
          </div>

          <Section title="Installation">
            <Tabs defaultValue="command" className="mt-5">
              <TabsList className="self-start">
                <TabsTrigger value="command">Command</TabsTrigger>
                <TabsTrigger value="manual">Copy by hand</TabsTrigger>
              </TabsList>
              <TabsContent value="command">
                <Command>{addCommand(item.name)}</Command>
                <P>
                  The file goes to <C>components/ui</C>, and what it needs comes with it. First time here? <Link href="/docs/installation/">Set up your project</Link>.
                </P>
              </TabsContent>
              <TabsContent value="manual">
                {item.dependencies.length > 0 && (
                  <>
                    <P>Install the packages it uses:</P>
                    <Command>{`npm install ${item.dependencies.join(' ')}`}</Command>
                  </>
                )}
                <P>
                  Save this as <C>{`components/ui/${item.name}.tsx`}</C>. You also need the <Link href="/docs/theming/">DropX theme</Link> and the <C>cn</C> helper.
                </P>
                <div className="mt-5 overflow-hidden rounded-xl border bg-card">
                  <FoldedCode code={source} />
                </div>
              </TabsContent>
            </Tabs>
          </Section>

          <Section title="Usage">
            <CodeBlock code={usage[item.name] ?? ''} className="mt-5 border bg-subtle shadow-none" />
          </Section>

          {examples.length > 0 && (
            <Section title="Examples">
              <ExampleGuide guide={guideFor(item)}>
                <div className="mt-6 grid gap-10">
                  {examples.map(({ name, title, note, code }) => (
                    <section key={name} className="min-w-0">
                      <h3 id={slugOf(title)} className="text-lg font-semibold">{title}</h3>
                      <p className="mt-1 leading-relaxed text-muted-foreground">{note}</p>
                      <ExampleTabs title={title} note={note} code={code} preview={<Stage className="min-h-60"><Example slug={slug} name={name} /></Stage>}>
                        <CodeBlock code={code} copy={false} className="rounded-none bg-transparent shadow-none" />
                      </ExampleTabs>
                    </section>
                  ))}
                </div>
              </ExampleGuide>
            </Section>
          )}

          {parts.length > 0 && (
            <Section title="Props">
              {parts.map(({ part, rest, props }) => (
                <div key={part} className="mt-8">
                  <h3 className="font-mono text-[15px] font-semibold">{part}</h3>
                  {props.length > 0 && (
                    <Reference
                      head={['Prop', 'Type', 'Default']}
                      rows={props.map(([name, type, fallback, text]) => [
                        <div key="name" className="min-w-44">
                          <code className="font-mono text-[13px] font-medium whitespace-nowrap text-foreground">{name}</code>
                          <p className="mt-1">{text}</p>
                        </div>,
                        <code key="type" className="block min-w-36 font-mono text-[13px]">{type}</code>,
                        <code key="default" className="font-mono text-[13px] whitespace-nowrap">{fallback || 'none'}</code>,
                      ])}
                    />
                  )}
                  {rest && <p className="mt-3 text-sm text-muted-foreground">{props.length > 0 ? 'Also takes' : 'Takes'} every prop of the {rest} element.</p>}
                </div>
              ))}
            </Section>
          )}

          {keys && (
            <Section title="Keyboard">
              <dl className="mt-5 divide-y rounded-xl border text-sm">
                {keys.map(([key, action]) => (
                  <div key={key} className="grid grid-cols-[9.5rem_1fr] items-center gap-4 px-4 py-3">
                    <dt><Kbd>{key}</Kbd></dt>
                    <dd className="text-muted-foreground">{action}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          )}

          <div className="mt-16 grid gap-4 border-t pt-8 sm:grid-cols-2">
            {prev ? (
              <Link href={`/components/${prev.name}/`} className="rounded-xl border p-4 hover:bg-muted">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><ArrowLeft size={15} /> Previous</span>
                <span className="mt-1 block font-semibold">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/components/${next.name}/`} className="rounded-xl border p-4 text-right hover:bg-muted">
                <span className="flex items-center justify-end gap-1.5 text-sm text-muted-foreground">Next <ArrowRight size={15} /></span>
                <span className="mt-1 block font-semibold">{next.title}</span>
              </Link>
            )}
          </div>
        </article>
        <aside className="hidden xl:block"><DocsToc /></aside>
      </main>
    </>
  );
}
