'use client';

import { GlassNav } from '@/registry/dropx/ui/glass-nav';

const links = [{ label: 'Routes', href: '#routes' }, { label: 'Islands', href: '#islands' }];

/** In your theme: With no colours set it wears the theme, in light and dark. */
export function GlassNavTheme() {
  return (
    <div className="h-56 w-full max-w-3xl overflow-auto rounded-2xl border bg-muted pt-3.5">
      <GlassNav brand="Shopfront" links={links} action={{ label: 'Sign in', href: '#sign-in' }} />
      <div className="mx-auto mt-10 grid w-[calc(100%-40px)] gap-3 pb-10">
        {[1, 2, 3, 4].map((row) => <div key={row} className="h-20 rounded-xl bg-card" />)}
      </div>
    </div>
  );
}

/** Your own colours: Six variables set the glass, the line, the hover, the open menu and the button. */
export function GlassNavColors() {
  return (
    <div className="relative isolate h-56 w-full max-w-3xl overflow-hidden rounded-2xl text-[#f3efff]">
      <img src="/media/milky-way.webp" alt="" className="absolute inset-0 -z-10 size-full object-cover" />
      <GlassNav
        className="mt-3.5 [--nav-button:#f3efff] [--nav-hover:#ffffff1a] [--nav-ink:#15102b] [--nav-line:#ffffff24] [--nav-open:#120e26] [--nav:#0d0a1f80]"
        brand="Vesper"
        links={links}
        action={{ label: 'Tickets', href: '#tickets' }}
      />
    </div>
  );
}
