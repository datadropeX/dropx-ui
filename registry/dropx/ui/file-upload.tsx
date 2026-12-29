'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Close, CloudUpload, File as FileIcon, FileAudio, FileCsv, FileDoc, FileImage, FilePdf, FileSheet, FileSlide, FileText, FileVideo, FileZip, Refresh, type DropXIcon } from 'dropx-icons/react';
import { cn } from '@/registry/dropx/lib/utils';

type UploadState = 'waiting' | 'sending' | 'done' | 'failed';
type UploadItem = { id: string; file: File; state: UploadState; /** 0 to 1. */ progress: number };

type FileUploadProps = Omit<React.ComponentProps<'div'>, 'onDrop' | 'title'> & {
  /** Sends one file. Call onProgress with 0 to 1. Throw to show the error state. Without it, files wait in the list. */
  upload?: (file: File, tools: { onProgress: (part: number) => void; signal: AbortSignal }) => unknown;
  /** Runs when the list changes. */
  onItemsChange?: (items: UploadItem[]) => void;
  /** Same as on an input: "image/*,.pdf". */
  accept?: string;
  /** The most files in the list. Default 5. */
  maxFiles?: number;
  /** The biggest file, in megabytes. Default 10. */
  maxSize?: number;
  /** box is a drop area, row is one line for forms, tiles shows pictures in a grid. Default "box". */
  variant?: 'box' | 'row' | 'tiles';
  title?: React.ReactNode;
  /** The line under the title. By default it says what is allowed. */
  hint?: React.ReactNode;
  /** Adds a hidden input with this name to a form. */
  name?: string;
  disabled?: boolean;
};

const kinds: [RegExp, DropXIcon][] = [
  [/\.(png|jpe?g|gif|webp|avif|svg|heic)$/i, FileImage],
  [/\.pdf$/i, FilePdf],
  [/\.csv$/i, FileCsv],
  [/\.(xlsx?|ods|numbers)$/i, FileSheet],
  [/\.(docx?|odt|pages)$/i, FileDoc],
  [/\.(pptx?|key)$/i, FileSlide],
  [/\.(zip|rar|7z|gz)$/i, FileZip],
  [/\.(mp4|mov|webm|mkv)$/i, FileVideo],
  [/\.(mp3|wav|m4a|ogg)$/i, FileAudio],
  [/\.(txt|md|json)$/i, FileText],
];
const iconOf = (name: string) => kinds.find(([test]) => test.test(name))?.[1] ?? FileIcon;
const sizeOf = (bytes: number) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${(bytes / 1e6).toFixed(1)} MB`);

function allowed(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(',').map((rule) => rule.trim().toLowerCase()).some((rule) =>
    rule.startsWith('.') ? file.name.toLowerCase().endsWith(rule) : rule.endsWith('/*') ? file.type.startsWith(rule.slice(0, -1)) : file.type === rule);
}

/** A small picture of an image file. The address is given back when it leaves the page. */
function Preview({ file, className }: { file: File; className?: string }) {
  const [src, setSrc] = React.useState<string>();
  React.useEffect(() => {
    const url = URL.createObjectURL(file);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return src ? <img src={src} alt="" className={cn('size-full object-cover', className)} /> : null;
}

/** A place to drop files, with a list that shows each one on its way. */
function FileUpload({ upload, onItemsChange, accept, maxFiles = 5, maxSize = 10, variant = 'box', title, hint, name, disabled, className, ...props }: FileUploadProps) {
  const reduce = useReducedMotion();
  const id = React.useId();
  const input = React.useRef<HTMLInputElement>(null);
  const field = React.useRef<HTMLInputElement>(null);
  const stops = React.useRef(new Map<string, AbortController>());
  const next = React.useRef(0);
  const depth = React.useRef(0);
  const [items, setItems] = React.useState<UploadItem[]>([]);
  const [over, setOver] = React.useState(false);
  const [problem, setProblem] = React.useState('');
  const full = items.length >= maxFiles;
  const report = React.useRef(onItemsChange);

  React.useEffect(() => { report.current = onItemsChange; });
  React.useEffect(() => {
    report.current?.(items);
    if (!field.current) return;
    const data = new DataTransfer();
    items.forEach((item) => data.items.add(item.file));
    field.current.files = data.files;
  }, [items]);
  React.useEffect(() => {
    const running = stops.current;
    return () => running.forEach((stop) => stop.abort());
  }, []);

  const change = (key: string, part: Partial<UploadItem>) => setItems((list) => list.map((item) => (item.id === key ? { ...item, ...part } : item)));

  async function send(item: UploadItem) {
    if (!upload) return;
    const stop = new AbortController();
    stops.current.set(item.id, stop);
    change(item.id, { state: 'sending', progress: 0 });
    try {
      await upload(item.file, { signal: stop.signal, onProgress: (part) => change(item.id, { progress: Math.min(1, Math.max(0, part)) }) });
      if (!stop.signal.aborted) change(item.id, { state: 'done', progress: 1 });
    } catch {
      if (!stop.signal.aborted) change(item.id, { state: 'failed' });
    }
  }

  function add(list: Iterable<File>) {
    const files = [...list];
    if (disabled || !files.length) return;
    const wrong = files.find((file) => !allowed(file, accept));
    const big = files.find((file) => file.size > maxSize * 1e6);
    const good = files.filter((file) => allowed(file, accept) && file.size <= maxSize * 1e6);
    const room = good.slice(0, maxFiles - items.length);
    setProblem(wrong ? `${wrong.name} is not a type we take.` : big ? `${big.name} is over ${maxSize} MB.` : room.length < good.length ? `Only ${maxFiles} ${maxFiles === 1 ? 'file fits' : 'files fit'} here.` : '');
    const added = room.map((file): UploadItem => ({ id: `${id}${next.current++}`, file, state: 'waiting', progress: 0 }));
    setItems([...items, ...added]);
    added.forEach(send);
  }

  function remove(item: UploadItem) {
    stops.current.get(item.id)?.abort();
    stops.current.delete(item.id);
    setItems((list) => list.filter(({ id: key }) => key !== item.id));
    setProblem('');
    input.current?.focus();
  }

  const drop = {
    onDragEnter: (event: React.DragEvent) => { event.preventDefault(); depth.current++; setOver(true); },
    onDragLeave: () => { if (--depth.current <= 0) { depth.current = 0; setOver(false); } },
    onDragOver: (event: React.DragEvent) => event.preventDefault(),
    onDrop: (event: React.DragEvent) => { event.preventDefault(); depth.current = 0; setOver(false); add(event.dataTransfer.files); },
  };
  const rules = hint ?? `${accept ? accept.split(',').map((rule) => rule.trim().replace('/*', 's').replace(/^\./, '').replace(/^(.{2,4})$/, (short) => short.toUpperCase())).join(', ') : 'Any file'}, up to ${maxSize} MB each`;
  const picker = (
    <input ref={input} id={id} type="file" className="peer sr-only" accept={accept} multiple={maxFiles > 1} disabled={disabled || full} aria-describedby={`${id}-hint`} onChange={(event) => { add(event.target.files ?? []); event.target.value = ''; }} />
  );
  const area = 'cursor-pointer outline-none transition-[background-color,border-color] duration-200 peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/40 peer-disabled:cursor-not-allowed peer-disabled:opacity-55';
  const buttons = (item: UploadItem) => (
    <>
      {item.state === 'failed' && <button type="button" aria-label={`Send ${item.file.name} again`} onClick={() => send(item)} className="grid size-8 place-items-center rounded-md outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"><Refresh size={16} /></button>}
      <button type="button" aria-label={`Remove ${item.file.name}`} onClick={() => remove(item)} className="grid size-8 place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><Close size={16} /></button>
    </>
  );
  const move = { initial: reduce ? { opacity: 0 } : { opacity: 0, height: 0 }, animate: reduce ? { opacity: 1 } : { opacity: 1, height: 'auto' }, exit: reduce ? { opacity: 0 } : { opacity: 0, height: 0 }, transition: { duration: 0.28, ease: [0.2, 0.8, 0.2, 1] as const } };

  return (
    <div data-slot="file-upload" className={cn('w-full', className)} onPaste={(event) => { if (event.clipboardData.files.length) { event.preventDefault(); add(event.clipboardData.files); } }} {...drop} {...props}>
      {name && <input ref={field} type="file" name={name} multiple={maxFiles > 1} hidden tabIndex={-1} />}
      {variant === 'tiles' ? (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-3">
          <AnimatePresence initial={false}>
            {items.map((item) => {
              const Icon = iconOf(item.file.name);
              return (
                <motion.li key={item.id} layout={!reduce} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} className={cn('relative grid aspect-square place-items-center overflow-hidden rounded-xl bg-muted shadow-dx-1', item.state === 'failed' && 'ring-2 ring-destructive')}>
                  {item.file.type.startsWith('image/') ? <Preview file={item.file} /> : <span className="grid justify-items-center gap-1 px-2 text-xs"><Icon size={26} strokeWidth={1.4} /><span className="w-20 truncate text-center">{item.file.name}</span></span>}
                  {item.state === 'sending' && <span role="progressbar" aria-label={item.file.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(item.progress * 100)} className="absolute inset-0 origin-top bg-card/75" style={{ transform: `scaleY(${1 - item.progress})` }} />}
                  <span className="absolute top-1 right-1 flex rounded-lg bg-card/90 shadow-dx-1">{buttons(item)}</span>
                </motion.li>
              );
            })}
          </AnimatePresence>
          {!full && (
            <li className="aspect-square">
              {picker}
              <label htmlFor={id} className={cn('grid size-full place-content-center justify-items-center gap-1.5 rounded-xl border-[1.5px] border-dashed text-center text-sm font-medium', over ? 'border-brand bg-accent' : 'border-input bg-muted/50 hover:bg-muted', area)}><CloudUpload size={22} /> {title ?? 'Add'}</label>
            </li>
          )}
        </ul>
      ) : variant === 'row' ? (
        <div>
          {picker}
          <label htmlFor={id} className={cn('flex min-h-10 items-center gap-2.5 rounded-lg bg-card px-3 text-sm shadow-dx-inset', over ? 'bg-accent' : 'hover:bg-muted/60', area)}>
            <CloudUpload size={18} className="shrink-0" /> <span className="font-medium">{title ?? 'Attach a file'}</span> <span id={`${id}-hint`} className="ml-auto truncate text-muted-foreground max-sm:hidden">{rules}</span>
          </label>
        </div>
      ) : (
        <div>
          {picker}
          <label htmlFor={id} className={cn('grid min-h-44 place-content-center justify-items-center gap-1 rounded-xl border-[1.5px] border-dashed px-6 py-8 text-center', over ? 'border-brand bg-accent' : 'border-input bg-muted/40 hover:bg-muted', area)}>
            <motion.span aria-hidden className="mb-2 grid size-12 place-items-center rounded-xl bg-card shadow-dx-2" animate={over && !reduce ? { y: -8, rotate: -4 } : { y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 18 }}><CloudUpload size={24} /></motion.span>
            <span className="font-medium">{over ? 'Let go to add it' : full ? 'That is all we can take' : (title ?? <>Drop files here, or <span className="underline underline-offset-4">browse</span></>)}</span>
            <span id={`${id}-hint`} className="text-sm text-muted-foreground">{rules}</span>
          </label>
        </div>
      )}
      {variant === 'tiles' && <p id={`${id}-hint`} className="mt-2.5 text-sm text-muted-foreground">{rules}</p>}
      <p role="alert" className="text-sm text-destructive">{problem && <span className="mt-2 block">{problem}</span>}</p>
      {variant !== 'tiles' && (
        <ul>
          <AnimatePresence initial={false}>
            {items.map((item) => {
              const Icon = iconOf(item.file.name);
              const note = { waiting: '', sending: `, ${Math.round(item.progress * 100)}%`, done: ', sent', failed: ', did not arrive' }[item.state];
              return (
                <motion.li key={item.id} {...move} className="overflow-hidden">
                  <div className="mt-2 flex items-center gap-3 rounded-lg border bg-card p-2">
                    <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-md bg-muted">{item.file.type.startsWith('image/') ? <Preview file={item.file} /> : <Icon size={20} strokeWidth={1.6} />}</span>
                    <div className="min-w-0 flex-1 text-sm">
                      <p className="flex items-center gap-1.5 font-medium"><span className="truncate">{item.file.name}</span>{item.state === 'done' && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }} className="text-success"><Check size={16} strokeWidth={2.4} /></motion.span>}</p>
                      <p className={cn('tabular-nums', item.state === 'failed' ? 'text-destructive' : 'text-muted-foreground')}>{sizeOf(item.file.size)}{note}</p>
                      {item.state === 'sending' && <div role="progressbar" aria-label={item.file.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(item.progress * 100)} className="mt-1 h-1 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-[width] duration-200" style={{ width: `${item.progress * 100}%` }} /></div>}
                    </div>
                    {buttons(item)}
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

export { FileUpload };
export type { FileUploadProps, UploadItem };
