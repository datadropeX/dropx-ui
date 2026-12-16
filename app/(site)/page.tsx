import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'dropx-icons/react';
import { HomeShowcase } from '@/components/site/HomeShowcase';
import { PixelLogo } from '@/components/site/PixelLogo';
import { CommandLine } from '@/components/site/CopyButton';
import { Button } from '@/registry/dropx/ui/button';
import { pageMeta } from '@/lib/seo';
import { addCommand, ICONS_URL } from '@/lib/site';

export const metadata = pageMeta({
  description: 'Free MIT React components by DataDropX. Soft 3D depth, glass, smooth motion and matching DropX Icons. Copy them into your project with the shadcn CLI.',
  path: '/',
});

export default function Home() {
  return (
      <main>
        <section className="relative overflow-hidden">
          <div aria-hidden className="bg-lines fade-mask absolute inset-x-0 top-0 h-[560px] opacity-50" />
          <div className="wrap relative grid items-center gap-3 pt-8 pb-8 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pt-6">
            <div className="min-w-0 text-center lg:text-left">
              <a href={ICONS_URL} className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="size-1.5 rounded-full bg-brand" /> Built to work with DropX Icons <ArrowUpRight size={13} />
              </a>
              <h1 className="mx-auto max-w-2xl text-[40px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:mx-0 xl:text-[64px]">
                React components with real depth
              </h1>
              <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground lg:mx-0">
                Soft 3D layers. Smooth motion. Beautiful building blocks you can copy, customise and make your own.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button asChild variant="brand" size="lg"><Link href="/components/">Explore components <ArrowRight /></Link></Button>
                <Button asChild variant="outline" size="lg"><Link href="/docs/">Read the docs <ArrowUpRight /></Link></Button>
              </div>
              <div className="mx-auto mt-6 max-w-[520px] lg:mx-0">
                <CommandLine command={addCommand('button')} />
                <p className="mt-3 text-xs text-muted-foreground">React · Tailwind CSS v4 · Open source · MIT</p>
              </div>
            </div>
            <PixelLogo />
          </div>
        </section>

        <section id="install" className="wrap scroll-mt-28">
          <div className="flex flex-col gap-5 rounded-2xl border bg-subtle px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="shrink-0"><p className="eyebrow">Quick start</p><h2 className="mt-1 text-lg font-semibold tracking-tight">Your first component in minutes.</h2></div>
            <ol className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
              {['Set up shadcn', 'Add the theme', 'Pick a component'].map((step, i) => (
                <li key={step} className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full border bg-card font-mono text-[10px]">0{i + 1}</span>{step}</li>
              ))}
            </ol>
            <Link href="/docs/installation/" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand">Installation guide <ArrowRight size={16} /></Link>
          </div>
        </section>

        <HomeShowcase />
      </main>
  );
}
