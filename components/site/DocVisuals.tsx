import Link from 'next/link';
import { ArrowRight, Check, Close, FileCode, FolderOpen, UserCircle, type DropXIcon } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';
import { CopyButton } from './CopyButton';
import { Logo } from './Logo';

/** Pictures for the documentation, built from the real components and real numbers. */

/** A browser window around something live. */
export function Screen({ title = 'localhost:3000', children, className }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className="mt-5 overflow-hidden rounded-xl bg-muted">
      <figcaption className="flex items-center gap-3 px-4.5 pt-3.5 text-sm text-muted-foreground">
        <span aria-hidden className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-foreground/15" />)}</span>
        {title}
      </figcaption>
      <div className={cn('grid min-h-40 place-items-center p-6', className)}>{children}</div>
    </figure>
  );
}

type Leaf = { name: string; depth?: number; folder?: boolean; note?: string; fresh?: boolean };

/** The folder as it looks after a step. Fresh lines are the ones that step made or changed. */
export function FileTree({ title, files }: { title: string; files: Leaf[] }) {
  return (
    <figure className="mt-5 overflow-hidden rounded-xl bg-muted">
      <figcaption className="px-4.5 pt-3.5 text-sm text-muted-foreground">{title}</figcaption>
      <ul className="py-2 font-mono text-[13px]">
        {files.map(({ name, depth = 0, folder, note, fresh }) => {
          const Icon = folder ? FolderOpen : FileCode;
          return (
            <li key={`${depth}${name}`} className={cn('flex min-h-8 items-center gap-2.5 px-4 py-1', fresh && 'bg-success/8')} style={{ paddingLeft: 16 + depth * 20 }}>
              <span className={cn('shrink-0', !fresh && 'text-muted-foreground')}><Icon size={16} /></span>
              <span className={cn(!fresh && 'text-muted-foreground')}>{name}</span>
              {note && <span className="hidden truncate font-sans text-muted-foreground sm:inline">{note}</span>}
              {fresh && <span className="ml-auto shrink-0 font-sans text-xs font-medium text-success">new</span>}
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

/** How a component travels: registry, command, project. */
export function HowItWorks() {
  const box = 'flex min-w-0 flex-col rounded-2xl bg-muted p-6';
  const arrow = <span aria-hidden className="grid place-items-center text-muted-foreground"><ArrowRight size={22} className="rotate-90 md:rotate-0" /></span>;
  return (
    <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto_1.15fr_auto_1fr]">
      <div className={box}>
        <p className="text-lg font-semibold tracking-[-0.025em]">1. You pick</p>
        <p className="mt-1 text-[15px] leading-normal text-muted-foreground">A component or a whole block from this site.</p>
        <div className="mt-auto pt-5">
          <span className="inline-flex items-center gap-2 rounded-lg bg-card px-3 py-2 shadow-dx-1 font-mono text-[13px]"><Logo size={15} animate={false} /> button</span>
        </div>
      </div>
      {arrow}
      <div className={box}>
        <p className="text-lg font-semibold tracking-[-0.025em]">2. One command copies it</p>
        <p className="mt-1 text-[15px] leading-normal text-muted-foreground">You run it, or your AI tool does.</p>
        <div className="mt-auto pt-5"><p className="rounded-lg bg-foreground px-3 py-2.5 font-mono text-xs leading-relaxed break-words text-background">npx shadcn add @dropx/button</p></div>
      </div>
      {arrow}
      <div className={box}>
        <p className="text-lg font-semibold tracking-[-0.025em]">3. The code is yours</p>
        <p className="mt-1 text-[15px] leading-normal text-muted-foreground">A normal file in components/ui. Edit anything in it.</p>
        <div className="mt-auto pt-5"><span className="inline-flex items-center gap-2 rounded-lg bg-card px-3 py-2 shadow-dx-1 font-mono text-[13px]"><FileCode size={16} /> button.tsx</span></div>
      </div>
    </div>
  );
}

/** Steps of a page as a row you can jump from. */
export function StepStrip({ steps }: { steps: { icon: DropXIcon; title: string; text: string; href: string }[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {steps.map(({ icon: Icon, title, text, href }, i) => (
        <li key={title}>
          <a href={href} className="group flex h-full gap-4 rounded-2xl bg-muted p-5 outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring xl:flex-col">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card shadow-dx-1 group-hover:text-brand"><Icon size={20} /></span>
            <span><span className="block font-semibold">{i + 1}. {title}</span><span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{text}</span></span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** A big choice between ways of working. */
export function Choice({ icon: Icon, title, text, steps, children }: { icon: DropXIcon; title: string; text: string; steps: string[]; children: React.ReactNode }) {
  return (
    <div className="flex flex-col rounded-2xl bg-muted p-6 sm:p-7">
      <Icon size={26} />
      <h3 className="mt-4 text-[23px] leading-tight font-semibold tracking-[-0.035em]">{title}</h3>
      <p className="mt-1 leading-relaxed text-muted-foreground">{text}</p>
      <ol className="mt-5 mb-7 grid gap-2.5">
        {steps.map((step, i) => <li key={step} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-md bg-card text-[13px] font-semibold tabular-nums">{i + 1}</span>{step}</li>)}
      </ol>
      <div className="mt-auto flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

/** One request to an AI tool, with what comes back. */
export function Ask({ good, ask, result }: { good?: boolean; ask: string; result: string[] }) {
  return (
    <div className="flex flex-col rounded-2xl bg-muted">
      <p className={cn('flex items-center gap-2 px-5 pt-4.5 font-semibold', good ? 'text-success' : 'text-destructive')}>{good ? <Check size={17} /> : <Close size={17} />}<span className="text-foreground">{good ? 'Ask like this' : 'Not like this'}</span></p>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex gap-3"><UserCircle size={20} className="mt-2 shrink-0" /><p className="rounded-2xl rounded-tl-md bg-card px-4 py-2.5 text-[15px] leading-relaxed">{ask}</p></div>
        <ul className="grid gap-2 text-sm text-muted-foreground">{result.map((line) => <li key={line} className="flex gap-2.5"><ArrowRight size={15} className="mt-0.5 shrink-0" />{line}</li>)}</ul>
      </div>
    </div>
  );
}

/** A request ready to copy. */
export function PromptCard({ title, prompt, uses }: { title: string; prompt: string; uses: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col rounded-2xl bg-muted p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-semibold tracking-[-0.025em]">{title}</h3><CopyButton ai value={prompt} label="Copy" ariaLabel={`Copy the request: ${title}`} /></div>
      <p className="mt-3 mb-5 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">{prompt}</p>
      <p className="mt-auto flex flex-wrap gap-1.5">{uses.map(({ label, href }) => <Link key={href} href={href} className="rounded-md bg-card px-2.5 py-1 text-sm font-medium transition-colors hover:text-brand">{label}</Link>)}</p>
    </div>
  );
}

const about = (tokens: number) => (Math.round(tokens / 10) * 10).toLocaleString('en-US');

/** Tokens to write a block against tokens to use it. The numbers come from the files, see lib/markdown.ts. */
export function TokenCompare({ rows }: { rows: { name: string; title: string; write: number; use: number }[] }) {
  const most = Math.max(...rows.map((row) => row.write));
  return (
    <figure className="mt-6 rounded-2xl bg-muted p-5 sm:p-7">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <span className="font-semibold">Tokens for one section</span>
        <span className="flex gap-4 text-[13px] text-muted-foreground"><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px] bg-muted-foreground/35" />AI writes the code</span><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px] bg-brand" />AI uses the block</span></span>
      </figcaption>
      <ul className="mt-5 grid gap-5">
        {rows.map(({ name, title, write, use }) => (
          <li key={name} className="grid gap-x-5 gap-y-2 sm:grid-cols-[130px_1fr] sm:items-center">
            <Link href={`/blocks/${name}/`} className="text-sm font-medium underline-offset-4 hover:underline">{title}</Link>
            <div className="grid gap-[3px] text-xs tabular-nums">
              {([[write, 'bg-muted-foreground/35', 'written by AI'], [use, 'bg-brand', 'with the block']] as const).map(([value, fill, label]) => (
                <div key={label} className="flex items-center gap-2.5"><span className={cn('h-3.5 rounded-r-[4px]', fill)} style={{ width: `${Math.max(0.6, (value / most) * 78)}%` }} /><span className="whitespace-nowrap">{about(value)}<span className="sr-only"> tokens {label}</span></span></div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
