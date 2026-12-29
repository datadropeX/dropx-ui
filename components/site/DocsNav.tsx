'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';
import { docs } from '@/lib/navigation';

const clean = (path: string) => `${path.replace(/\/$/, '')}/`;

export function DocsNav() {
  const pathname = clean(usePathname());
  const groups = [...new Set(docs.map((doc) => doc.group))];
  return (
    <nav aria-label="Documentation" className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-6 lg:overflow-visible">
      {groups.map((group) => (
        <div key={group} className="flex shrink-0 gap-1 lg:flex-col">
          <p className="mb-1 hidden px-3 text-[15px] font-semibold lg:block">{group}</p>
          {docs.filter((doc) => doc.group === group).map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={cn('rounded-lg px-3 py-2 text-[15px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', pathname === href ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}
            >
              {label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

/** Headings of the open page. Read from the page itself, so it never goes out of date. */
export function DocsToc() {
  const pathname = usePathname();
  const [headings, setHeadings] = React.useState<{ id: string; text: string; sub: boolean }[]>([]);
  React.useEffect(() => {
    setHeadings([...document.querySelectorAll<HTMLElement>('article h2[id], article h3[id]')].map((h) => ({ id: h.id, text: h.textContent ?? '', sub: h.tagName === 'H3' })));
  }, [pathname]);
  if (!headings.length) return null;
  return (
    <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto text-sm">
      <p className="mb-3 font-semibold">On this page</p>
      <ul className="grid gap-2.5 border-l pl-4">
        {headings.map(({ id, text, sub }) => (
          <li key={id} className={sub ? 'pl-3' : undefined}><a href={`#${id}`} className="text-muted-foreground transition-colors hover:text-foreground">{text}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export function DocsPager() {
  const pathname = clean(usePathname());
  const index = docs.findIndex((doc) => doc.href === pathname);
  const previous = docs[index - 1];
  const next = docs[index + 1] ?? { href: '/components/', label: 'Browse components' };
  return (
    <div className="mt-20 flex items-center justify-between gap-6 border-t pt-7 text-[clamp(19px,2vw,28px)] font-semibold tracking-[-0.04em]">
      {previous ? <Link href={previous.href} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft size={16} /> {previous.label}</Link> : <span />}
      <Link href={next.href} className="inline-flex items-center gap-2 transition-colors hover:text-brand">{next.label} <ArrowRight size={16} /></Link>
    </div>
  );
}
