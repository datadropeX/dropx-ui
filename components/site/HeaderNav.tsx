'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';
import { navigation } from '@/lib/navigation';

export function HeaderNav({ iconsUrl }: { iconsUrl: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-full border border-border/60 bg-muted/50 p-1 lg:flex">
      {navigation.map((link) => {
        const active = `${pathname.replace(/\/$/, '')}/`.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? 'page' : undefined}
            className={cn('rounded-full px-3 py-2 text-[13px] font-medium outline-none transition-[color,background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-ring', active ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:bg-card/80 hover:text-foreground')}
          >
            {link.label}
          </Link>
        );
      })}
      <span aria-hidden className="mx-1 h-4 w-px bg-border" />
      <a href={iconsUrl} className="group inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:bg-card/80 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
        Icons <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
      </a>
    </nav>
  );
}
