'use client';

import * as React from 'react';
import { AiSparkle, Bag, Cart, ChartBar, Chat, Database, DeliveryTruck, FileCode, Home, Mail, Package, Plus, Search, User } from 'dropx-icons/react';
import { Beam, BeamGroup, BeamNode } from '@/registry/dropx/ui/animated-beam';
import { Dock, DockItem, DockSeparator } from '@/registry/dropx/ui/dock';
import { Globe } from '@/registry/dropx/ui/globe';
import { Lens } from '@/registry/dropx/ui/lens';
import { Spotlight } from '@/registry/dropx/ui/spotlight';
import { Enter } from '@/registry/dropx/ui/enter';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { ShaderCanvasWater } from '@/components/examples/shader-canvas';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';

function LensDemo() {
  return (
    <Lens zoom={2.3} size={150} className="w-full max-w-[320px] bg-[linear-gradient(150deg,#14213f,#2c3f8f_60%,#5b52d6)] text-white shadow-dx-3">
      <svg viewBox="0 0 320 220" className="block w-full" role="img" aria-label="Map of delivery streets">
        <g fill="none" stroke="currentColor" strokeOpacity="0.2">
          <path strokeWidth="9" d="M-10 150C70 130 90 60 170 70S280 130 330 90" />
          <path strokeWidth="5" d="M60-10 90 230M230-10 200 230M-10 50 330 30M-10 200 330 170" />
          <path strokeWidth="2" d="M120-10 140 230M170-10 165 230M280-10 270 230M20-10 30 230M-10 90 330 60M-10 120 330 140" />
        </g>
        <path d="M76 110C100 78 130 66 170 70S214 84 214 128" fill="none" stroke="#ffd27a" strokeWidth="2.5" strokeDasharray="1 5" strokeLinecap="round" />
        <g fill="#ffd27a"><circle cx="76" cy="110" r="5" /><circle cx="214" cy="128" r="5" /></g>
        <g fill="currentColor" fontSize="6.5" fontWeight="600">
          <text x="84" y="124">Shop, 27 Park St</text>
          <text x="222" y="131">Nora, Flat 4B</text>
          <text x="128" y="60" fillOpacity="0.75">Mill Road, 12 min</text>
          <text x="20" y="178" fillOpacity="0.6">Lake Circus</text>
          <text x="244" y="50" fillOpacity="0.6">Kawran Bazar</text>
        </g>
      </svg>
    </Lens>
  );
}

function GlobeDemo() {
  const home = { lat: 51.5, lng: -0.12 };
  const places = [{ lat: 25.2, lng: 55.3 }, { lat: 52.5, lng: 13.4 }, { lat: -33.9, lng: 151.2 }, { lat: 35.7, lng: 139.7 }, { lat: -1.3, lng: 36.8 }];
  return (
    <Globe
      variant="night"
      aria-label="Globe with light going from London to five cities"
      center={{ lat: 16, lng: 82 }}
      markers={[{ ...home, label: 'London' }, ...places.map((place) => ({ ...place, size: 3 }))]}
      arcs={places.map((to) => ({ from: home, to }))}
      className="max-w-[340px]"
    />
  );
}

function AnimatedBeamDemo() {
  return (
    <BeamGroup className="flex w-full max-w-[380px] items-center justify-between">
      <div className="grid gap-5">
        <BeamNode name="user"><User /></BeamNode>
        <BeamNode name="mail"><Mail /></BeamNode>
        <BeamNode name="chat"><Chat /></BeamNode>
      </div>
      <BeamNode name="ai" variant="brand" className="size-16 [&_svg]:size-7"><AiSparkle /></BeamNode>
      <div className="grid gap-5">
        <BeamNode name="data"><Database /></BeamNode>
        <BeamNode name="code"><FileCode /></BeamNode>
        <BeamNode name="truck"><DeliveryTruck /></BeamNode>
      </div>
      <Beam from="user" to="ai" bend={-24} />
      <Beam from="mail" to="ai" shape="straight" delay={0.7} />
      <Beam from="chat" to="ai" bend={24} delay={1.4} />
      <Beam from="ai" to="data" bend={-24} delay={2} color="success" />
      <Beam from="ai" to="code" shape="straight" delay={2.5} color="success" />
      <Beam from="ai" to="truck" bend={24} delay={3} color="success" />
    </BeamGroup>
  );
}

