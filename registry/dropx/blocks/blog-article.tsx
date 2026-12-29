'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Check, Font, Link as LinkIcon } from 'dropx-icons/react';
import { Avatar, AvatarFallback } from '@/registry/dropx/ui/avatar';
import { Enter } from '@/registry/dropx/ui/enter';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type ArticlePart = { id: string; title: string; body: React.ReactNode };

type BlogArticleProps = {
  className?: string;
  title?: string;
  lead?: string;
  author?: { name: string; role: string };
  date?: string;
  minutes?: number;
  /** A calm, wide picture. On this one the sky takes the title. */
  photo?: { src: string; alt: string };
  intro?: React.ReactNode;
  parts?: ArticlePart[];
  more?: { title: string; minutes: number; href: string }[];
};

const defaultParts: ArticlePart[] = [
  { id: 'wait', title: 'First, you wait', body: <><p>Nobody tells you how much of sailing is standing still. You check the sheet, you check it again, and then you look at the water for a dark patch that means the wind has changed its mind.</p><p>On the third morning I stopped looking at my phone. There was nothing to refresh. The boat moved when it moved.</p></> },
  { id: 'repair', title: 'Everything is a repair', body: <><p>A wooden boat is never finished, only between jobs. In four days we sewed a seam, swapped a block, and glued a cup.</p><blockquote>You do not own a boat like this. You take your turn at looking after it.</blockquote><p>The skipper said that while holding a needle in his teeth, so I may have it slightly wrong.</p></> },
  { id: 'home', title: 'What came home with me', body: <><p>I still write the weather down before I open my laptop. One line: wind, sky, how the day feels. It takes a minute, and it is the only minute that nobody has asked me for.</p><p>The red sail is folded away until spring. I have offered to help with the seams.</p></> },
];
const defaultPhoto = { src: '/media/sailboat.webp', alt: 'A wooden boat with a red sail on still water at dawn' };
const defaultMore = [{ title: 'A small kitchen that works', minutes: 6, href: '#kitchen' }, { title: 'How to fold a map again', minutes: 3, href: '#map' }, { title: 'Letters to the night train', minutes: 9, href: '#train' }];

// Newsreader, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Newsreader';font-display:swap;font-weight:200 800;src:url('/media/fonts/newsreader.woff2') format('woff2')}";
const display = 'font-[family-name:Newsreader,serif]';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-ring';
const sizes = ['text-[18px]', 'text-[21px]', 'text-[24px]'];

