import * as React from 'react';
import { Slot } from 'radix-ui';
import { ChevronRight } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

function Breadcrumb(props: React.ComponentProps<'nav'>) {
  return <nav aria-label="Breadcrumb" data-slot="breadcrumb" {...props} />;
}

const listLooks = {
  plain: '',
  boxed: 'w-fit rounded-xl bg-card px-2.5 py-1.5 shadow-dx-1',
  /** No fills. The page you are on is only darker. */
  quiet:
    '[&_[data-slot=breadcrumb-link]]:px-0 [&_[data-slot=breadcrumb-link]]:hover:bg-transparent [&_[data-slot=breadcrumb-page]]:bg-transparent [&_[data-slot=breadcrumb-page]]:px-0 [&_[data-slot=breadcrumb-page]]:text-foreground',
  pills: '[&_[data-slot=breadcrumb-link]]:rounded-full [&_[data-slot=breadcrumb-link]]:bg-secondary [&_[data-slot=breadcrumb-link]]:px-3 [&_[data-slot=breadcrumb-link]]:py-1 [&_[data-slot=breadcrumb-page]]:rounded-full [&_[data-slot=breadcrumb-page]]:px-3 [&_[data-slot=breadcrumb-page]]:py-1',
};

type BreadcrumbListProps = React.ComponentProps<'ol'> & { variant?: keyof typeof listLooks; size?: 'sm' | 'md' | 'lg' };

function BreadcrumbList({ className, variant = 'plain', size = 'md', ...props }: BreadcrumbListProps) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'flex flex-wrap items-center gap-1.5 font-medium text-muted-foreground',
        { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }[size],
        listLooks[variant],
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="breadcrumb-item" className={cn('inline-flex items-center gap-1.5 [&_svg]:size-4', className)} {...props} />;
}

function BreadcrumbLink({ asChild, className, ...props }: React.ComponentProps<'a'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'a';
  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn('inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors hover:bg-muted hover:text-foreground', className)}
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn('inline-flex items-center gap-1.5 rounded-md bg-accent px-2 py-0.5 text-accent-foreground', className)}
      {...props}
    />
  );
}

type BreadcrumbSeparatorProps = React.ComponentProps<'li'> & { mark?: 'chevron' | 'slash' | 'dot' };

/** Put any icon inside to use it instead of a mark. */
function BreadcrumbSeparator({ children, className, mark = 'chevron', ...props }: BreadcrumbSeparatorProps) {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden className={cn('text-border [&>svg]:size-4', className)} {...props}>
      {children ??
        {
          chevron: <ChevronRight className="text-muted-foreground/60!" strokeWidth={2} />,
          slash: <span className="px-0.5 text-muted-foreground/60">/</span>,
          dot: <span className="mx-1 block size-1 rounded-full bg-muted-foreground/50" />,
        }[mark]}
    </li>
  );
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span data-slot="breadcrumb-ellipsis" role="presentation" className={cn('grid size-7 place-items-center', className)} {...props}>
      …<span className="sr-only">More</span>
    </span>
  );
}

export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis };
