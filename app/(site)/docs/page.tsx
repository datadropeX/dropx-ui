import type { Metadata } from 'next';
import Link from 'next/link';
import { AiChat, AiSparkle, ArrowRight, Bag, Cart, Code, DeliveryTruck, Heart, Notification, TakaSign } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Switch } from '@/registry/dropx/ui/switch';
import { CopyButton } from '@/components/site/CopyButton';
import { Choice, HowItWorks } from '@/components/site/DocVisuals';
import { C, DocHead, P, Reference, Section } from '@/components/site/Doc';
import { setupPrompt } from '@/lib/markdown';
import { getBlocks, getItems } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Documentation', description: 'What DropX UI is, how it works, and the two ways to start: with an AI tool or by hand.', path: '/docs/', picture: 'docs' });

export default function DocsPage() {
  const parts = [
    { name: 'Theme', text: 'Colours, shadows, corners and motion. Install it once and everything follows.', href: '/docs/theming/', picture: <div className="flex">{['bg-brand', 'bg-brand-2', 'bg-foreground', 'bg-accent', 'bg-success'].map((colour) => <span key={colour} className={`-ml-2 size-11 rounded-full border-2 border-card first:ml-0 ${colour}`} />)}</div> },
    { name: `${getItems().length} components`, text: 'Buttons, fields, menus and more. They land in components/ui.', href: '/components/', picture: <div className="flex items-center gap-3"><Button asChild variant="brand" size="sm"><span>Save</span></Button><Badge variant="success" dot="pulse">Live</Badge><Switch defaultChecked tabIndex={-1} aria-label="Example switch" /></div> },
    { name: `${getBlocks().length} blocks`, text: 'Whole sections: checkout, dashboard, invoice. They land in components/blocks.', href: '/blocks/', picture: <div className="grid w-44 gap-1.5 rounded-lg border bg-card p-2"><span className="h-2 w-16 rounded bg-foreground/70" /><span className="grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-9 rounded bg-muted" />)}</span><span className="h-3 w-12 rounded bg-brand" /></div> },
    { name: 'DropX Icons', text: '500 icons in the same style. They install by themselves.', href: '/docs/icons/', picture: <div className="flex gap-4">{[Cart, Bag, DeliveryTruck, TakaSign, Heart, Notification].map((Icon, i) => <Icon key={i} size={24} />)}</div> },
  ];
  return (
    <>
      <DocHead title="Introduction">
        DropX UI gives you finished React components and page sections. You copy the code into your project, by hand or through your AI tool, and from then on it is yours.
      </DocHead>

      <Section title="How it works">
        <HowItWorks />
        <P>The command is the <strong>shadcn CLI</strong>, a small free tool that copies files. DropX UI is a library it can read from. There is no package to keep updated and no account to make.</P>
      </Section>

      <Section title="Choose how you want to start">
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Choice icon={AiChat} title="My AI tool writes the code" text="Claude Code, Cursor, Codex and others. It runs the commands for you." steps={['Copy the setup message', 'Paste it into your AI tool', 'Ask for the page you want']}>
            <CopyButton ai value={setupPrompt} label="Copy setup message" className="h-10 px-4 text-sm" />
            <Button asChild variant="ghost"><Link href="/docs/ai/">AI guide <ArrowRight /></Link></Button>
          </Choice>
          <Choice icon={Code} title="I write the code" text="You know React a little and like to place things yourself." steps={['Run three commands', 'Import a component', 'Change what you want']}>
            <Button asChild><Link href="/docs/installation/">Installation <ArrowRight /></Link></Button>
            <Button asChild variant="ghost"><Link href="/docs/usage/">Usage</Link></Button>
          </Choice>
        </div>
      </Section>

      <Section title="What you get">
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {parts.map(({ name, text, href, picture }) => (
            <li key={name}>
              <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card outline-none transition-colors hover:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring">
                <span aria-hidden inert className="grid h-28 place-items-center border-b bg-subtle">{picture}</span>
                <span className="p-5"><span className="flex items-center gap-1.5 font-semibold">{name} <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></span><span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{text}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Component or block?">
        <P>Start from the biggest piece that fits. It is less work for you and for your AI tool.</P>
        <Reference
          head={['You want', 'Take', 'For example']}
          rows={[
            ['A whole part of a page', <Link key="1" href="/blocks/" className="font-medium text-brand">A block</Link>, 'Checkout, pricing, order list, invoice'],
            ['One thing inside a page', <Link key="2" href="/components/" className="font-medium text-brand">A component</Link>, 'Button, dialog, date field, switch'],
            ['A picture that explains', <Link key="3" href="/docs/icons/" className="font-medium text-brand">An icon</Link>, 'Cart, delivery truck, taka sign'],
            ['Your own colours', <Link key="4" href="/docs/theming/" className="font-medium text-brand">The theme</Link>, 'One change in globals.css'],
          ]}
        />
      </Section>

      <Section title="What you need">
        <P>React 19, Tailwind CSS v4 and TypeScript. Next.js and Vite both work. Starting from an empty folder? The first install step makes all of it for you. You need <a href="https://nodejs.org">Node.js</a> 20 or newer on your computer.</P>
        <P>Do you already use shadcn? DropX uses the same colour names, like <C>background</C>, <C>primary</C> and <C>border</C>, so the components you have pick up the new look.</P>
      </Section>

      <Section title="Licence">
        <P>MIT: free for personal, client and paid work. Names, prices and numbers in the examples are made up. Forms and payments do nothing until you connect them to your own server.</P>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><AiSparkle size={17} /> Every component and block page has a Copy for AI button.</p>
      </Section>
    </>
  );
}
