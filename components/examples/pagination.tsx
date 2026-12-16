'use client';

import * as React from 'react';
import { Pagination } from '@/registry/dropx/ui/pagination';

/** Variants: compact saves space under a table. dots suits a photo slider. */
export function PaginationVariants() {
  const [page, setPage] = React.useState(3);

  return (
    <div className="grid justify-items-center gap-6">
      {(['soft', 'solid', 'outline', 'pill', 'compact', 'dots'] as const).map((variant) => (
        <Pagination key={variant} variant={variant} page={page} total={6} onPageChange={setPage} aria-label={`Pages, ${variant}`} />
      ))}
    </div>
  );
}

/** Sizes: Large gives thumbs more room on a phone. */
export function PaginationSizes() {
  const [page, setPage] = React.useState(2);

  return (
    <div className="grid justify-items-center gap-5">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Pagination key={size} size={size} page={page} total={4} onPageChange={setPage} aria-label={`Pages, ${size}`} />
      ))}
    </div>
  );
}

/** With words: withLabels adds Previous and Next. On phones only the arrows show. */
export function PaginationLabels() {
  const [page, setPage] = React.useState(2);

  return <Pagination page={page} total={5} onPageChange={setPage} withLabels />;
}

/** With a list: Work out the slice from the page number. */
export function PaginationList() {
  const orders = Array.from({ length: 23 }, (_, i) => `Order #${1042 - i}`);
  const perPage = 4;
  const [page, setPage] = React.useState(1);
  const shown = orders.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="grid w-full max-w-sm justify-items-center gap-5">
      <ul className="min-h-[181px] w-full divide-y self-start rounded-xl border bg-card px-4 text-sm">
        {shown.map((order) => (
          <li key={order} className="py-3">{order}</li>
        ))}
      </ul>
      <Pagination page={page} total={Math.ceil(orders.length / perPage)} onPageChange={setPage} siblings={0} />
    </div>
  );
}
