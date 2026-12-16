import type { Metadata } from 'next';
import { Catalog } from '@/components/site/Catalog';
import { CatalogHead } from '@/components/site/CatalogHead';
import { addCommand, getBlocks } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Blocks', description: 'Free page sections for real businesses: website, shop, booking, orders, invoices, team and settings. Built with DropX UI and DropX Icons.', path: '/blocks/', picture: 'blocks' });

export default function BlocksPage() {
  const blocks = getBlocks();
  return (
    <main className="wrap pt-10 pb-24 sm:pt-14">
      <CatalogHead title="Blocks" count={blocks.length} text="Whole sections for a real business: sell, book, ship, bill. Each one works when you click it, and takes your own data through props." />
      <Catalog kind="blocks" items={blocks.map(({ name, title, category, description }) => ({ name, title, category, description, command: addCommand(name) }))} />
    </main>
  );
}
