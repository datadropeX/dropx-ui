import type { Metadata } from 'next';
import { Catalog } from '@/components/site/Catalog';
import { CatalogHead } from '@/components/site/CatalogHead';
import { addCommand, getItems } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Components', description: 'Browse every DropX UI React component. Live previews, source code and installation commands.', path: '/components/', picture: 'components' });

export default function ComponentsPage() {
  const items = getItems();
  return (
    <main className="wrap pt-10 pb-24 sm:pt-14">
      <CatalogHead title="Components" count={items.length} text="Try any of them right here. Open one for its code, or copy the install command from its card." />
      <Catalog kind="components" items={items.map(({ name, title, category, description }) => ({ name, title, category, description, command: addCommand(name) }))} />
    </main>
  );
}
