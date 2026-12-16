import { getBlocks, getItems } from '@/lib/site';

export type Share = { name: string; label: string; title: string; text: string };

/** Every share picture: /og/<name>.png. */
export function getShares(): Share[] {
  const parts = getItems().length, blocks = getBlocks().length;
  return [
    { name: 'home', label: 'Free and open source', title: 'React components with real depth', text: `${parts} components and ${blocks} blocks to copy into your project.` },
    { name: 'components', label: 'Components', title: `${parts} React components`, text: 'See them live, then copy the code.' },
    { name: 'blocks', label: 'Blocks', title: `${blocks} finished page sections`, text: 'Website, shop, booking, orders, invoices and team.' },
    { name: 'docs', label: 'Documentation', title: 'Start by hand or with AI', text: 'Set up DropX UI in Next.js or Vite.' },
    { name: 'docs-ai', label: 'Documentation', title: 'Build with AI', text: 'Let your AI tool use finished parts and spend fewer tokens.' },
    ...getItems().map((item) => ({ name: item.name, label: 'React component', title: item.title, text: item.description })),
    ...getBlocks().map((item) => ({ name: item.name, label: 'React block', title: item.title, text: item.description })),
  ];
}
