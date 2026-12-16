import { codeToHtml } from 'shiki';
import { CopyButton } from './CopyButton';

/** Highlighted code. full shows every line instead of scrolling. copy={false} leaves the copy button out. */
export async function CodeBlock({ code, lang = 'tsx', className = '', title, full = false, copy = true }: { code: string; lang?: string; className?: string; title?: string; full?: boolean; copy?: boolean }) {
  const html = await codeToHtml(code.trim(), {
    lang,
    themes: { light: 'github-light', dark: 'github-dark-default' },
    defaultColor: false,
  });
  return (
    <div className={`code-block group relative overflow-hidden rounded-xl bg-muted shadow-dx-inset ${className}`}>
      {title && <p className="border-b px-4 py-3 font-mono text-[13px] text-muted-foreground">{title}</p>}
      {copy && <CopyButton value={code.trim()} className="absolute top-1.5 right-1.5 z-10" />}
      <div className={`p-4 text-[13px] leading-relaxed ${full ? 'overflow-x-auto' : 'max-h-[480px] overflow-auto'}`} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
