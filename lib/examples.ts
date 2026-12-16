import fs from 'node:fs';
import path from 'node:path';

export type Example = { name: string; title: string; note: string; code: string };

/**
 * Reads components/examples/<slug>.tsx. The code on the page is cut from the file that runs, so the two can't differ.
 * Each example is written as:
 *
 *   /** Title: one sentence about it. *\/
 *   export function ButtonSizes() { ... }
 *
 * Keep data inside the function: code outside it is not shown.
 */
export function getExamples(slug: string): Example[] {
  const file = path.join(process.cwd(), 'components/examples', `${slug}.tsx`);
  if (!fs.existsSync(file)) return [];
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const imports = [...text.matchAll(/^import ([^;]+) from '([^']+)';/gm)].map(([, names, from]) => ({
    all: names.startsWith('*') || !names.startsWith('{') ? names : null,
    names: names.replace(/[{}]/g, '').split(',').map((name) => name.trim()).filter(Boolean),
    from: from.replace('@/registry/dropx/ui/', '@/components/ui/').replace('@/registry/dropx/lib/', '@/lib/'),
  }));

  return [...text.matchAll(/^\/\*\* ([^:\n]+): (.+) \*\/\n(export function (\w+)\([\s\S]*?\n\})$/gm)].map(([, title, note, body, name]) => {
    // As a tag, a call or a value. A plain word in the text does not count.
    const uses = (word: string) => new RegExp(`<${word}\\b|\\b${word}[.(]|[{(=:] ?${word}\\b`).test(body);
    const head = imports.flatMap(({ all, names, from }) => {
      if (all) return uses(all.replace('* as ', '')) ? [`import ${all} from "${from}"`] : [];
      const used = names.filter((name) => uses(name.split(' as ').pop()!));
      if (!used.length) return [];
      const line = `import { ${used.join(', ')} } from "${from}"`;
      return [line.length > 90 ? `import {\n${used.map((n) => `  ${n},`).join('\n')}\n} from "${from}"` : line];
    });
    const client = /\bReact\.use[A-Z]|\son[A-Z]\w+=\{|format=\{|onClick: |onClick=/.test(body) ? '"use client"\n\n' : '';
    return { name, title, note, code: `${client}${head.join('\n')}\n\n${body}` };
  });
}
