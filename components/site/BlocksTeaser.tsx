import Link from 'next/link';
import { ArrowRight } from 'dropx-icons/react';

type Pick = { name: string; title: string; category: string };

/** Live, scaled-down previews of a few blocks, each one a link to its page. */
export function BlocksTeaser({ picks }: { picks: Pick[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {picks.map((b) => (
        <Link
          key={b.name}
          href={`/blocks/${b.name}/`}
          className="group relative min-w-0 overflow-hidden rounded-2xl border bg-card shadow-dx-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-dx-3"
        >
          <div className="@container relative aspect-[16/10] overflow-hidden border-b bg-subtle">
            <iframe
              scrolling="no"
              src={`/preview/${b.name}/`}
              title={b.title}
              loading="lazy"
              // Not focusable, so a preview can never pull the page down to itself.
              inert
              className="pointer-events-none absolute top-0 left-0 h-[800px] w-[1280px] origin-top-left transition-[scale] duration-500 [--zoom:1] group-hover:[--zoom:1.03]"
              // Card width divided by 1280px, so the page always fills the card.
              style={{ scale: 'calc(tan(atan2(100cqw, 1280px)) * var(--zoom))' }}
            />
          </div>
          <div className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold">{b.title}</p>
              <p className="text-sm text-muted-foreground">{b.category}</p>
            </div>
            <ArrowRight size={18} className="shrink-0 text-muted-foreground! transition-transform group-hover:translate-x-1 group-hover:text-brand!" />
          </div>
        </Link>
      ))}
    </div>
  );
}
