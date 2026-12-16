import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Logo } from './Logo';
import { FooterWordmark } from './FooterWordmark';
import { CookieSettings } from './CookieNotice';
import { GITHUB_URL, ICONS_URL } from '@/lib/site';

const groups = [
  { title: 'Explore', links: [{ label: 'Components', href: '/components/' }, { label: 'Blocks', href: '/blocks/' }, { label: 'DropX Icons', href: ICONS_URL }] },
  { title: 'Get started', links: [{ label: 'Documentation', href: '/docs/' }, { label: 'Installation', href: '/docs/installation/' }, { label: 'Build with AI', href: '/docs/ai/' }, { label: 'Your first button', href: '/components/button/' }] },
  { title: 'Connect', links: [{ label: 'GitHub', href: GITHUB_URL }, { label: 'DataDropX', href: 'https://datadropx.net' }] },
];

const linkClass = 'group inline-flex items-center gap-1 text-[15px] text-muted-foreground transition-colors hover:text-foreground';

export function Footer() {
  return (
    <footer className="wrap pb-4 sm:pb-6">
      <div className="@container relative overflow-hidden rounded-[28px] border bg-subtle">
        <div className="relative px-6 sm:px-10 lg:px-14">
          <div className="grid gap-12 pt-12 pb-12 sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <div>
              <Link href="/" className="brand inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight">
                <Logo size={27} animate={false} />DropX <span className="-ml-1.5 font-normal text-muted-foreground">UI</span>
              </Link>
              <p className="mt-6 max-w-md text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl">
                Copy the code. Keep the code.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="brand"><Link href="/components/">Pick a component <ArrowRight /></Link></Button>
                <Button asChild variant="outline"><a href={GITHUB_URL}>View on GitHub <ArrowUpRight /></a></Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3">
              {groups.map((group) => (
                <nav key={group.title} aria-label={`Footer ${group.title}`}>
                  <h2 className="mb-4 text-sm font-semibold">{group.title}</h2>
                  <ul className="grid gap-3">
                    {group.links.map(({ href, label }) => (
                      <li key={href}>
                        {href.startsWith('/') ? (
                          <Link href={href} className={linkClass}>{label}</Link>
                        ) : (
                          <a href={href} className={linkClass}>
                            {label}
                            <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t py-5 text-sm text-muted-foreground">
            <p>Made by <a href="https://datadropx.net" className="font-medium text-foreground hover:text-brand">DataDropX</a></p>
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2"><Link href="/privacy/" className="transition-colors hover:text-foreground">Privacy</Link><CookieSettings className="rounded outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring" /><span>MIT licence. Free for client and paid work.</span></p>
          </div>
        </div>
        <FooterWordmark />
      </div>
    </footer>
  );
}
