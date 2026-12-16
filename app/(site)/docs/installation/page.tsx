import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Code, Link as LinkIcon, Package, Terminal } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { CopyButton } from '@/components/site/CopyButton';
import { FileTree, Screen, StepStrip } from '@/components/site/DocVisuals';
import { C, DocHead, Note, P, Reference, Section, Step, Steps } from '@/components/site/Doc';
import { Command } from '@/components/site/Command';
import { CodeBlock } from '@/components/site/CodeBlock';
import { setupPrompt } from '@/lib/markdown';
import { SITE_URL } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Installation', description: 'Set up shadcn and DropX UI from scratch in Next.js or Vite, or add DropX UI to a project you already have.', path: '/docs/installation/', picture: 'docs' });

const block = 'mt-5 border bg-subtle shadow-none';

export default function InstallationPage() {
  return (
    <>
      <DocHead title="Installation">From an empty folder to a working DropX button. Already have a shadcn project? Start at step 2.</DocHead>

      <StepStrip
        steps={[
          { icon: Terminal, title: 'Make a project', text: 'One command, Next.js or Vite.', href: '#create-a-project' },
          { icon: LinkIcon, title: 'Connect DropX', text: 'Save the address once.', href: '#connect-the-registry' },
          { icon: Package, title: 'Add the theme', text: 'Colours, icons and a button.', href: '#add-the-theme' },
          { icon: Code, title: 'Use it', text: 'Import, and look in the browser.', href: '#use-it' },
        ]}
      />
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-subtle px-5 py-4">
        <p className="text-[15px] text-muted-foreground"><strong className="font-semibold text-foreground">Using an AI tool?</strong> One message does all four steps.</p>
        <CopyButton ai value={setupPrompt} label="Copy setup message" />
      </div>

      <Section title="Set up">
        <Steps>
          <Step id="create-a-project" title="Create a project with shadcn">
            <P>This makes a new app with React, Tailwind CSS v4 and shadcn ready to go. Change <C>my-shop</C> to your own name.</P>
            <P>Open a terminal in the folder where you keep your projects.</P>
            <P><strong>Next.js</strong></P>
            <Command>npx shadcn@latest init -t next -b radix -p nova -n my-shop</Command>
            <P><strong>Vite</strong></P>
            <Command>npx shadcn@latest init -t vite -b radix -p nova -n my-shop</Command>
            <P>Then go into the folder:</P>
            <CodeBlock lang="bash" code="cd my-shop" className={block} />
            <FileTree title="What you have now, in Next.js" files={[
              { name: 'my-shop', folder: true, fresh: true },
              { name: 'app', depth: 1, folder: true, fresh: true, note: 'your pages' },
              { name: 'globals.css', depth: 2, fresh: true, note: 'colours and shadows' },
              { name: 'page.tsx', depth: 2, fresh: true, note: 'the home page' },
              { name: 'components/ui', depth: 1, folder: true, fresh: true, note: 'components land here' },
              { name: 'components.json', depth: 1, fresh: true, note: 'shadcn settings' },
            ]} />
            <Note><strong>Have an app without shadcn?</strong> Add Tailwind CSS v4 to it first, then run <C>npx shadcn@latest init</C> inside its folder.</Note>
          </Step>
          <Step id="connect-the-registry" title="Connect the DropX registry">
            <P>This saves the address in <C>components.json</C>, so you can write <C>@dropx/button</C> instead of a full link.</P>
            <Command>{`npx shadcn@latest registry add "@dropx=${SITE_URL}/r/{name}.json"`}</Command>
            <P>Open <C>components.json</C> and you will find this in it:</P>
            <CodeBlock title="components.json" lang="json" code={`"registries": {\n  "@dropx": "${SITE_URL}/r/{name}.json"\n}`} className={block} />
          </Step>
          <Step id="add-the-theme" title="Add the theme and your first component">
            <Command>npx shadcn@latest add "@dropx/theme" "@dropx/button" --overwrite -y</Command>
            <P>The theme adds the DropX colours, shadows and motion to your CSS file and installs <Link href="/docs/icons/">DropX Icons</Link>. <C>--overwrite</C> is needed this one time, because shadcn has already made its own button.</P>
            <FileTree title="What changed" files={[
              { name: 'app/globals.css', fresh: true, note: 'DropX colours, depth and motion' },
              { name: 'components/ui/button.tsx', fresh: true, note: 'the DropX button' },
              { name: 'lib/utils.ts', note: 'joins class names' },
              { name: 'package.json', fresh: true, note: 'dropx-icons and what the button needs' },
            ]} />
            <Note><strong>Already have a styled project?</strong> This step replaces your colour variables and your <C>button.tsx</C>. Commit your work first so you can compare.</Note>
          </Step>
          <Step id="use-it" title="Use it">
            <CodeBlock title="app/page.tsx" code={`import { ArrowRight } from "dropx-icons/react"\nimport { Button } from "@/components/ui/button"\n\nexport default function Page() {\n  return (\n    <Button variant="brand">\n      Get started <ArrowRight />\n    </Button>\n  )\n}`} className={block} />
            <P>In Vite, put this in <C>src/App.tsx</C> and name the function <C>App</C>. Then start the app:</P>
            <Command>npm run dev</Command>
            <P>Open <C>localhost:3000</C> (Vite: <C>localhost:5173</C>). You should see this. Press it: it goes down a little.</P>
            <Screen><Button variant="brand">Get started <ArrowRight /></Button></Screen>
          </Step>
        </Steps>
      </Section>

      <Section title="Add more components">
        <P>Name as many as you like. Anything they depend on comes with them, including other DropX components and npm packages.</P>
        <Command>npx shadcn@latest add "@dropx/input" "@dropx/select" "@dropx/dialog"</Command>
        <P>Blocks work the same way:</P>
        <Command>npx shadcn@latest add "@dropx/pricing-toggle"</Command>
        <P>If the CLI asks to overwrite a file you have edited, answer no to keep your version. Every page under <Link href="/components/">Components</Link> and <Link href="/blocks/">Blocks</Link> also has a command with the full link, which works without step 2.</P>
      </Section>

      <Section title="Two components need a home">
        <P>Toast and Tooltip work from anywhere in your app, so each needs one line near the root. Install them, then add this.</P>
        <Command>npx shadcn@latest add "@dropx/toast" "@dropx/tooltip"</Command>
        <CodeBlock title="app/layout.tsx" code={`import { Toaster } from "@/components/ui/toast"\nimport { TooltipProvider } from "@/components/ui/tooltip"\n\n// Inside <body>, around what is already there:\n<TooltipProvider>{children}</TooltipProvider>\n<Toaster />`} className={block} />
        <P>In Vite, wrap <C>{'<App />'}</C> the same way in <C>src/main.tsx</C>.</P>
      </Section>

      <Section title="Where the files go">
        <Reference
          head={['Path', 'What is there']}
          rows={[
            [<C key="a">components/ui</C>, 'Components. Yours to edit.'],
            [<C key="b">components/blocks</C>, 'Blocks. Change the words, prices and images here.'],
            [<C key="c">lib/utils.ts</C>, <>The <C>cn</C> helper that joins class names.</>],
            [<C key="d">app/globals.css</C>, <>Theme colours, shadows and animations. In Vite: <C>src/index.css</C>.</>],
            [<C key="e">components.json</C>, 'shadcn settings and the DropX address.'],
          ]}
        />
        <P>In Vite, the first three sit inside <C>src</C>.</P>
      </Section>

      <Section title="If something looks wrong">
        <Reference
          head={['You see', 'Do this']}
          rows={[
            ['A button with no depth or purple', <>The theme is missing. Run step 3 again.</>],
            [<>Cannot find module <C>@/components/ui/…</C></>, <>That component is not installed. Add it with <C>shadcn add</C>.</>],
            [<>Unknown registry <C>@dropx</C></>, 'Run step 2 inside the project folder.'],
            ['Toasts never appear', <><C>{'<Toaster />'}</C> is not in your layout.</>],
            ['Event handlers cannot be passed to Client Component props', <>Put <C>&quot;use client&quot;</C> at the top of the file that has <C>onClick</C>.</>],
          ]}
        />
      </Section>
    </>
  );
}