function DockDemo() {
  return (
    <Dock variant="bezel" aria-label="Apps" className="mt-8" size={42}>
      <DockItem label="Home" active><Home /></DockItem>
      <DockItem label="Search"><Search /></DockItem>
      <DockItem label="Orders" count={4}><Bag /></DockItem>
      <DockItem label="Reports"><ChartBar /></DockItem>
      <DockSeparator />
      <DockItem label="Cart"><Cart /></DockItem>
      <DockItem label="New product" className="dx-brand-gradient text-brand-foreground hover:text-brand-foreground"><Plus /></DockItem>
    </Dock>
  );
}

function TextRevealDemo() {
  const [round, setRound] = React.useState(0);
  return (
    <div className="grid justify-items-center gap-5 text-center">
      <TextReveal key={round} variant="mask" highlight="real depth" className="max-w-sm text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
        Small parts with real depth.
      </TextReveal>
      <button type="button" onClick={() => setRound(round + 1)} className="rounded-md text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
        Play again
      </button>
    </div>
  );
}

function SpotlightDemo() {
  return (
    <Spotlight variant="stage" size={460} strength={0.7} className="grid h-64 w-full max-w-2xl place-items-center rounded-2xl border bg-card text-center">
      <div className="pt-16">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-card text-brand shadow-dx-3"><Package size={26} variant="duotone" /></span>
        <p className="mt-5 text-2xl font-semibold tracking-tight">Meet the new box</p>
      </div>
    </Spotlight>
  );
}

function EnterDemo() {
  const [round, setRound] = React.useState(0);
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-5">
      <div key={round} className="grid w-full grid-cols-3 gap-3">
        {[Package, DeliveryTruck, Home].map((Icon, i) => (
          <Enter key={i} from="depth" index={i} stagger={0.14} className="grid aspect-[4/5] place-items-center rounded-xl border bg-card text-brand shadow-dx-2"><Icon size={28} variant="duotone" /></Enter>
        ))}
      </div>
      <button type="button" onClick={() => setRound(round + 1)} className="rounded-md text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">Play again</button>
    </div>
  );
}

function MeshGradientDemo() {
  return (
    <div className="relative isolate grid h-64 w-full max-w-2xl place-items-center rounded-2xl text-center">
      <MeshGradient palette="iris" />
      <p className="text-3xl font-semibold tracking-tight">Colour that never sits still</p>
    </div>
  );
}

function GlassNavDemo() {
  return (
    <div className="relative isolate h-64 w-full max-w-3xl overflow-hidden rounded-2xl">
      <img src="/media/spa-pool.webp" alt="" className="absolute inset-0 -z-10 size-full object-cover" />
      <GlassNav className="mt-3.5 text-[#0f2f33] [--nav-button:#0f2f33] [--nav-hover:#ffffff80] [--nav-ink:#fff] [--nav-line:#ffffff8c] [--nav-open:#f2f7f6] [--nav:#ffffff80]" brand="Kettle Springs" brandHref="#" links={[{ label: 'Pools', href: '#' }, { label: 'Rooms', href: '#' }]} action={{ label: 'Book', href: '#' }} />
    </div>
  );
}

export const demos3: Record<string, React.ComponentType> = {
  lens: LensDemo,
  globe: GlobeDemo,
  'animated-beam': AnimatedBeamDemo,
  dock: DockDemo,
  'text-reveal': TextRevealDemo,
  enter: EnterDemo,
  'mesh-gradient': MeshGradientDemo,
  'shader-canvas': ShaderCanvasWater,
  'glass-nav': GlassNavDemo,
  spotlight: SpotlightDemo,
};
