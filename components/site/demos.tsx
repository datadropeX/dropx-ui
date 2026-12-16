'use client';

import * as React from 'react';
import {
  AiSparkle,
  ArrowRight,
  DarkMode,
  LightMode,
  Play,
  Download,
  Eye,
  EyeOff,
  Heart,
  Info,
  KpiUp,
  Mail,
  Plus,
  Search,
  Send,
  Settings,
  Trash,
} from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Badge } from '@/registry/dropx/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CardAction } from '@/registry/dropx/ui/card';
import { TiltCard, TiltLayer } from '@/registry/dropx/ui/tilt-card';
import { Input } from '@/registry/dropx/ui/input';
import { Switch } from '@/registry/dropx/ui/switch';
import { Checkbox } from '@/registry/dropx/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dropx/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/registry/dropx/ui/tooltip';

function ButtonDemo() {
  return (
    <div className="grid justify-items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button>
          Get started <ArrowRight animate />
        </Button>
        <Button variant="brand">
          <Plus /> New project
        </Button>
        <Button variant="outline">Outline</Button>
        <Button variant="outline" size="icon" aria-label="Settings">
          <Settings animate />
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button variant="key-brand">
          <Play /> Press me
        </Button>
        <Button variant="beam">
          <AiSparkle /> Ask AI
        </Button>
        <Button variant="sheen" shape="pill">Upgrade</Button>
      </div>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success" dot="pulse">
        Live
      </Badge>
      <Badge variant="brand">New</Badge>
      <Badge>Pro</Badge>
      <Badge variant="outline">v0.1.0</Badge>
      <Badge variant="accent">Beta</Badge>
      <Badge variant="warning" dot>
        Pending
      </Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="beam"><AiSparkle /> Written by AI</Badge>
      <Badge variant="success-solid" shape="square">Paid</Badge>
    </div>
  );
}

function CardDemo() {
  return (
    <Card spotlight variant="bezel" className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Monthly revenue</CardTitle>
        <CardDescription>Orders paid in December</CardDescription>
        <CardAction>
          <Badge variant="success">
            <KpiUp /> 12.4%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold tracking-tight">৳ 4,82,300</p>
        <div className="mt-4 flex h-16 items-end gap-1.5">
          {[38, 52, 44, 70, 58, 84, 66, 92, 74, 100].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-md dx-brand-gradient opacity-90"
              style={{ height: `${h}%`, opacity: 0.35 + i * 0.065 }}
            />
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button size="sm" variant="outline" className="w-full">
          View report
        </Button>
      </CardFooter>
    </Card>
  );
}

function TiltCardDemo() {
  return (
    <TiltCard glare="holo" containerClassName="max-w-xs" className="h-56 w-full bg-[linear-gradient(145deg,var(--card),var(--muted))]" maxTilt={14}>
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <div className="absolute -top-16 -right-10 size-48 rounded-full dx-brand-gradient opacity-25 blur-2xl" />
      </div>
      <TiltLayer depth={20} className="absolute top-5 left-5">
        <Badge variant="glass" dot="pulse">
          Hover me
        </Badge>
      </TiltLayer>
      <TiltLayer depth={60} className="absolute bottom-5 left-5 right-5">
        <div className="rounded-xl bg-card p-4 shadow-dx-2">
          <p className="text-xs text-muted-foreground">Card ending 4821</p>
          <p className="mt-1 text-xl font-semibold tracking-tight">৳ 24,500</p>
        </div>
      </TiltLayer>
      <TiltLayer depth={90} className="absolute top-4 right-5">
        <div className="grid size-12 place-items-center rounded-2xl dx-brand-gradient text-white shadow-dx-brand">
          <Heart variant="solid" size={22} />
        </div>
      </TiltLayer>
    </TiltCard>
  );
}

function InputDemo() {
  const [show, setShow] = React.useState(false);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Input placeholder="Search components" startAdornment={<Search />} />
      <Input type="email" placeholder="you@company.com" startAdornment={<Mail />} />
      <Input
        type={show ? 'text' : 'password'}
        defaultValue="dropx-ui"
        aria-label="Password"
        endAdornment={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={show ? 'Hide password' : 'Show password'}
            onClick={() => setShow((s) => !s)}
          >
            {show ? <EyeOff /> : <Eye />}
          </Button>
        }
      />
    </div>
  );
}

