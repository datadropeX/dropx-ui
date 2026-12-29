import Link from 'next/link';
import { ArrowRight } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { CookieSettings } from './CookieNotice';
import { PixelLogo } from './PixelLogo';
import { GITHUB_URL, ICONS_URL } from '@/lib/site';

const links = [
  { label: 'Blocks', href: '/blocks/' }, { label: 'Components', href: '/components/' }, { label: 'Docs', href: '/docs/' }, { label: 'Build with AI', href: '/docs/ai/' },
  { label: 'DropX Icons', href: ICONS_URL }, { label: 'GitHub', href: GITHUB_URL }, { label: 'Privacy', href: '/privacy/' },
];
const look = 'rounded outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="wrap">
        <div className="grid items-end gap-x-10 md:grid-cols-[1fr_auto]">
          <div className="pt-14 pb-6 md:pb-14">
            <p className="text-[clamp(34px,3.9vw,58px)] leading-[1.02] font-semibold tracking-[-0.05em]">Copy the code.<br />Keep the code.</p>
            <Button asChild variant="brand" size="lg" className="mt-7"><Link href="/blocks/">Pick a block <ArrowRight /></Link></Button>
          </div>
          <PixelLogo plain className="aspect-square w-[min(460px,84vw)] max-md:-ml-12" />
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 border-t pt-5 pb-8 text-muted-foreground">
          {links.map(({ label, href }) => (href.startsWith('/') ? <Link key={href} href={href} className={look}>{label}</Link> : <a key={href} href={href} className={look}>{label}</a>))}
          <CookieSettings className={look} />
          <p className="md:ml-auto">Made by <a href="https://datadropx.net" className={`font-medium text-foreground ${look}`}>DataDropX</a>. MIT licence.</p>
        </div>
      </div>
    </footer>
  );
}
