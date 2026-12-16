import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Plus } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { C, DocHead, Note, P, Section } from '@/components/site/Doc';
import { CodeBlock } from '@/components/site/CodeBlock';
import { Screen } from '@/components/site/DocVisuals';
import { FieldsDemo, PlaceOrderDemo } from '@/components/site/UsageDemos';
import { Command } from '@/components/site/Command';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Usage', description: 'How to use DropX UI components: variants, links, events, forms, toasts and blocks.', path: '/docs/usage/', picture: 'docs' });

const block = 'mt-5 border bg-subtle shadow-none';

export default function UsagePage() {
  return (
    <>
      <DocHead title="Usage">The patterns that repeat across the components. Learn them once on a button and the rest will feel familiar.</DocHead>

      <Section title="Variants and sizes">
        <P>Pick a look with <C>variant</C> and a size with <C>size</C>. Your editor lists the options as you type.</P>
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border bg-subtle p-6">
          <Button>Save</Button>
          <Button variant="brand"><Plus /> New order</Button>
          <Button variant="outline">Preview</Button>
          <Button variant="soft" size="sm">Edit</Button>
          <Button variant="ghost" size="sm">Cancel</Button>
        </div>
        <CodeBlock code={`<Button>Save</Button>\n<Button variant="brand"><Plus /> New order</Button>\n<Button variant="outline">Preview</Button>\n<Button variant="soft" size="sm">Edit</Button>\n<Button variant="ghost" size="sm">Cancel</Button>`} className={block} />
      </Section>

      <Section title="Change one instance">
        <P>Pass <C>className</C>. Your classes win over the built-in ones.</P>
        <CodeBlock code={`<Button className="w-full rounded-full">Place order</Button>`} className={block} />
        <P>To change a component everywhere, open its file in <C>components/ui</C> and edit it. That is the point of owning the code.</P>
      </Section>

      <Section title="Links that look like buttons">
        <P>Add <C>asChild</C> and put the link inside. The link keeps its own behaviour and takes the button&apos;s style. Dialog, Sheet, Popover and Dropdown triggers use <C>asChild</C> the same way.</P>
        <CodeBlock code={`import Link from "next/link"\nimport { ArrowRight } from "dropx-icons/react"\nimport { Button } from "@/components/ui/button"\n\n<Button asChild variant="brand">\n  <Link href="/shop">Go to shop <ArrowRight /></Link>\n</Button>`} className={block} />
        <div className="mt-5"><Button asChild variant="brand"><Link href="/components/">Go to components <ArrowRight /></Link></Button></div>
      </Section>

      <Section title="Clicks and loading">
        <P>Anything with a click handler or state needs <C>&quot;use client&quot;</C> at the top of its file in Next.js. While <C>loading</C> is on, the button shows a spinner and can&apos;t be pressed twice.</P>
        <Screen title="Try it"><PlaceOrderDemo /></Screen>
        <CodeBlock title="components/place-order.tsx" code={`"use client"\n\nimport { useState } from "react"\nimport { Button } from "@/components/ui/button"\nimport { toast } from "@/components/ui/toast"\n\nexport function PlaceOrder() {\n  const [saving, setSaving] = useState(false)\n\n  async function placeOrder() {\n    setSaving(true)\n    try {\n      const response = await fetch("/api/orders", { method: "POST" })\n      if (!response.ok) throw new Error("Order failed")\n      toast.success("Order placed", "We sent the receipt to your email.")\n    } catch {\n      toast.error("Order not placed", "Check your connection and try again.")\n    } finally {\n      setSaving(false)\n    }\n  }\n\n  return <Button variant="brand" loading={saving} onClick={placeOrder}>Place order</Button>\n}`} className={block} />
        <Note>Toasts need <C>{'<Toaster />'}</C> in your layout. <Link href="/docs/installation/#two-components-need-a-home" className="font-medium text-brand">See how to add it</Link>.</Note>
      </Section>

      <Section title="Form fields">
        <P>Text fields take the normal HTML props. The richer ones report their value directly, so there is no event to unpack.</P>
        <Screen title="Try it"><FieldsDemo /></Screen>
        <CodeBlock code={`const [area, setArea] = useState("dhaka")\nconst [quantity, setQuantity] = useState(1)\n\n<Label htmlFor="phone">Phone</Label>\n<Input id="phone" type="tel" name="phone" required />\n\n<Select value={area} onValueChange={setArea}>\n  <SelectTrigger><SelectValue placeholder="Pick an area" /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value="dhaka">Dhaka city</SelectItem>\n    <SelectItem value="ctg">Chattogram</SelectItem>\n  </SelectContent>\n</Select>\n\n<NumberInput value={quantity} onValueChange={setQuantity} min={1} max={10} />`} className={block} />
      </Section>

      <Section title="Blocks">
        <P>A block is a whole section in one file, sample text included.</P>
        <Command>npx shadcn@latest add "@dropx/pricing-toggle"</Command>
        <CodeBlock title="app/pricing/page.tsx" code={`import { PricingToggle } from "@/components/blocks/pricing-toggle"\n\nexport default function PricingPage() {\n  return <PricingToggle title="Plans for my shop" />\n}`} className={block} />
        <P>Every block shows example content until you pass your own. Its page lists the props under <strong>Your own content</strong>, and the handlers, like <C>onPay</C> or <C>onSend</C>, are where you connect your server. Anything else, you change in the file.</P>
      </Section>
    </>
  );
}
