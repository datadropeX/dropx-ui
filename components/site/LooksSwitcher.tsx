'use client';

import * as React from 'react';
import { Mail } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dropx/ui/card';
import { Input } from '@/registry/dropx/ui/input';
import { Switch } from '@/registry/dropx/ui/switch';
import { Tabs, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';
import { CopyButton } from './CopyButton';

type Props<T extends React.ElementType> = NonNullable<React.ComponentProps<T>['variant' & keyof React.ComponentProps<T>]>;
type Look = {
  name: string;
  card: Props<typeof Card>;
  badge: Props<typeof Badge>;
  tabs: Props<typeof TabsList>;
  input: Props<typeof Input>;
  toggle: Props<typeof Switch>;
  button: Props<typeof Button>;
};

const looks: Look[] = [
  { name: 'Calm', card: 'outline', badge: 'soft', tabs: 'line', input: 'outline', toggle: 'mono', button: 'default' },
  { name: 'Machined', card: 'bezel', badge: 'outline', tabs: 'pill', input: 'inset', toggle: 'brand', button: 'brand' },
  { name: 'Keys', card: 'raised', badge: 'default', tabs: 'keys', input: 'raised', toggle: 'success', button: 'key-brand' },
  { name: 'Light', card: 'beam', badge: 'beam', tabs: 'soft', input: 'soft', toggle: 'glow', button: 'sheen' },
];

/** One sign-up card in four looks. Only the variant props change. */
export function LooksSwitcher() {
  const [name, setName] = React.useState('Machined');
  const look = looks.find((item) => item.name === name) ?? looks[0];
  const lines = [
    ['Card', look.card],
    ['Badge', look.badge],
    ['TabsList', look.tabs],
    ['Input', look.input],
    ['Switch', look.toggle],
    ['Button', look.button],
  ];

  return (
    <div className="grid overflow-hidden rounded-3xl border bg-subtle lg:grid-cols-[1.25fr_1fr]">
      <div className="relative grid min-w-0 place-items-center px-5 py-12 sm:px-10 sm:py-16">
        <div aria-hidden className="bg-lines fade-mask pointer-events-none absolute inset-0 opacity-60" />
        <Card variant={look.card} className="relative w-full max-w-sm">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>Open your shop</CardTitle>
              <Badge variant={look.badge}>14 days free</Badge>
            </div>
            <CardDescription>No card needed. Close it any time.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Tabs defaultValue="month">
              <TabsList key={look.tabs} variant={look.tabs} aria-label="Billing">
                <TabsTrigger value="month">Monthly</TabsTrigger>
                <TabsTrigger value="year">Yearly</TabsTrigger>
              </TabsList>
            </Tabs>
            <Input variant={look.input} startAdornment={<Mail />} type="email" placeholder="you@shop.com" aria-label="Email" />
            <label className="flex items-center justify-between gap-4 text-sm">
              Send me order alerts
              <Switch variant={look.toggle} defaultChecked />
            </label>
            <Button variant={look.button}>Start selling</Button>
          </CardContent>
        </Card>
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-6 border-t bg-card p-6 sm:p-10 lg:border-t-0 lg:border-l">
        <div role="group" aria-label="Look" className="flex flex-wrap gap-2">
          {looks.map((item) => (
            <Button key={item.name} size="sm" shape="pill" variant={item.name === name ? 'default' : 'soft'} aria-pressed={item.name === name} onClick={() => setName(item.name)}>
              {item.name}
            </Button>
          ))}
        </div>
        <div className="relative">
          <pre className="overflow-x-auto font-mono text-[13px] leading-7">
            {lines.map(([part, variant]) => (
              <code key={part} className="block">
                <span className="text-muted-foreground">&lt;{part} variant=</span>
                <span className="text-accent-foreground">&quot;{variant}&quot;</span>
                <span className="text-muted-foreground"> /&gt;</span>
              </code>
            ))}
          </pre>
          <CopyButton className="absolute top-0 right-0" ariaLabel="Copy the variants" value={lines.map(([part, variant]) => `<${part} variant="${variant}" />`).join('\n')} />
        </div>
      </div>
    </div>
  );
}
