import { DocsNav, DocsPager, DocsToc } from '@/components/site/DocsNav';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="wrap grid gap-x-10 gap-y-10 pt-10 pb-24 sm:pt-14 lg:grid-cols-[208px_minmax(0,1fr)] xl:grid-cols-[208px_minmax(0,1fr)_200px] xl:gap-x-16">
      <aside className="min-w-0"><div className="lg:sticky lg:top-28"><DocsNav /></div></aside>
      <article className="mx-auto w-full max-w-3xl min-w-0">
        {children}
        <DocsPager />
      </article>
      <aside className="hidden xl:block"><DocsToc /></aside>
    </main>
  );
}
