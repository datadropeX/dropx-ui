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
    <div className={`code-block group relative overflow-hidden rounded-xl bg-muted ${className}`}>
      {title && <p className="px-4.5 pt-3.5 font-mono text-[13px] text-muted-foreground">{title}</p>}
      {copy && <CopyButton value={code.trim()} className="absolute top-1.5 right-1.5 z-10" />}
      <div className={`px-4.5 py-4 text-[13.5px] leading-[1.7] ${full ? 'overflow-x-auto' : 'max-h-[480px] overflow-auto'}`} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
