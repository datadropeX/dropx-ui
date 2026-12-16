import type { Metadata } from 'next';
import { BlockView } from '@/components/site/blocks';
import { getBlocks } from '@/lib/site';

export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return getBlocks().map((b) => ({ slug: b.name }));
}

export default async function Preview({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlockView name={slug} />;
}
