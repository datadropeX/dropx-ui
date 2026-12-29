import Link from 'next/link';
import { Repository } from 'dropx-icons/react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { HeaderNav } from './HeaderNav';
import { SiteSearch } from './SiteSearch';
import { Button } from '@/registry/dropx/ui/button';
import { getBlocks, getCard, getItems, GITHUB_URL, ICONS_URL } from '@/lib/site';

const shown = ['hero-restaurant', 'hero-estate', 'hero-planet'];

export function Header() {
  const blocks = getBlocks();
  const shelves = [...new Set(blocks.map((block) => block.category))].map((name) => ({ name, count: blocks.filter((block) => block.category === name).length }));
  return (
    <header className="sticky top-3 z-40 mt-3 h-[60px]">
      <div className="wrap">
        <HeaderNav
          iconsUrl={ICONS_URL}
          blocks={blocks.length}
          components={getItems().length}
          shelves={shelves}
          picks={shown.flatMap((name) => blocks.filter((block) => block.name === name)).map(getCard)}
          brand={
            <Link href="/" className="brand mr-3 flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Logo size={27} />
              <span className="text-[17px] font-semibold tracking-[-0.035em] max-lg:group-has-[[data-shelf-button]]/bar:hidden">DropX UI</span>
            </Link>
          }
        >
          {/* On a phone the shelf button needs this room. */}
          <div className="contents max-sm:group-has-[[data-shelf-button]]/bar:hidden"><SiteSearch /></div>
          <ThemeToggle />
          <a href={GITHUB_URL} aria-label="DropX UI on GitHub" className="hidden size-10 place-items-center rounded-lg outline-none transition-colors hover:bg-foreground/7 focus-visible:ring-2 focus-visible:ring-ring sm:grid">
            <Repository size={19} />
          </a>
          <Button asChild variant="brand" className="hidden h-[42px] rounded-lg px-4 text-[15px] sm:inline-flex"><Link href="/docs/installation/">Get started</Link></Button>
          <MobileMenu githubUrl={GITHUB_URL} iconsUrl={ICONS_URL} />
        </HeaderNav>
      </div>
    </header>
  );
}
