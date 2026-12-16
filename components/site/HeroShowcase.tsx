'use client';

import * as React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  CloudUpload,
  DeliveryTruck,
  KpiUp,
  Notification,
  PaymentSuccess,
} from 'dropx-icons/react';
import { Badge } from '@/registry/dropx/ui/badge';
import { Button } from '@/registry/dropx/ui/button';
import { Checkbox } from '@/registry/dropx/ui/checkbox';
import { Input } from '@/registry/dropx/ui/input';
import { Switch } from '@/registry/dropx/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';
import { TiltCard, TiltLayer } from '@/registry/dropx/ui/tilt-card';

const panel = 'rounded-2xl border bg-card p-5 shadow-[0_1px_2px_rgb(16_24_40/0.05)]';

const stats = {
  week: { value: '৳ 3,18,400', delta: '12.4%', line: [20, 32, 26, 40, 36, 52, 48] },
  month: { value: '৳ 12,48,900', delta: '18.2%', line: [18, 26, 30, 28, 44, 50, 46, 62, 58, 70] },
};

function Spark({ points }: { points: number[] }) {
  const w = 260;
  const h = 64;
  const max = Math.max(...points);
  const step = w / (points.length - 1);
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)},${(h - (p / max) * (h - 6)).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="dx-spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--brand)" stopOpacity="0.22" />
          <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L${w},${h} L0,${h} Z`} fill="url(#dx-spark)" />
      <path d={d} fill="none" stroke="var(--brand)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

function StatsPanel() {
  return (
    <div className={panel}>
      <Tabs defaultValue="month">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Sales</p>
          <TabsList className="h-8">
            <TabsTrigger value="week" className="px-2.5 text-xs">Week</TabsTrigger>
            <TabsTrigger value="month" className="px-2.5 text-xs">Month</TabsTrigger>
          </TabsList>
        </div>
        {(Object.keys(stats) as (keyof typeof stats)[]).map((k) => (
          <TabsContent key={k} value={k} className="mt-1">
            <div className="flex items-end justify-between">
              <p className="text-[28px] font-semibold tracking-tight">{stats[k].value}</p>
              <Badge variant="success" className="mb-1.5">
                <KpiUp /> {stats[k].delta}
              </Badge>
            </div>
            <Spark points={stats[k].line} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function UploadPanel() {
  const [v, setV] = React.useState(68);
  React.useEffect(() => {
    const t = setInterval(() => setV((x) => (x >= 100 ? 24 : x + 4)), 900);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={panel}>
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground ring-6 ring-accent/50">
          <CloudUpload size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">product-photos.zip</p>
          <p className="text-xs text-muted-foreground">24 MB, uploading</p>
        </div>
        <span className="text-sm font-medium tabular-nums">{v}%</span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted shadow-dx-inset">
        <div className="h-full rounded-full dx-brand-gradient transition-[width] duration-700" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

function DepthPanel() {
  return (
    <div className="relative px-6 pt-8 pb-10">
      <TiltCard maxTilt={10} hoverScale={1.02} className="rounded-2xl border bg-[linear-gradient(160deg,var(--card)_35%,var(--muted))] p-5 pb-9">
        <div aria-hidden className="absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute -top-16 -right-16 size-48 rounded-full dx-brand-gradient opacity-20 blur-3xl" />
        </div>
        <p className="relative text-xs text-muted-foreground">Store revenue, December</p>
        <p className="relative mt-1 text-2xl font-semibold tracking-tight">৳ 12,48,900</p>
        <div className="relative mt-4 flex h-24 items-end gap-1.5">
          {[34, 48, 40, 62, 55, 78, 64, 88, 72, 96].map((h, i) => (
            <span key={i} className="flex-1 rounded-t-md dx-brand-gradient" style={{ height: `${h}%`, opacity: 0.3 + i * 0.07 }} />
          ))}
        </div>
        <TiltLayer depth={70} className="absolute top-[104px] -left-8">
          <div className="flex items-center gap-2.5 rounded-xl dx-glass border px-3 py-2.5 shadow-dx-3">
            <span className="grid size-8 place-items-center rounded-lg dx-brand-gradient text-white shadow-dx-brand">
              <PaymentSuccess size={16} />
            </span>
            <div>
              <p className="text-[13px] font-semibold">Payment received</p>
              <p className="text-xs text-muted-foreground">৳ 2,450 via bKash</p>
            </div>
          </div>
        </TiltLayer>
        <TiltLayer depth={50} className="absolute -top-4 right-5">
          <div className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium shadow-dx-2">
            <DeliveryTruck size={15} /> Out for delivery
          </div>
        </TiltLayer>
        <TiltLayer depth={90} className="absolute -bottom-4 left-1/2 -translate-x-1/2">
          <Button variant="brand" size="sm">
            <Notification /> Notify customers
          </Button>
        </TiltLayer>
      </TiltCard>
    </div>
  );
}

function SearchPanel() {
  return (
    <div className={`${panel} grid gap-3`}>
      <p className="text-sm font-medium">Find a product</p>
      <Input placeholder="Search honey, oil, rice" startAdornment={<Search />} />
      <div className="flex flex-wrap gap-1.5">
        {['Honey', 'Mustard oil', 'Ghee'].map((t) => (
          <Badge key={t} variant="outline">{t}</Badge>
        ))}
      </div>
    </div>
  );
}

function ButtonsPanel() {
  return (
    <div className={`${panel} flex flex-wrap items-center gap-2`}>
      <Button size="sm">Save</Button>
      <Button size="sm" variant="brand">Publish</Button>
      <Button size="sm" variant="outline">Preview</Button>
      <Button size="sm" variant="soft" loading>Saving</Button>
    </div>
  );
}

const team = ['N', 'R', 'S', 'T'];
const orders = [
  ['Nusrat J.', '৳ 1,250', 'Paid'],
  ['Rafiq H.', '৳ 1,180', 'Packing'],
  ['Sadia K.', '৳ 860', 'Paid'],
];

function OrdersPanel() {
  const [page, setPage] = React.useState(1);
  return (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Recent orders</p>
        <div className="flex -space-x-2">
          {team.map((t, i) => (
            <span
              key={t}
              className="grid size-7 place-items-center rounded-full border-2 border-card text-[11px] font-semibold text-white"
              style={{ background: ['#5b6cff', '#8b5cf6', '#16a36a', '#e08a00'][i] }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 divide-y">
        {orders.map(([n, a, s]) => (
          <div key={n} className="flex items-center gap-3 py-2.5 text-sm">
            <span className="grid size-8 place-items-center rounded-full bg-muted text-xs font-semibold">{n[0]}</span>
            <span className="flex-1 font-medium">{n}</span>
            <span className="tabular-nums text-muted-foreground">{a}</span>
            <Badge variant={s === 'Paid' ? 'success' : 'warning'} dot>{s}</Badge>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between border-t pt-3">
        <Button variant="outline" size="icon-sm" aria-label="Previous page" onClick={() => setPage((p) => Math.max(1, p - 1))}>
          <ChevronLeft />
        </Button>
        <div className="flex gap-1 text-sm">
          {[1, 2, 3, '…', 8].map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => typeof p === 'number' && setPage(p)}
              className={`size-8 rounded-md ${p === page ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground hover:bg-muted/60'}`}
            >
              {p}
            </button>
          ))}
        </div>
        <Button variant="outline" size="icon-sm" aria-label="Next page" onClick={() => setPage((p) => Math.min(8, p + 1))}>
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}

function SettingsPanel() {
  return (
    <div className={`${panel} grid gap-3.5`}>
      <label className="flex items-center justify-between text-sm font-medium">
        Auto payouts <Switch defaultChecked />
      </label>
      <label className="flex items-center justify-between text-sm font-medium">
        SMS on delivery <Switch />
      </label>
      <label className="flex items-center gap-2.5 text-sm text-muted-foreground">
        <Checkbox defaultChecked /> Email me a daily summary
      </label>
    </div>
  );
}

export function HeroShowcase() {
  return (
    <div className="relative rounded-[24px] border bg-subtle p-3 sm:p-4">
      <div aria-hidden className="bg-lines fade-mask absolute inset-0 rounded-[24px]" />
      <div className="relative grid gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
        <div className="grid content-start gap-4">
          <StatsPanel />
          <UploadPanel />
          <SearchPanel />
        </div>
        <div className="grid content-start gap-4">
          <DepthPanel />
          <ButtonsPanel />
        </div>
        <div className="grid content-start gap-4 md:col-span-2 lg:col-span-1">
          <OrdersPanel />
          <SettingsPanel />
        </div>
      </div>
    </div>
  );
}
