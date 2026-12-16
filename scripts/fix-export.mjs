// On Windows, Next writes the prefetch files of a static export into folders (__next.a/b/c.txt),
// while the site asks for __next.a.b.c.txt. This gives them the right names. Other systems have nothing to fix.
import fs from 'node:fs';
import path from 'node:path';

const out = path.join(import.meta.dirname, '../out');
let moved = 0;
for (const entry of fs.readdirSync(out, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = path.join(entry.parentPath, entry.name);
  const parts = path.relative(out, file).split(path.sep);
  const at = parts.findIndex((part) => part.startsWith('__next.'));
  if (at < 0 || at === parts.length - 1) continue;
  fs.renameSync(file, path.join(out, ...parts.slice(0, at), parts.slice(at).join('.')));
  moved++;
}
if (moved) {
  for (const entry of fs.readdirSync(out, { recursive: true, withFileTypes: true }).reverse()) {
    const dir = path.join(entry.parentPath, entry.name);
    if (entry.isDirectory() && entry.name.startsWith('__next.') && fs.existsSync(dir)) fs.rmSync(dir, { recursive: true });
  }
  console.log(`Renamed ${moved} prefetch files`);
}
