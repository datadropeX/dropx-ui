'use client';

import { Package } from 'dropx-icons/react';
import { TiltCard, TiltLayer } from '@/registry/dropx/ui/tilt-card';

/** Collector card: glare="holo" lays rainbow foil over the card. Move the pointer to see it shift. */
export function TiltCardHolo() {
  return (
    <TiltCard glare="holo" maxTilt={16} containerClassName="max-w-[240px]" className="h-80 bg-[linear-gradient(160deg,#1c1f4a,#3a2a78_55%,#0f5f6b)] p-6 text-white">
      <TiltLayer depth={40}>
        <p className="text-sm font-medium text-white/75">Member since 2024</p>
        <p className="mt-1 text-2xl font-semibold">Nusrat Jahan</p>
      </TiltLayer>
      <TiltLayer depth={70} className="absolute bottom-6 left-6">
        <p className="text-4xl font-semibold tabular-nums">No. 042</p>
      </TiltLayer>
    </TiltCard>
  );
}

/** Variants: The surface under the tilt. plain leaves the styling to you. */
export function TiltCardVariants() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-7">
      {(['raised', 'bezel', 'glass', 'beam'] as const).map((variant) => (
        <TiltCard key={variant} variant={variant} className="grid h-32 place-items-center text-sm font-medium">
          {variant}
        </TiltCard>
      ))}
    </div>
  );
}

/** Simple tilt: Works as a plain card. Nothing inside has to be a layer. */
export function TiltCardSimple() {
  return (
    <TiltCard containerClassName="max-w-xs" className="p-6">
      <p className="font-semibold">Organic honey</p>
      <p className="mt-1 text-sm text-muted-foreground">Raw, from the Sundarbans. ৳ 625 a jar.</p>
    </TiltCard>
  );
}

/** Layers: A higher depth floats further off the card and drifts more. */
export function TiltCardLayers() {
  return (
    <TiltCard containerClassName="max-w-xs" className="grid h-56 place-items-center" maxTilt={16}>
      <TiltLayer depth={20} className="col-start-1 row-start-1">
        <div className="size-36 rounded-3xl bg-accent" />
      </TiltLayer>
      <TiltLayer depth={60} className="col-start-1 row-start-1">
        <div className="size-24 rounded-2xl bg-card shadow-dx-2" />
      </TiltLayer>
      <TiltLayer depth={100} className="col-start-1 row-start-1 text-brand">
        <Package size={40} variant="duotone" />
      </TiltLayer>
    </TiltCard>
  );
}

/** Gentle or strong: Lower maxTilt for big cards. A smaller perspective makes the 3D stronger. */
export function TiltCardStrength() {
  return (
    <div className="grid w-full max-w-lg gap-6 sm:grid-cols-2">
      <TiltCard maxTilt={4} hoverScale={1} glare={false} className="grid h-32 place-items-center text-sm font-medium">
        Gentle, no glare
      </TiltCard>
      <TiltCard maxTilt={20} perspective={500} className="grid h-32 place-items-center text-sm font-medium">
        Strong
      </TiltCard>
    </div>
  );
}
