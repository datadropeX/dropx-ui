import type { Metadata } from 'next';
import Link from 'next/link';
import { AiPrompt, ChartLine, Check, DeployRocket, FileText } from 'dropx-icons/react';
import { Ask, PromptCard, StepStrip, TokenCompare } from '@/components/site/DocVisuals';
import { C, DocHead, Note, P, Reference, Section, Step, Steps } from '@/components/site/Doc';
import { CodeBlock } from '@/components/site/CodeBlock';
import { Command } from '@/components/site/Command';
import { blockMarkdown, componentMarkdown, llmsFull, llmsIndex, projectRules, setupPrompt, tokenCost, tokens } from '@/lib/markdown';
import { getBlock, getItem, SITE_URL } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Build with AI', description: 'Use DropX UI with Claude, Cursor, Codex or VS Code: one setup message, requests to copy, and fewer tokens.', path: '/docs/ai/', picture: 'docs-ai' });

const block = 'mt-5 border bg-subtle shadow-none';
const round = (value: number) => (value > 2000 ? `${Math.round(value / 1000)}k` : (Math.round(value / 100) * 100).toLocaleString('en-US'));

const uses = (...names: string[]) => names.map((name) => ({ label: (getBlock(name) ?? getItem(name))!.title, href: `/${getBlock(name) ? 'blocks' : 'components'}/${name}/` }));

const requests = [
  { title: 'A landing page', uses: uses('navbar-menu', 'hero-product', 'pricing-toggle', 'faq-split', 'footer-newsletter'), prompt: 'Build the home page for [my business, one line].\nUse these DropX blocks in this order: @dropx/navbar-menu, @dropx/hero-product, @dropx/pricing-toggle, @dropx/faq-split, @dropx/footer-newsletter.\nPass my own text through the props. Ask me for anything you are missing.' },
  { title: 'An online shop', uses: uses('product-grid', 'product-detail', 'checkout-summary', 'order-tracking'), prompt: 'Build a shop that sells [my products].\nPages: /shop with @dropx/product-grid, /shop/[slug] with @dropx/product-detail, /checkout with @dropx/checkout-summary, /orders/[id] with @dropx/order-tracking.\nPut the products in one data file and pass them as props.' },
  { title: 'An admin area', uses: uses('dashboard-shell', 'orders-table', 'team-members', 'settings-profile'), prompt: 'Build an admin area for [my business].\nUse @dropx/dashboard-shell for the first page, @dropx/orders-table for /orders, @dropx/team-members for /team and @dropx/settings-profile for /settings.\nRead the data from [my API or database].' },
  { title: 'Change an old page', uses: uses('button', 'input', 'dialog'), prompt: 'Restyle [file or page] with DropX UI. Keep what it does exactly the same.\nReplace buttons, fields and dialogs with the @dropx ones, and icons with dropx-icons/react.\nUse colour tokens, not hex colours. Show me the list of changes first.' },
];

