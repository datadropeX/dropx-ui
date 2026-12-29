import type { Metadata } from 'next';
import { BlocksBrowser } from '@/components/site/BlocksBrowser';
import { getBlocks, getCard } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Blocks', description: 'Free page sections for real businesses: restaurants, homes, hotels, shops, booking, orders and invoices. Built with DropX UI and DropX Icons.', path: '/blocks/', picture: 'blocks' });

export default function BlocksPage() {
  return <BlocksBrowser blocks={getBlocks().map(getCard)} />;
}
