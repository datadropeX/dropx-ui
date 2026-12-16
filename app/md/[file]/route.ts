import { blockMarkdown, componentMarkdown } from '@/lib/markdown';
import { getBlock, getBlocks, getItem, getItems } from '@/lib/site';

export const dynamic = 'force-static';
export const dynamicParams = false;

/** /md/button.md: one component or block as markdown, for AI tools. */
export function generateStaticParams() {
  return [...getItems(), ...getBlocks()].map((item) => ({ file: `${item.name}.md` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const name = (await params).file.replace(/\.md$/, '');
  const item = getItem(name);
  const block = getBlock(name);
  if (!item && !block) return new Response('Not found', { status: 404 });
  return new Response(item ? componentMarkdown(item) : blockMarkdown(block!), { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
