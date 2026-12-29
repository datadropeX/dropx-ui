import fs from 'node:fs';
import path from 'node:path';
import { alsoCalled, slugOf } from '@/lib/catalog';
import { getExamples } from '@/lib/examples';
import { docs } from '@/lib/navigation';
import { getBlocks, getItems } from '@/lib/site';

export type SearchGroup = 'Docs' | 'Components' | 'Blocks' | 'Examples';
/** Short keys keep the file small. more holds extra words people may type. */
export type SearchEntry = { title: string; note: string; href: string; group: SearchGroup; more?: string };

function docEntries(): SearchEntry[] {
  return docs.flatMap(({ href, label }) => {
    const source = fs.readFileSync(path.join(process.cwd(), 'app/(site)', href, 'page.tsx'), 'utf8');
    const note = source.match(/description: '([^']+)'/)?.[1] ?? '';
    const sections = [...source.matchAll(/<Section title="([^"]+)"/g)].map(([, title]) => ({ title, note: `In ${label}`, href: `${href}#${slugOf(title)}`, group: 'Docs' as const }));
    return [{ title: label, note, href, group: 'Docs' as const }, ...sections];
  });
}

/** Everything the search box can find. Read from the same files as the pages. */
export function searchIndex(): SearchEntry[] {
  return [
    ...docEntries(),
    ...getItems().map((item) => ({ title: item.title, note: item.description, href: `/components/${item.name}/`, group: 'Components' as const, more: `${item.category} ${alsoCalled[item.name] ?? ''}` })),
    ...getBlocks().map((item) => ({ title: item.title, note: item.description, href: `/blocks/${item.name}/`, group: 'Blocks' as const, more: `${item.category} ${alsoCalled[item.name] ?? ''}` })),
    ...getItems().flatMap((item) => getExamples(item.name).map(({ title }) => ({ title, note: `${item.title} example`, href: `/components/${item.name}/#${slugOf(title)}`, group: 'Examples' as const }))),
  ];
}