/** An article people finish: a wide photo, a contents list that follows the reading, and text that can grow. */
export function BlogArticle({
  className,
  title = 'Four days with a red sail',
  lead = 'I went to write about a boat. I came back with a better way to start the day.',
  author = { name: 'Elin Sandberg', role: 'Writes about slow things' },
  date = '12 May',
  minutes = 5,
  photo = defaultPhoto,
  intro = <p>The boat was built in 1931 to carry salt. These days it carries six people, one stove, and a skipper who answers most questions with the weather. I had packed three chargers. I needed none of them.</p>,
  parts = defaultParts,
  more = defaultMore,
}: BlogArticleProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const article = React.useRef<HTMLDivElement>(null);
  const cover = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState(1);
  const [now, setNow] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const { scrollYProgress: read } = useScroll({ target: article, offset: ['start 0.6', 'end end'] });
  const bar = useSpring(read, { stiffness: 200, damping: 40 });
  const { scrollYProgress: pass } = useScroll({ target: cover, offset: ['start start', 'end start'] });
  const y = useTransform(pass, [0, 1], ['0%', reduce ? '0%' : '16%']);

  React.useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setNow(entry.target.id)), { rootMargin: '-25% 0px -65%' });
    article.current?.querySelectorAll('section[id]').forEach((part) => seen.observe(part));
    return () => seen.disconnect();
  }, []);

  async function copy() {
    await navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <article className={cn('relative bg-background', className)}>
      <style href="dropx-newsreader" precedence="default">{font}</style>
      <motion.div aria-hidden style={{ scaleX: bar }} className="sticky top-0 z-20 h-[3px] origin-left bg-[#d2542a]" />
      <header ref={cover} className="relative -mt-[3px] flex min-h-[560px] flex-col overflow-hidden bg-[#a9c3dc] text-[#14283a] lg:min-h-[max(720px,58vw)]">
        <motion.img src={photo.src} alt={photo.alt} style={{ y }} className="absolute inset-0 size-full object-cover object-[78%_100%]" />
        <div className="relative mx-auto w-[min(1240px,100%-40px)] pt-12 lg:pt-20">
          <TextReveal as="h1" variant="mask" trigger="load" className={cn('max-w-[9em] text-[46px] leading-[0.98] font-medium tracking-[-0.035em] text-balance lg:text-[min(7.4vw,112px)]', display)}>{title}</TextReveal>
          <Enter delay={0.35}><p className="mt-5 max-w-[34ch] text-lg leading-snug lg:text-[22px]">{lead}</p></Enter>
        </div>
      </header>

      <div className="mx-auto grid w-[min(1240px,100%-40px)] gap-x-16 pt-10 pb-16 lg:grid-cols-[250px_minmax(0,660px)] lg:pt-16 lg:pb-24">
        <aside className="lg:sticky lg:top-10 lg:h-fit">
          <div className="flex items-center gap-3"><Avatar size="lg" ring="none"><AvatarFallback name={author.name} /></Avatar><div className="text-sm"><p className="font-medium">{author.name}</p><p className="text-muted-foreground">{author.role}</p></div></div>
          <p className="mt-4 text-sm text-muted-foreground">{date}, {minutes} minutes to read</p>
          <nav aria-label="In this article" className="mt-7 max-lg:hidden">
            <ul className="grid gap-0.5">
              {parts.map((part) => {
                const on = now === `${uid}${part.id}`;
                return <li key={part.id}><a href={`#${uid}${part.id}`} aria-current={on ? 'true' : undefined} className={cn('relative block rounded-md py-2 pl-4 transition-colors', on ? 'font-medium' : 'text-muted-foreground hover:text-foreground', ring)}>{on && <motion.span layoutId={`${uid}-now`} className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[#d2542a]" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}{part.title}</a></li>;
              })}
            </ul>
          </nav>
          <div className="mt-6 flex gap-1.5">
            <button type="button" aria-label={`Text size ${size + 1} of ${sizes.length}. Press to change`} onClick={() => setSize((size + 1) % sizes.length)} className={cn('flex h-11 items-center gap-2 rounded-lg bg-secondary px-3.5 text-sm font-medium transition-colors hover:bg-muted', ring)}><Font size={17} /> <span aria-hidden className="flex items-end gap-1">{sizes.map((_, i) => <span key={i} style={{ height: 6 + i * 3 }} className={cn('w-1 rounded-full transition-colors', i <= size ? 'bg-foreground' : 'bg-foreground/20')} />)}</span></button>
            <button type="button" onClick={copy} className={cn('flex h-11 items-center gap-2 rounded-lg bg-secondary px-3.5 text-sm font-medium transition-colors hover:bg-muted', ring)}>{copied ? <><Check size={17} /> Copied</> : <><LinkIcon size={17} /> Copy link</>}</button>
          </div>
        </aside>

        <div>
          <div ref={article} className={cn('leading-[1.62] transition-[font-size] duration-300 max-lg:mt-10', display, sizes[size], '[&_blockquote]:my-[1.5em] [&_blockquote]:border-l-[3px] [&_blockquote]:border-[#d2542a] [&_blockquote]:pl-[1em] [&_blockquote]:text-[1.45em] [&_blockquote]:leading-[1.25] [&_blockquote]:tracking-[-0.015em] [&_h2+p]:mt-[0.5em] [&_p+p]:mt-[1.05em]')}>
            <div className="text-[1.22em] leading-[1.48]">{intro}</div>
            {parts.map((part) => (
              <section key={part.id} id={`${uid}${part.id}`} className="scroll-mt-12 pt-[2.1em]">
                <h2 className="text-[1.75em] leading-tight font-medium tracking-[-0.025em]">{part.title}</h2>
                {part.body}
              </section>
            ))}
          </div>
          {more.length > 0 && (
            <nav aria-label="More to read" className="mt-14 border-t pt-7">
              <h2 className="font-semibold">Read next</h2>
              <ul className="mt-2">
                {more.map((item) => <li key={item.title} className="border-b last:border-0"><a href={item.href} className={cn('group flex items-baseline gap-4 rounded-md py-4', ring)}><span className={cn('flex-1 text-[23px] leading-tight tracking-[-0.015em] transition-transform duration-300 group-hover:translate-x-2', display)}>{item.title}</span><span className="text-sm text-muted-foreground">{item.minutes} min</span></a></li>)}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