export default function AiPage() {
  const size = { index: tokens(llmsIndex()), all: tokens(llmsFull()), button: tokens(componentMarkdown(getItem('button')!)), detail: tokens(blockMarkdown(getBlock('product-detail')!)) };
  const costs = tokenCost(['dashboard-shell', 'orders-table', 'checkout-summary', 'product-detail']).sort((a, b) => b.write - a.write);

  return (
    <>
      <DocHead title="Build with AI">
        Let your AI tool pick finished parts instead of writing each one. You get the same look every time, and you pay for far fewer tokens.
      </DocHead>

      <StepStrip
        steps={[
          { icon: AiPrompt, title: 'Set up once', text: 'Paste one message into your tool.', href: '#set-up-once' },
          { icon: FileText, title: 'Ask by name', text: 'Say which blocks to use.', href: '#ask-for-a-page' },
          { icon: Check, title: 'Check it', text: 'Look at the page, then connect your data.', href: '#check-the-result' },
          { icon: DeployRocket, title: 'Keep going', text: 'The rules file keeps new pages in style.', href: '#keep-your-project-in-style' },
        ]}
      />

      <Section title="Why it saves tokens">
        <P>An AI tool charges for what it reads and for what it writes, and writing usually costs more. When it makes an order list from nothing, it writes every line. With a block, it reads a short guide and writes two lines. The command brings the rest.</P>
        <TokenCompare rows={costs} />
        <P>The grey bar counts only the block&apos;s own file. The buttons, tables and menus inside it would come on top. These are estimates, at four characters a token; your tool may count a little differently.</P>
        <Note><strong>There is one fixed cost.</strong> To know what exists, the tool reads the list once per chat, about {round(size.index)} tokens. Name the block yourself and it can skip even that.</Note>
      </Section>

      <Section title="Set up once">
        <P>Open your project in Claude Code, Cursor, Codex or any tool that can run commands. Copy this and send it. It connects DropX UI, adds the theme, and saves the rules for later chats.</P>
        <CodeBlock lang="md" title="Send this to your AI tool" code={setupPrompt} className={`${block} [&_pre]:whitespace-pre-wrap [&_code]:whitespace-pre-wrap`} />
        <P>Would you rather run the commands yourself? Follow the <Link href="/docs/installation/">installation guide</Link> and come back here.</P>
      </Section>

      <Section title="Ask for a page">
        <P>The more exact you are, the less the tool guesses. Find what you like under <Link href="/blocks/">Blocks</Link>, then say its name.</P>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Ask ask="Make me a nice modern checkout page." result={['Writes hundreds of lines', 'Looks different from your other pages', 'You send it back three times']} />
          <Ask good ask="Make /checkout with @dropx/checkout-summary. Send the order to /api/orders in onPay." result={['Installs the block with one command', 'Writes only your data and the request', 'Errors, loading and phone size are done']} />
        </div>
      </Section>

      <Section title="Requests to copy">
        <P>Change the parts in [brackets] to yours.</P>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">{requests.map((request) => <PromptCard key={request.title} {...request} />)}</div>
        <P>For a single piece, open its page and press <strong>Copy for AI</strong>. It copies the rules, every prop and the install command. Each example has its own button too.</P>
      </Section>

      <Section title="What your tool should read">
        <P>These are plain text files made from the same source as the pages. Give the smallest one that does the job.</P>
        <Reference
          head={['File', 'What is inside', 'Tokens, about']}
          rows={[
            [<a key="a" className="font-mono text-[13px] font-medium text-brand" href="/md/product-detail.md">/md/product-detail.md</a>, 'One block: its props and how to import it', round(size.detail)],
            [<a key="b" className="font-mono text-[13px] font-medium text-brand" href="/md/button.md">/md/button.md</a>, 'One component: props and examples', round(size.button)],
            [<a key="c" className="font-mono text-[13px] font-medium text-brand" href="/llms.txt">/llms.txt</a>, 'The rules and a list of everything', round(size.index)],
            [<a key="d" className="font-mono text-[13px] font-medium text-brand" href="/llms-full.txt">/llms-full.txt</a>, 'Every component in full. Only for tools that cannot open links', round(size.all)],
          ]}
        />
      </Section>

      <Section title="Let it search by itself">
        <P>This step is optional. The shadcn CLI has an MCP server, a small helper that lets your tool search DropX UI and install from it without you pasting anything.</P>
        <Steps>
          <Step title="Connect the registry">
            <P>The setup message has already done this. If you skipped it, run:</P>
            <Command>{`npx shadcn@latest registry add "@dropx=${SITE_URL}/r/{name}.json"`}</Command>
          </Step>
          <Step title="Turn on the server">
            <P>Use the name of your tool: <C>claude</C>, <C>cursor</C>, <C>vscode</C>, <C>codex</C> or <C>opencode</C>.</P>
            <Command>npx shadcn@latest mcp init --client claude</Command>
          </Step>
          <Step title="Restart the tool and try it">
            <CodeBlock lang="text" code="Which blocks in @dropx are good for a clinic? Don't install yet." className={block} />
          </Step>
        </Steps>
      </Section>

      <Section title="Keep your project in style">
        <P>The setup message puts this in <C>CLAUDE.md</C> or <C>AGENTS.md</C>. Your tool reads that file at the start of each chat, so it keeps using DropX UI. For Cursor, you can also save it as a project rule.</P>
        <CodeBlock lang="md" title="CLAUDE.md or AGENTS.md" code={projectRules} className={`${block} [&_pre]:whitespace-pre-wrap [&_code]:whitespace-pre-wrap`} />
      </Section>

      <Section title="Check the result">
        <P>The files give your tool the right facts. They don&apos;t check its work, so look at these before you go live.</P>
        <Reference
          head={['You see', 'Send this']}
          rows={[
            ['A prop that does not exist', <>Read <C>/md/&lt;name&gt;.md</C> again and use only the props in it.</>],
            ['Icons that do not match', <>Replace every icon with one from <C>dropx-icons/react</C>.</>],
            ['No depth, or grey buttons', <>Install <C>@dropx/theme</C>. It is missing.</>],
            ['Example names and prices', 'Replace the example content. Pass my data through the props.'],
            ['Buttons that do nothing', <>Connect <C>onPay</C>, <C>onSend</C> and the other handlers to my server.</>],
          ]}
        />
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><ChartLine size={17} /> Start a new chat for each page. Old messages are read again every time, and they cost tokens too.</p>
      </Section>
    </>
  );
}
