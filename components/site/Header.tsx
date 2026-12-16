import Link from 'next/link';
import { ArrowUpRight, Repository } from 'dropx-icons/react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { HeaderNav } from './HeaderNav';
import { SiteSearch } from './SiteSearch';
import { Button } from '@/registry/dropx/ui/button';
import { GITHUB_URL, ICONS_URL } from '@/lib/site';

export function Header() {
  return (
    <header className="site-header sticky top-0 z-40 pt-3 pb-2 sm:pt-4">
      <div className="wrap flex h-[68px] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] rounded-[22px] border border-border/80 bg-background/85 px-3 shadow-[0_4px_24px_-8px_rgb(0_0_0/0.12)] backdrop-blur-2xl sm:px-4 dark:shadow-[0_8px_32px_-12px_rgb(0_0_0/0.7)]">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" className="brand group flex shrink-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="grid size-10 place-items-center rounded-xl border bg-card shadow-dx-1 transition-colors group-hover:bg-accent group-hover:text-brand">
              <Logo size={25} />
            </span>
            <span className="text-[17px] font-semibold tracking-[-0.04em]">DropX <span className="font-normal text-muted-foreground">UI</span></span>
          </Link>
          <span className="hidden rounded-md border border-brand/15 bg-accent/70 px-1.5 py-0.5 font-mono text-[10px] text-accent-foreground xl:inline-flex">v0.2</span>
        </div>
        <HeaderNav iconsUrl={ICONS_URL} />
        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
          <SiteSearch />
          <a href={GITHUB_URL} aria-label="DropX UI on GitHub" className="hidden size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:flex">
            <Repository size={19} />
          </a>
          <span aria-hidden className="mr-1 hidden h-5 w-px bg-border sm:block" />
          <ThemeToggle />
          <Button asChild size="sm" className="group ml-1 hidden h-10 rounded-xl px-4 sm:inline-flex">
            <Link href="/docs/installation/">Get started <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" /></Link>
          </Button>
          <MobileMenu githubUrl={GITHUB_URL} iconsUrl={ICONS_URL} />
        </div>
      </div>
    </header>
  );
}
