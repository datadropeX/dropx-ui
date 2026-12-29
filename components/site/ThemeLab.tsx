'use client';

import * as React from 'react';
import { Cart, DeliveryTruck } from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';
import { Progress } from '@/registry/dropx/ui/progress';
import { RadioGroup, RadioSwatch } from '@/registry/dropx/ui/radio-group';
import { Slider } from '@/registry/dropx/ui/slider';
import { Switch } from '@/registry/dropx/ui/switch';
import { CopyButton } from './CopyButton';

type Mode = { brand: string; brand2: string; ring: string; accent: string; text: string };
type Colour = { name: string; light: Mode; dark: Mode };

const colours: Colour[] = [
  { name: 'DropX violet', light: { brand: '#5b6cff', brand2: '#8b5cf6', ring: '#5b6cff', accent: '#eef0ff', text: '#3a46d9' }, dark: { brand: '#7280ff', brand2: '#a07bff', ring: '#8b97ff', accent: '#1d2040', text: '#a9b2ff' } },
  { name: 'Green', light: { brand: '#0b7a5a', brand2: '#0f8f6a', ring: '#0b7a5a', accent: '#e6f7f0', text: '#0b7a5a' }, dark: { brand: '#12855f', brand2: '#0f8f6a', ring: '#5fe0b5', accent: '#10362a', text: '#8be8c8' } },
  { name: 'Blue', light: { brand: '#1d63d8', brand2: '#2f7ae5', ring: '#1d63d8', accent: '#e8f0fe', text: '#1a56bd' }, dark: { brand: '#2f74e4', brand2: '#3d7fe8', ring: '#82b1ff', accent: '#142846', text: '#a5c8ff' } },
  { name: 'Red', light: { brand: '#c42b42', brand2: '#d6394f', ring: '#c42b42', accent: '#fdecee', text: '#ad2238' }, dark: { brand: '#cf3a50', brand2: '#d94a5f', ring: '#ff9aa8', accent: '#3d161d', text: '#ffb3bd' } },
  { name: 'Brown', light: { brand: '#8a5a1f', brand2: '#a06a28', ring: '#8a5a1f', accent: '#f8f0e4', text: '#754b18' }, dark: { brand: '#94642a', brand2: '#a06a28', ring: '#e8bd82', accent: '#33240f', text: '#f0cf9f' } },
];

const lines = ({ brand, brand2, ring, accent, text }: Mode) => `  --brand: ${brand};\n  --brand-2: ${brand2};\n  --ring: ${ring};\n  --accent: ${accent};\n  --accent-foreground: ${text};`;

/** Pick a colour and a corner size, watch real components change, then copy the CSS. */
export function ThemeLab() {
  const [name, setName] = React.useState('Green');
  const [radius, setRadius] = React.useState(0.625);
  const colour = colours.find((item) => item.name === name)!;
  const css = `:root {\n  --radius: ${radius}rem;\n${lines(colour.light)}\n}\n\n.dark {\n${lines(colour.dark)}\n}`;
  // The shadow under a brand button is worked out from the colour, so the sample needs its own copy.
  const sample = (mode: Mode) => `${lines(mode)} --dx-shadow-brand: inset 0 1px 0 rgb(255 255 255 / 0.3), inset 0 -2px 0 rgb(0 0 0 / 0.18), 0 1px 2px rgb(13 14 17 / 0.2), 0 6px 14px -8px rgb(13 14 17 / 0.4);`;

  return (
    <div className="mt-5 overflow-hidden rounded-2xl bg-muted">
      <style>{`.theme-lab {${sample(colour.light)} --radius: ${radius}rem;} .dark .theme-lab {${sample(colour.dark)}}`}</style>
      <div className="grid gap-x-10 gap-y-6 p-5 sm:grid-cols-2 sm:p-7">
        <div>
          <p id="lab-colour" className="text-sm font-medium">Colour <span className="font-normal text-muted-foreground">{name}</span></p>
          <RadioGroup aria-labelledby="lab-colour" value={name} onValueChange={setName} className="mt-3 flex gap-3.5">{colours.map((item) => <RadioSwatch key={item.name} value={item.name} color={item.light.brand} aria-label={item.name} />)}</RadioGroup>
        </div>
        <div>
          <p className="flex justify-between text-sm font-medium">Corners <span className="font-normal text-muted-foreground tabular-nums">{radius}rem</span></p>
          <Slider aria-label="Corners" min={0} max={1.25} step={0.125} value={[radius]} onValueChange={([value]) => setRadius(value)} className="mt-5" />
        </div>
      </div>
      <div className="theme-lab grid gap-5 px-5 pb-6 sm:grid-cols-2 sm:px-7 sm:pb-8">
        <div className="grid content-start gap-5 rounded-2xl bg-card p-5 shadow-dx-2">
          <div className="flex items-center justify-between"><p className="font-semibold">Your cart</p><Badge variant="accent">2 items</Badge></div>
          <div className="grid gap-2"><Label htmlFor="lab-code">Discount code</Label><Input id="lab-code" placeholder="WELCOME10" /></div>
          <Button variant="brand"><Cart /> Check out</Button>
        </div>
        <div className="grid content-start gap-5 rounded-2xl bg-card p-5 shadow-dx-2">
          <p className="flex items-center gap-2.5 font-semibold text-accent-foreground"><DeliveryTruck size={20} /> On the way</p>
          <Progress value={68} aria-label="Delivery" />
          <div className="flex items-center justify-between"><Label htmlFor="lab-sms">SMS when it arrives</Label><Switch id="lab-sms" defaultChecked /></div>
          <Button variant="soft">Follow the parcel</Button>
        </div>
      </div>
      <div className="relative">
        <p className="border-t px-5 pt-4 font-mono text-[13px] text-muted-foreground">app/globals.css</p>
        <CopyButton value={css} label="Copy CSS" ariaLabel="Copy CSS" className="absolute top-1.5 right-1.5" />
        <pre className="max-h-64 overflow-auto p-5 font-mono text-[13px] leading-relaxed"><code>{css}</code></pre>
      </div>
    </div>
  );
}
