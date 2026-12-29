// Builds public/r/*.json (shadcn registry items) and registry/dropx/theme.css.
// Install a component with: npx shadcn@latest add https://ui.datadropx.net/r/button.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { light, dark, theme, css, themeCss } from './theme.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.DROPX_UI_URL || 'https://ui.datadropx.net';
const out = path.join(root, 'public/r');
fs.mkdirSync(out, { recursive: true });

const reg = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8'));
const schema = 'https://ui.shadcn.com/schema/registry-item.json';
const write = (name, obj) => fs.writeFileSync(path.join(out, `${name}.json`), JSON.stringify(obj, null, 2) + '\n');

fs.writeFileSync(path.join(root, 'registry/dropx/theme.css'), themeCss());

const strip = (o) => Object.fromEntries(Object.entries(o));
write('theme', {
  $schema: schema,
  name: 'theme',
  type: 'registry:theme',
  title: 'DropX theme',
  description: 'Colours, radius, the depth system (layered shadows, glass, motion curves) and the DropX Icons package.',
  dependencies: ['dropx-icons'],
  cssVars: { theme: strip(theme), light: strip(light), dark: strip(dark) },
  css,
});

const utilsSrc = fs.readFileSync(path.join(root, 'registry/dropx/lib/utils.ts'), 'utf8');
write('utils', {
  $schema: schema,
  name: 'utils',
  type: 'registry:lib',
  title: 'cn helper',
  dependencies: ['clsx', 'tailwind-merge'],
  files: [{ path: 'registry/dropx/lib/utils.ts', type: 'registry:lib', content: utilsSrc }],
});

const rewrite = (src) =>
  src
    .replaceAll('@/registry/dropx/lib/utils', '@/lib/utils')
    // The sample photos and fonts live on this site, so an installed block works at once.
    .replace(/(?<=['("])\/media\//g, `${BASE}/media/`)
    .replace(/@\/registry\/dropx\/ui\//g, '@/components/ui/')
    .replace(/@\/registry\/dropx\/blocks\//g, '@/components/blocks/');

// npm packages come from the imports, so anything that uses an icon installs dropx-icons by itself.
const packageOf = (spec) => spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/');
const packages = (files) =>
  files.flatMap((f) => [...f.content.matchAll(/from '([^'.][^']*)'/g)].map((m) => m[1]).filter((s) => !s.startsWith('@/')).map(packageOf)).filter((p) => p !== 'react');

// Every block wears DropX Icons. Stops the build when one does not.
const otherIcons = /from '(lucide-react|react-icons|@heroicons|@tabler\/icons|@phosphor-icons|phosphor-react|@radix-ui\/react-icons|@hugeicons|@iconify|@fortawesome|feather-icons|react-feather)[^']*'/;
function checkIcons(name, source) {
  const problems = [];
  if (!source.includes("from 'dropx-icons/react'")) problems.push('takes no icon from dropx-icons/react');
  if (otherIcons.test(source)) problems.push(`imports ${source.match(otherIcons)[1]}`);
  if (/<svg(?![^>]*\bdata-chart\b)/.test(source)) problems.push('draws its own <svg>. Use a DropX icon, or add data-chart to a chart');
  if (/\p{Extended_Pictographic}/u.test(source.replace(/[©®™]/g, ''))) problems.push('uses an emoji as an icon');
  if (problems.length) throw new Error(`Block ${name}: ${problems.join('; ')}`);
}

const index = [];
for (const item of reg.items) {
  const files = item.files.map((f) => ({ ...f, content: rewrite(fs.readFileSync(path.join(root, f.path), 'utf8')) }));
  if (item.type === 'registry:block') files.forEach((f) => checkIcons(item.name, f.content));
  const local = new Set(
    files.flatMap((f) => [...f.content.matchAll(/@\/components\/ui\/([a-z-]+)/g)].map((m) => m[1])).filter((n) => n !== item.name),
  );
  write(item.name, {
    $schema: schema,
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: [...new Set([...item.dependencies, ...packages(files)])],
    registryDependencies: [`${BASE}/r/utils.json`, `${BASE}/r/theme.json`, ...[...local].map((n) => `${BASE}/r/${n}.json`)],
    files,
    meta: { category: item.category },
  });
  index.push({ name: item.name, type: item.type, title: item.title, description: item.description, category: item.category });
}
write('registry', { $schema: 'https://ui.shadcn.com/schema/registry.json', name: reg.name, homepage: reg.homepage, items: index });
console.log(`Built ${reg.items.length} items + theme + utils into public/r (base ${BASE})`);
