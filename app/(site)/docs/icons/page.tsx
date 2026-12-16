import type { Metadata } from 'next';
import { AiSparkle, Bag, Cart, CashOnDelivery, DeliveryTruck, Heart, MobilePayment, Notification, PaymentSuccess, Search, Settings, TakaSign } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { C, DocHead, Note, P, Reference, Section } from '@/components/site/Doc';
import { CodeBlock } from '@/components/site/CodeBlock';
import { Command } from '@/components/site/Command';
import { ICONS_URL } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Icons', description: 'DropX Icons install with DropX UI. How to use, size, colour and animate them.', path: '/docs/icons/', picture: 'docs' });

const block = 'mt-5 border bg-subtle shadow-none';
const sample = [Cart, Bag, DeliveryTruck, CashOnDelivery, MobilePayment, TakaSign, PaymentSuccess, Notification, Heart, Search, Settings, AiSparkle];
const variants = ['outline', 'solid', 'duotone'] as const;

export default function IconsPage() {
  return (
    <>
      <DocHead title="Icons">500 icons drawn to match the components. There is nothing to set up: they arrive with the theme, and the components already use them.</DocHead>

      <div className="divide-y rounded-xl border bg-subtle">
        {variants.map((variant) => (
          <div key={variant} className="grid gap-4 px-5 py-5 sm:grid-cols-[80px_1fr] sm:items-center">
            <p className="font-mono text-[13px] text-muted-foreground">{variant}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-4">{sample.map((Icon, i) => <Icon key={i} size={26} variant={variant} animate />)}</div>
          </div>
        ))}
      </div>

      <Section title="Already installed">
        <P>When you add <C>@dropx/theme</C>, or any DropX component, the CLI installs the <C>dropx-icons</C> package too. The tick in Select, the cross in Dialog and the arrows in Pagination all come from it.</P>
        <P>To use the icons in a project without DropX UI:</P>
        <Command>npm install dropx-icons</Command>
        <Note><strong>Using shadcn&apos;s own components as well?</strong> Those import from <C>lucide-react</C>. Both packages can sit side by side. To match the look, change the import in that file to <C>dropx-icons/react</C> and pick the matching name.</Note>
      </Section>

      <Section title="Use an icon">
        <P>Import it by name. Inside a button, badge or menu item it gets the right size by itself.</P>
        <CodeBlock code={`import { Cart } from "dropx-icons/react"\nimport { Button } from "@/components/ui/button"\n\n<Button><Cart /> Add to cart</Button>\n\n<Cart size={32} variant="duotone" className="text-brand!" />`} className={block} />
        <P>Find names at <a href={ICONS_URL}>icon.datadropx.net</a>. Icons also work in server components, and bundlers keep only the ones you import.</P>
      </Section>

      <Section title="In blocks">
        <P>Every block takes all its icons from this package, and the build stops if one does not. Each block page lists the icons it uses, with an import you can copy. When you add your own, pick from the same set so the line weight stays equal.</P>
      </Section>

      <Section title="Options">
        <Reference
          head={['Prop', 'Default', 'What it does']}
          rows={[
            [<C key="1">size</C>, '24', 'Width and height in pixels'],
            [<C key="2">variant</C>, 'outline', 'outline, solid or duotone'],
            [<C key="3">strokeWidth</C>, '1.5', 'Line thickness'],
            [<C key="4">color</C>, 'text colour', 'Any CSS colour, such as var(--brand). A text class needs an exclamation mark: text-brand!'],
            [<C key="5">animate</C>, 'off', 'Moves on hover. Use "loop" to keep it moving'],
            [<C key="6">title</C>, 'none', 'Name read by screen readers. Without it the icon is hidden from them'],
          ]}
        />
      </Section>

      <Section title="Motion with the button">
        <P>An icon with <C>animate</C> moves when the pointer is on the icon. Add <C>dx-trigger</C> to the parent to play it when the whole button is hovered or focused.</P>
        <div className="mt-5 rounded-xl border bg-subtle p-6"><Button variant="outline" className="dx-trigger"><Notification animate /> Hover this button</Button></div>
        <CodeBlock code={`<Button variant="outline" className="dx-trigger">\n  <Notification animate /> Hover this button\n</Button>`} className={block} />
      </Section>

      <Section title="One style for the whole app">
        <P>Wrap your app in the provider to set defaults. A prop on a single icon still wins.</P>
        <CodeBlock title="app/layout.tsx" code={`import { DropXIconsProvider } from "dropx-icons/react"\n\n<DropXIconsProvider variant="duotone" animate>\n  {children}\n</DropXIconsProvider>`} className={block} />
      </Section>
    </>
  );
}
