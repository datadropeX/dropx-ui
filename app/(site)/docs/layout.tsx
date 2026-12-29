import { DocsNav, DocsPager, DocsToc } from '@/components/site/DocsNav';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="wrap grid gap-x-10 gap-y-10 pt-8 pb-28 sm:pt-12 lg:grid-cols-[208px_minmax(0,1fr)] xl:grid-cols-[208px_minmax(0,1fr)_190px] xl:gap-x-14">
      <aside className="min-w-0"><div className="lg:sticky lg:top-24"><DocsNav /></div></aside>
      <article className="mx-auto w-full max-w-[860px] min-w-0">
        {children}
        <DocsPager />
      </article>
      <aside className="hidden xl:block"><DocsToc /></aside>
    </main>
  );
}