function SwitchDemo() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      {[
        ['Email alerts', true],
        ['Weekly report', false],
      ].map(([label, on]) => (
        <label key={label as string} className="flex items-center justify-between gap-4 text-sm font-medium">
          {label}
          <Switch defaultChecked={on as boolean} />
        </label>
      ))}
      <label className="flex items-center justify-between gap-4 text-sm font-medium">
        Night mode
        <Switch size="lg" variant="mono" defaultChecked onIcon={<DarkMode />} offIcon={<LightMode />} />
      </label>
    </div>
  );
}

function CheckboxDemo() {
  const items = ['Design tokens', 'Components', 'Blocks', '3D art'];
  const [done, setDone] = React.useState<string[]>(['Design tokens', 'Components']);
  const all = done.length === items.length ? true : done.length ? 'indeterminate' : false;
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <label className="flex items-center gap-3 font-medium">
        <Checkbox checked={all} onCheckedChange={(v) => setDone(v === true ? items : [])} />
        Launch checklist
      </label>
      <div className="ml-8 grid gap-2.5">
        {items.map((it) => (
          <label key={it} className="flex items-center gap-3 text-muted-foreground">
            <Checkbox
              checked={done.includes(it)}
              onCheckedChange={(v) => setDone((d) => (v ? [...d, it] : d.filter((x) => x !== it)))}
            />
            {it}
          </label>
        ))}
      </div>
    </div>
  );
}

function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-sm">
      <TabsList className="w-full">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="orders">Orders</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Card variant="flat" className="gap-1 px-5 py-4 text-sm">
          <p className="font-medium">1,284 visitors today</p>
          <p className="text-muted-foreground">Up 8% from yesterday.</p>
        </Card>
      </TabsContent>
      <TabsContent value="orders">
        <Card variant="flat" className="gap-1 px-5 py-4 text-sm">
          <p className="font-medium">36 new orders</p>
          <p className="text-muted-foreground">9 are waiting for delivery.</p>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Card variant="flat" className="gap-1 px-5 py-4 text-sm">
          <p className="font-medium">Store settings</p>
          <p className="text-muted-foreground">Currency, tax and shipping zones.</p>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">
          <Trash /> Delete project
        </Button>
      </DialogTrigger>
      <DialogContent variant="bezel">
        <DialogHeader>
          <DialogIcon tone="destructive"><Trash /></DialogIcon>
          <DialogTitle>Delete this project?</DialogTitle>
          <DialogDescription>
            The project and its 24 files will be removed. You can restore it from the bin for 30 days.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Delete</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TooltipDemo() {
  return (
    <div className="flex items-center gap-3">
      {[
        ['Share', <Send key="s" />],
        ['Download', <Download key="d" />],
        ['Details', <Info key="i" />],
      ].map(([label, icon]) => (
        <Tooltip key={label as string}>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" aria-label={label as string}>
              {icon}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

import { demos2 } from './demos2';
import { demos3 } from './demos3';
import { demos4 } from './demos4';

export const demos: Record<string, React.ComponentType> = {
  ...demos2,
  ...demos3,
  ...demos4,
  button: ButtonDemo,
  badge: BadgeDemo,
  card: CardDemo,
  'tilt-card': TiltCardDemo,
  input: InputDemo,
  switch: SwitchDemo,
  checkbox: CheckboxDemo,
  tabs: TabsDemo,
  dialog: DialogDemo,
  tooltip: TooltipDemo,
};

export function Demo({ name }: { name: string }) {
  const C = demos[name];
  return C ? <C /> : null;
}
