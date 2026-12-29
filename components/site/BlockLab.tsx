'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Device, Fullscreen, Layout } from 'dropx-icons/react';
import { Input } from '@/registry/dropx/ui/input';
import { Textarea } from '@/registry/dropx/ui/textarea';
import { cn } from '@/registry/dropx/lib/utils';
import type { Editable } from '@/lib/site';
import { BlockStage } from './BlockStage';
import { CopyButton } from './CopyButton';

const labels: Record<string, string> = { brand: 'Name', shop: 'Shop name', title: 'Headline', text: 'Text', service: 'Service' };
const swatches = ['#5b3fd6', '#1b4dff', '#0f766e', '#b4432d', '#a2195b', '#17181d'];
const icon = 'grid size-10 place-items-center rounded-lg outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring';

export function ScreenSwitch({ phone, onChange }: { phone: boolean; onChange: (phone: boolean) => void }) {
  return (
    <div role="group" aria-label="Screen" className="flex shrink-0 rounded-xl bg-muted p-1">
      {[false, true].map((value) => <button key={String(value)} type="button" aria-label={value ? 'Phone' : 'Desktop'} aria-pressed={phone === value} onClick={() => onChange(value)} className={cn('grid h-9 w-11 place-items-center rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', phone === value ? 'bg-card shadow-dx-1' : 'text-muted-foreground hover:text-foreground')}>{value ? <Device size={18} /> : <Layout size={18} />}</button>)}
    </div>
  );
}

/** A tiny highlighter for the few lines people copy. */
function Lines({ code }: { code: string }) {
  const parts = code.split(/("[^"\n]*"|\b(?:import|from|export|default|function|return)\b)/);
  return parts.map((part, i) => (i % 2 ? <span key={i} className={part[0] === '"' ? 'text-success' : 'text-brand'}>{part}</span> : part));
}

/** The block's own page: it runs, takes your words and colour, and writes the code for them. */
export function BlockLab({ name, component, title, height, editable, color, before, after, tabs, children }: {
  name: string;
  component: string;
  title: string;
  height: number;
  editable: Editable[];
  color?: { name: string; value: string };
  before: string;
  after: string;
  tabs: { label: string; code: string; view: React.ReactNode }[];
  children: React.ReactNode;
}) {
  const [phone, setPhone] = React.useState(false);
  const [words, setWords] = React.useState<Record<string, string>>({});
  const [paint, setPaint] = React.useState('');
  const [tab, setTab] = React.useState(0);
  const changed = editable.filter((item) => words[item.name] !== undefined && words[item.name] !== item.value);
  const lines = [
    ...changed.map((item) => (/["{}<>\\]/.test(words[item.name]) ? `${item.name}={${JSON.stringify(words[item.name])}}` : `${item.name}="${words[item.name]}"`)),
    ...(paint && color ? [`className="[${color.name}:${paint}]"`] : []),
  ];
  const use = `import { ${component} } from "@/components/blocks/${name}"\n\nexport default function Page() {\n  return ${lines.length ? `(\n    <${component}\n      ${lines.join('\n      ')}\n    />\n  )` : `<${component} />`}\n}`;
  const all = [{ label: 'Use it', code: use, view: undefined }, ...tabs];
  const panel = editable.length > 0 || !!color;

  return (
    <>
      <div className={cn('grid items-start gap-[18px]', panel && 'xl:grid-cols-[minmax(0,1fr)_300px]')}>
        <div className="min-w-0">
          <BlockStage name={name} title={title} height={height} phone={phone} edit={lines.length ? { props: Object.fromEntries(changed.map((item) => [item.name, words[item.name]])), color: paint && color ? { name: color.name, value: paint } : undefined } : undefined} />
          <div className="flex items-center justify-between gap-4 pt-3">
            <div className="hidden sm:block"><ScreenSwitch phone={phone} onChange={setPhone} /></div>
            <p className="text-sm text-muted-foreground">It runs for real. Click it.</p>
            <div className="flex items-center gap-0.5">
              <a href={`/preview/${name}/`} target="_blank" rel="noreferrer" aria-label={`Open ${title} full screen`} className={icon}><Fullscreen size={18} /></a>
              <Link href={`/blocks/${before}/`} aria-label="Block before" className={icon}><ArrowLeft size={19} /></Link>
              <Link href={`/blocks/${after}/`} aria-label="Next block" className={icon}><ArrowRight size={19} /></Link>
            </div>
          </div>
        </div>
        {panel && (
          <form onSubmit={(event) => event.preventDefault()} className="grid gap-5 rounded-2xl bg-muted p-5 sm:max-xl:grid-cols-2 xl:sticky xl:top-28 xl:p-6">
            <h2 className="col-span-full text-[23px] font-semibold tracking-[-0.035em]">Make it yours</h2>
            {editable.map((item) => (
              <label key={item.name} className="grid content-start gap-2 text-[15px] font-medium">
                {labels[item.name]}
                {item.value.length > 26
                  ? <Textarea rows={3} value={words[item.name] ?? item.value} onChange={(event) => setWords({ ...words, [item.name]: event.target.value })} className="resize-none text-base" />
                  : <Input size="lg" autoComplete="off" value={words[item.name] ?? item.value} onChange={(event) => setWords({ ...words, [item.name]: event.target.value })} />}
              </label>
            ))}
            {color && (
              <div role="group" aria-label="Colour" className="text-[15px] font-medium">
                Colour
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {[color.value, ...swatches.filter((value) => value !== color.value)].map((value, i) => <button key={value} type="button" aria-label={`Colour ${value}`} aria-pressed={i ? paint === value : !paint} onClick={() => { setPaint(i ? value : ''); setTab(0); }} style={{ background: value }} className="size-9 rounded-[10px] shadow-[inset_0_0_0_1px_rgb(128_128_128/0.4)] outline-offset-2 outline-ring transition-transform hover:scale-110 focus-visible:outline-2 aria-pressed:outline-[2.5px]" />)}
                </div>
              </div>
            )}
            <button type="button" disabled={!lines.length} onClick={() => { setWords({}); setPaint(''); }} className="col-span-full h-9 justify-self-start rounded-md font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-45">Start again</button>
          </form>
        )}
      </div>

      <div className="grid items-start gap-x-[18px] gap-y-10 pt-14 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 overflow-hidden rounded-2xl bg-muted">
          <div className="flex items-center justify-between gap-3 p-3">
            <div role="group" aria-label="Code" className="flex rounded-xl bg-foreground/6 p-1">
              {all.map((item, i) => <button key={item.label} type="button" aria-pressed={tab === i} onClick={() => setTab(i)} className={cn('h-9 rounded-lg px-3 text-[15px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:px-5', tab === i ? 'bg-card shadow-dx-1' : 'text-muted-foreground hover:text-foreground')}>{item.label}</button>)}
            </div>
            <CopyButton value={all[tab].code} label="Copy" />
          </div>
          {all[tab].view ?? <pre className="overflow-auto px-5 pt-2 pb-7 font-mono text-[13.5px] leading-[1.75] sm:px-6"><code><Lines code={use} /></code></pre>}
        </div>
        {children}
      </div>
    </>
  );
}
