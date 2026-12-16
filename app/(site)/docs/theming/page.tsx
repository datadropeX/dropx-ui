import type { Metadata } from 'next';
import { C, DocHead, P, Reference, Section } from '@/components/site/Doc';
import { CodeBlock } from '@/components/site/CodeBlock';
import { ThemeLab } from '@/components/site/ThemeLab';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Theming', description: 'Change the DropX UI brand colour, radius, depth and dark mode from one CSS file.', path: '/docs/theming/', picture: 'docs' });

const block = 'mt-5 border bg-subtle shadow-none';

const depth = [
  ['shadow-dx-1', 'Rows, fields, small cards'],
  ['shadow-dx-2', 'Cards that should stand out'],
  ['shadow-dx-3', 'Dialogs, menus, hero pieces'],
] as const;

export default function ThemingPage() {
  return (
    <>
      <DocHead title="Theming">Colours, corners and shadows come from variables in your main CSS file. Change one and every component follows.</DocHead>

      <Section title="Try it here">
        <P>Pick a colour and corners. The parts below are the real components. Copy the CSS when you like it.</P>
        <ThemeLab />
      </Section>

      <Section title="Use your brand colour">
        <P>Find these names in <C>app/globals.css</C> (Vite: <C>src/index.css</C>) and change the values. <C>:root</C> is light mode and <C>.dark</C> is dark mode. <C>--brand</C> and <C>--brand-2</C> make the gradient on brand buttons.</P>
        <CodeBlock title="app/globals.css" lang="css" code={`:root {\n  --brand: #0b7a5a;\n  --brand-2: #0f8f6a;\n  --ring: #0b7a5a;\n  --accent: #e6f7f0;\n  --accent-foreground: #0b7a5a;\n}\n\n.dark {\n  --brand: #12855f;\n  --brand-2: #0f8f6a;\n  --ring: #5fe0b5;\n  --accent: #10362a;\n  --accent-foreground: #8be8c8;\n}`} className={block} />
        <P>Your changes stay when you add more components. Adding <C>@dropx/theme</C> again resets them.</P>
      </Section>

      <Section title="Colour names">
        <P>Use them as Tailwind classes, like <C>bg-card</C>, <C>text-muted-foreground</C> or <C>border-brand</C>.</P>
        <Reference
          head={['Name', 'Used for']}
          rows={[
            [<C key="1">background, foreground</C>, 'The page and its text'],
            [<C key="2">card, popover</C>, 'Raised surfaces and floating ones'],
            [<C key="3">primary</C>, 'The default button'],
            [<C key="4">brand, brand-2</C>, 'Your colour and the end of its gradient'],
            [<C key="5">accent</C>, 'The selected item, such as the current page'],
            [<C key="6">muted</C>, 'Quiet fills. Use muted-foreground for secondary text'],
            [<C key="7">success, warning, destructive</C>, 'Status'],
            [<C key="8">border, input, ring</C>, 'Lines, field edges and the focus ring'],
          ]}
        />
      </Section>

      <Section title="Depth">
        <P>Three shadow levels give DropX its raised look. Each has a light top edge, so it also reads in dark mode.</P>
        <div className="mt-5 grid gap-5 rounded-xl border bg-subtle p-6 sm:grid-cols-3">
          {depth.map(([name, use]) => (
            <div key={name} className="rounded-xl bg-card p-5" style={{ boxShadow: `var(--dx-${name.replace('-dx', '')})` }}>
              <p className="font-mono text-[13px] font-medium">{name}</p>
              <p className="mt-2 text-sm text-muted-foreground">{use}</p>
            </div>
          ))}
        </div>
        <P>There is also <C>shadow-dx-inset</C> for pressed-in areas, <C>dx-glass</C> for frosted surfaces and <C>dx-brand-gradient</C> for your gradient.</P>
      </Section>

      <Section title="Corners">
        <P><C>--radius</C> sets how round everything is. The other sizes are worked out from it.</P>
        <CodeBlock lang="css" code={`:root {\n  --radius: 0.5rem; /* default is 0.875rem */\n}`} className={block} />
      </Section>

      <Section title="Dark mode">
        <P>Dark mode turns on when <C>{'<html>'}</C> has the class <C>dark</C>. Next.js projects made with the shadcn command come with <C>theme-provider.tsx</C>, which handles that class for you. To add a switch there:</P>
        <CodeBlock title="components/theme-switch.tsx" code={`"use client"\n\nimport { useTheme } from "next-themes"\nimport { DarkMode } from "dropx-icons/react"\nimport { Button } from "@/components/ui/button"\n\nexport function ThemeSwitch() {\n  const { resolvedTheme, setTheme } = useTheme()\n  return (\n    <Button\n      variant="outline"\n      size="icon"\n      aria-label="Switch theme"\n      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}\n    >\n      <DarkMode />\n    </Button>\n  )\n}`} className={block} />
      </Section>
    </>
  );
}
