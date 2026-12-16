'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

/** Page numbers with gaps, for example 1 … 4 5 6 … 12. */
function pageList(page: number, total: number, siblings = 1): (number | 'gap')[] {
  const out: (number | 'gap')[] = [];
  const start = Math.max(2, page - siblings);
  const end = Math.min(total - 1, page + siblings);
  out.push(1);
  if (start > 2) out.push('gap');
  for (let i = start; i <= end; i++) out.push(i);
  if (end < total - 1) out.push('gap');
  if (total > 1) out.push(total);
  return out;
}

type PaginationProps = Omit<React.ComponentProps<'nav'>, 'onChange'> & {
  page: number;
  total: number;
  onPageChange: (page: number) => void;
  siblings?: number;
  /** Show "Previous" and "Next" words next to the arrows. */
  withLabels?: boolean;
  /** compact shows "3 of 12" and no page numbers. dots is for slides and short lists. */
  variant?: 'soft' | 'solid' | 'outline' | 'pill' | 'compact' | 'dots';
  size?: 'sm' | 'md' | 'lg';
};

const edge =
  'inline-flex items-center justify-center gap-1.5 bg-card font-medium shadow-dx-1 outline-none transition-[background-color,transform] hover:bg-muted active:translate-y-px focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-40';

const sizes = {
  sm: { edge: 'h-8 min-w-8 px-2 text-[13px]', cell: 'size-7 text-[13px] sm:size-8' },
  md: { edge: 'h-9 min-w-9 px-2.5 text-sm', cell: 'size-8 text-sm sm:size-9' },
  lg: { edge: 'h-11 min-w-11 px-3.5 text-base', cell: 'size-9 text-base sm:size-11' },
};

const current = {
  soft: 'bg-accent text-accent-foreground',
  solid: 'dx-brand-gradient text-brand-foreground shadow-dx-brand',
  outline: 'bg-card text-foreground shadow-[inset_0_0_0_1.5px_var(--brand)]',
  pill: 'bg-primary text-primary-foreground shadow-dx-key',
};

function Pagination({ page, total, onPageChange, siblings = 1, withLabels = false, variant = 'soft', size = 'md', className, ...props }: PaginationProps) {
  const round = variant === 'pill' ? 'rounded-full' : 'rounded-lg';
  const button = cn(edge, sizes[size].edge, round);
  const cell = cn('grid place-items-center', sizes[size].cell, round);
  return (
    <nav aria-label="Pages" data-slot="pagination" className={cn('flex items-center justify-between gap-1 sm:gap-3', className)} {...props}>
      <button type="button" className={button} disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page">
        <ChevronLeft className="size-4" strokeWidth={2} />
        {withLabels && <span className="hidden sm:inline">Previous</span>}
      </button>
      {variant === 'compact' ? (
        <span aria-live="polite" className="px-2 text-sm text-muted-foreground tabular-nums">
          <span className="font-semibold text-foreground">{page}</span> of {total}
        </span>
      ) : variant === 'dots' ? (
        <ul className="flex items-center">
          {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
            <li key={p}>
              <button
                type="button"
                aria-label={`Page ${p}`}
                aria-current={p === page ? 'page' : undefined}
                onClick={() => onPageChange(p)}
                className="group/dot grid h-6 min-w-6 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className={cn('h-2 rounded-full transition-[width,background-color] duration-300 ease-dx-out', p === page ? 'w-6 dx-brand-gradient' : 'w-2 bg-input group-hover/dot:bg-muted-foreground')} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {pageList(page, total, siblings).map((p, i) =>
            p === 'gap' ? (
              <li key={`g${i}`} className={cn(cell, 'text-muted-foreground')} aria-hidden>
                …
              </li>
            ) : (
              <li key={p}>
                <button
                  type="button"
                  aria-label={`Page ${p}`}
                  aria-current={p === page ? 'page' : undefined}
                  onClick={() => onPageChange(p)}
                  className={cn(
                    cell,
                    'font-medium tabular-nums outline-none transition-[background-color,color,translate] active:translate-y-px focus-visible:ring-[3px] focus-visible:ring-ring/40',
                    p === page ? current[variant] : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  {p}
                </button>
              </li>
            ),
          )}
        </ul>
      )}
      <button type="button" className={button} disabled={page >= total} onClick={() => onPageChange(page + 1)} aria-label="Next page">
        {withLabels && <span className="hidden sm:inline">Next</span>}
        <ChevronRight className="size-4" strokeWidth={2} />
      </button>
    </nav>
  );
}

export { Pagination, pageList };
