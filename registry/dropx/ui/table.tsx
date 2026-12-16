import * as React from 'react';
import { ChevronDown } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

const shells = {
  framed: 'rounded-xl border bg-card shadow-[0_1px_2px_rgb(16_24_40/0.05)]',
  bezel: 'rounded-xl bg-card shadow-dx-bezel',
  plain: '[&_[data-slot=table-header]]:bg-transparent',
  striped: 'rounded-xl border bg-card [&_[data-slot=table-body]>tr:nth-child(even)]:bg-muted/60 [&_[data-slot=table-row]]:border-0',
  /** Every row is its own raised card. */
  cards: '-mx-1 px-1 pb-2 [&_[data-slot=table-header]]:bg-transparent [&_table]:border-separate [&_table]:border-spacing-y-2 [&_tr]:border-0 [&_[data-slot=table-body]_td]:bg-card [&_[data-slot=table-body]_td:first-child]:rounded-l-xl [&_[data-slot=table-body]_td:last-child]:rounded-r-xl [&_[data-slot=table-body]>tr]:rounded-xl [&_[data-slot=table-body]>tr]:shadow-dx-1 [&_[data-slot=table-body]>tr:hover]:shadow-dx-2',
};

const densities = {
  compact: '[&_td]:py-2 [&_th]:h-9',
  normal: '',
  roomy: '[&_td]:py-5 [&_th]:h-13',
};

type TableProps = React.ComponentProps<'table'> & {
  variant?: keyof typeof shells;
  density?: keyof typeof densities;
  /** Keeps the header in view. Set a height on containerClassName. */
  stickyHeader?: boolean;
  /** Classes for the box that scrolls. */
  containerClassName?: string;
};

/** A table in a shell that scrolls sideways on small screens. */
function Table({ className, variant = 'framed', density = 'normal', stickyHeader, containerClassName, ...props }: TableProps) {
  return (
    <div
      data-slot="table-container"
      className={cn(
        'relative w-full overflow-x-auto',
        shells[variant],
        densities[density],
        stickyHeader && 'overflow-y-auto [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10 [&_thead]:bg-muted',
        containerClassName,
      )}
    >
      <table data-slot="table" className={cn('w-full caption-bottom text-sm', className)} {...props} />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return <thead data-slot="table-header" className={cn('bg-muted/60 [&_tr]:border-b', className)} {...props} />;
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return <tbody data-slot="table-body" className={cn('[&_tr:last-child]:border-0', className)} {...props} />;
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return <tfoot data-slot="table-footer" className={cn('border-t bg-muted/40 font-medium', className)} {...props} />;
}

function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn('border-b transition-colors hover:bg-muted/40 data-[state=selected]:bg-accent/50', className)}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      data-slot="table-head"
      className={cn('h-11 px-4 text-left align-middle text-xs font-medium whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0', className)}
      {...props}
    />
  );
}

type TableSortProps = React.ComponentProps<'th'> & {
  /** The order shown now. Leave it out when this column is not sorted. */
  direction?: 'asc' | 'desc';
  onSort: () => void;
};

/** A header cell that sorts its column. */
function TableSort({ direction, onSort, className, children, ...props }: TableSortProps) {
  return (
    <TableHead aria-sort={direction ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'} className={className} {...props}>
      <button
        type="button"
        onClick={onSort}
        className={cn('-mx-2 inline-flex items-center gap-1 rounded-md px-2 py-1 outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring', direction && 'text-foreground')}
      >
        {children}
        <ChevronDown strokeWidth={2} className={cn('size-3.5 transition-[rotate,opacity]', direction === 'asc' && 'rotate-180', !direction && 'opacity-30')} />
      </button>
    </TableHead>
  );
}

function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return (
    <td data-slot="table-cell" className={cn('px-4 py-3.5 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0', className)} {...props} />
  );
}

function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return <caption data-slot="table-caption" className={cn('py-3 text-sm text-muted-foreground', className)} {...props} />;
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableSort, TableRow, TableCell, TableCaption };
