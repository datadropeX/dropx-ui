import Link from 'next/link';
import { ArrowRight } from 'dropx-icons/react';

export function CatalogHead({ title, count, text }: { title: string; count: number; text: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 sm:mb-14">
      <div>
        <h1 className="flex items-start gap-3 text-5xl font-semibold tracking-[-0.045em] sm:text-7xl">
          {title}
          <span className="mt-1 text-lg font-medium tracking-normal text-brand tabular-nums sm:mt-2 sm:text-2xl">{count}</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">{text}</p>
      </div>
      <Link href="/docs/installation/" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand">
        Set up your project <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
