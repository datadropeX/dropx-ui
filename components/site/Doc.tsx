import { slugOf } from '@/lib/catalog';

/** Building blocks for documentation pages. */
export function DocHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="mb-10">
      <h1 className="text-[clamp(40px,5vw,72px)] leading-none font-semibold tracking-[-0.06em] text-balance">{title}</h1>
      <p className="mt-5 max-w-[60ch] text-xl leading-normal text-muted-foreground">{children}</p>
    </header>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-18">
      <h2 id={slugOf(title)} className="text-[clamp(27px,2.6vw,36px)] leading-tight font-semibold tracking-[-0.045em]">{title}</h2>
      {children}
    </section>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-[68ch] text-[17px] leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-brand [&_strong]:font-semibold [&_strong]:text-foreground">{children}</p>;
}

/** Code inside a sentence. */
export function C({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">{children}</code>;
}

export function Note({ children }: { children: React.ReactNode }) {
  return <div className="mt-5 rounded-xl bg-accent px-5 py-4 text-base leading-relaxed text-accent-foreground [&_code]:bg-card [&_strong]:font-semibold">{children}</div>;
}

export function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="mt-8 ml-[14px] grid [counter-reset:step]">{children}</ol>;
}

export function Step({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <li className="relative min-w-0 border-l pb-10 pl-8 [counter-increment:step] last:border-transparent last:pb-0 before:absolute before:top-0 before:-left-[15px] before:grid before:size-[29px] before:place-items-center before:rounded-lg before:bg-primary before:text-[14px] before:font-semibold before:text-primary-foreground before:content-[counter(step)]">
      <h3 id={id} className="text-[21px] leading-[29px] font-semibold tracking-[-0.03em]">{title}</h3>
      {children}
    </li>
  );
}

/** A two or three column reference table. */
export function Reference({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="mt-5 overflow-x-auto border-b">
      <table className="w-full text-left">
        <thead className="border-b"><tr>{head.map((h) => <th key={h} className="py-3 pr-6 font-semibold">{h}</th>)}</tr></thead>
        <tbody className="divide-y">{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} className="py-3.5 pr-6 align-top leading-relaxed text-muted-foreground">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
