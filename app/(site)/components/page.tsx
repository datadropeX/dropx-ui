import type { Metadata } from 'next';
import { Catalog } from '@/components/site/Catalog';
import { getCard, getItems } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Components', description: 'Browse every DropX UI React component. Live previews, source code and installation commands.', path: '/components/', picture: 'components' });

export default function ComponentsPage() {
  return <Catalog items={getItems().map(getCard)} />;
}
