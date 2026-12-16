import { slugOf } from '@/lib/catalog';

/** Building blocks for documentation pages. */
export function DocHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="mb-10">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</p>
    </header>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 id={slugOf(title)} className="text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-brand [&_strong]:font-semibold [&_strong]:text-foreground">{children}</p>;
}

/** Code inside a sentence. */
export function C({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">{children}</code>;
}

export function Note({ children }: { children: React.ReactNode }) {
  return <div className="mt-5 rounded-xl border bg-subtle px-5 py-4 text-[15px] leading-relaxed text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground">{children}</div>;
}

export function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="mt-8 ml-[14px] grid [counter-reset:step]">{children}</ol>;
}

export function Step({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <li className="relative min-w-0 border-l pb-10 pl-8 [counter-increment:step] last:border-transparent last:pb-0 before:absolute before:top-0 before:-left-[15px] before:grid before:size-[29px] before:place-items-center before:rounded-full before:border before:bg-card before:text-[13px] before:font-semibold before:text-brand before:content-[counter(step)]">
      <h3 id={id} className="text-lg font-semibold">{title}</h3>
      {children}
    </li>
  );
}

/** A two or three column reference table. */
export function Reference({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-subtle"><tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody className="divide-y">{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} className="px-4 py-3 align-top leading-relaxed text-muted-foreground">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
