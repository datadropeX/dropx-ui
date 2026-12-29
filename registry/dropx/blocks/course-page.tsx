'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Lock, Pause, Play } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { ShaderCanvas } from '@/registry/dropx/ui/shader-canvas';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Lesson = { title: string; minutes: number; /** Can be watched before paying. */ free?: boolean; /** How fast the wheel turns, 0 to 1. */ speed?: number };
type CoursePart = { title: string; text: string; lessons: Lesson[] };

type CoursePageProps = {
  className?: string;
  brand?: string;
  title?: string;
  text?: string;
  price?: number;
  /** A potter's wheel. The shader expects its centre at 63% from the left and 82% from the top. */
  photo?: { src: string; alt: string };
  parts?: CoursePart[];
  links?: { label: string; href: string }[];
  onPlay?: (lesson: Lesson) => void;
  onJoin?: () => void;
};

const defaultParts: CoursePart[] = [
  { title: 'Meet the clay', text: 'Wedging, centring, and why your first ten will fall over.', lessons: [{ title: 'What to buy, and what to skip', minutes: 8, free: true, speed: 0.1 }, { title: 'Wedging without air', minutes: 14, speed: 0.15 }, { title: 'Finding the centre', minutes: 22, free: true, speed: 1 }] },
  { title: 'Your first bowl', text: 'One shape, made again and again until your hands know it.', lessons: [{ title: 'Opening the clay', minutes: 18, speed: 0.75 }, { title: 'Pulling the walls', minutes: 26, speed: 0.5 }, { title: 'A rim you want to drink from', minutes: 15, speed: 0.35 }] },
  { title: 'Trim, glaze, fire', text: 'From a wet pot to something you can put in the dishwasher.', lessons: [{ title: 'Turning a foot', minutes: 20, speed: 0.6 }, { title: 'Three glazes that forgive', minutes: 24, speed: 0.12 }, { title: 'Firing in a shared kiln', minutes: 12, speed: 0.05 }] },
];
const defaultPhoto = { src: '/media/course-pottery.webp', alt: 'Two hands shaping a clay bowl on a turning wheel' };
const defaultLinks = [{ label: 'Lessons', href: '#lessons' }, { label: 'Teacher', href: '#teacher' }, { label: 'Questions', href: '#questions' }];

// Caprasimo, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Caprasimo';font-display:swap;src:url('/media/fonts/caprasimo.woff2') format('woff2')}";
const display = 'font-[family-name:Caprasimo,serif] font-normal';
const colors = '[--ink:#f6e6d3] [--nav-button:var(--ink)] [--nav-hover:#f6e6d31f] [--nav-ink:#21150e] [--nav-line:#f6e6d330] [--nav-open:#2b1c13] [--nav:#2b1c1380]';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-(--ink)';

/** Turns the wheel and the bowl in the photo. a is how far they have turned. */
const wheel = `uniform float a;
void main(){
  vec3 c=texture2D(s,v).rgb;
  vec2 d=(v-vec2(.634,.822))/vec2(.306,.098);float q=length(d),k=atan(d.y,d.x);
  float disc=(1.-smoothstep(.93,1.,q))*smoothstep(.34,.5,q)*step(.715,v.y);
  vec2 b=(v-vec2(.617,.62))/vec2(.158,.17);
  float bowl=(1.-smoothstep(.8,1.,length(b)))*step(.56,v.y)*(1.-smoothstep(.79,.81,v.y))*(1.-smoothstep(.66,.70,v.x+(v.y-.62)*.35));
  float ring=noise(vec2(q*46.,cos(k-a)*1.6+4.))*.6+noise(vec2(cos(k-a)*3.2,sin(k-a)*3.2)+7.)-.8;
  float turn=asin(clamp(b.x,-.99,.99))-a;
  float clay=noise(vec2(cos(turn)*2.4+9.,v.y*150.+sin(turn)*2.))-.5;
  c*=1.+ring*.34*disc+clay*.26*bowl;
  gl_FragColor=vec4(c,1.);
}`;

/** A course page with a potter's wheel that really turns. Pick a lesson and the wheel runs at its speed. */
export function CoursePage({
  className,
  brand = 'Mudroom',
  title = 'Make a bowl you will actually use',
  text = 'Nine short lessons from a working potter. No talent needed, only a towel.',
  price = 48,
  photo = defaultPhoto,
  parts = defaultParts,
  links = defaultLinks,
  onPlay,
  onJoin,
}: CoursePageProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const lessons = parts.flatMap((part) => part.lessons);
  const [open, setOpen] = React.useState(0);
  const [lesson, setLesson] = React.useState(lessons.find((item) => item.free && (item.speed ?? 0) > 0.5) ?? lessons[0]);
  const [playing, setPlaying] = React.useState(true);
  const turned = React.useRef({ at: 0, speed: 0.4, last: 0 });
  const goal = playing ? 0.6 + (lesson.speed ?? 0.5) * 9 : 0;
  const minutes = lessons.reduce((sum, item) => sum + item.minutes, 0);

  function spin() {
    const state = turned.current;
    const now = performance.now();
    const passed = Math.min(0.1, (now - (state.last || now)) / 1000);
    state.last = now;
    state.speed += (goal - state.speed) * Math.min(1, passed * 1.6);
    state.at += state.speed * passed;
    return { a: state.at };
  }
  function pick(item: Lesson) {
    if (!item.free) return;
    const same = item === lesson;
    setLesson(item);
    setPlaying(same ? !playing : true);
    if (!same || !playing) onPlay?.(item);
  }

  return (
    <section className={cn('bg-[#17100b] text-(--ink)', colors, className)}>
      <style href="dropx-caprasimo" precedence="default">{font}</style>
      <div className="relative isolate flex min-h-[860px] flex-col overflow-clip lg:h-[max(780px,56vw)]">
        <div className="absolute inset-0 top-[290px] -z-10 overflow-hidden [container-type:size] lg:top-0">
          <div className="absolute bottom-0 left-[38%] aspect-[3/2] w-[max(100cqw,150cqh)] -translate-x-[60%] lg:left-1/2 lg:-translate-x-1/2">
            <img src={photo.src} alt={photo.alt} className="absolute inset-0 size-full max-w-none" />
            <ShaderCanvas image={photo.src} fragment={wheel} uniforms={spin} />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(#17100b,transparent_26%,transparent_60%,#17100b)] lg:bg-[linear-gradient(90deg,#17100bb8,transparent_52%),linear-gradient(transparent_74%,#17100b)]" />
        </div>
        <GlassNav className="mt-3.5" brand={brand} brandClassName={cn(display, 'text-2xl tracking-normal')} links={links} action={{ label: 'Sign in', href: '#sign-in' }} />
        <div className="mx-auto flex w-[min(1240px,100%-40px)] flex-1 flex-col pt-9 pb-8 lg:pt-14 lg:pb-12">
          <TextReveal as="h1" variant="mask" trigger="load" className={cn('max-w-[8.6em] text-[44px] leading-[1] tracking-[-0.015em] text-balance lg:text-[min(6vw,88px)]', display)}>{title}</TextReveal>
          <Enter delay={0.35}><p className="mt-5 max-w-[34ch] text-lg leading-normal lg:text-xl">{text}</p></Enter>
          <Enter delay={0.5} className="mt-auto flex flex-wrap items-center gap-3 pt-8">
            <button type="button" onClick={onJoin} className={cn('h-14 rounded-xl bg-[#e58a4e] px-7 text-lg font-semibold text-[#24120a] transition-transform focus-visible:ring-offset-2 active:scale-[0.98]', ring)}>Join for ${price}</button>
            <button type="button" onClick={() => setPlaying(!playing)} className={cn('flex h-14 items-center gap-3 rounded-xl border border-[#f6e6d338] bg-[#21150ea6] pr-6 pl-5 text-left backdrop-blur-lg transition-colors hover:bg-[#21150ee0]', ring)}>
              {playing ? <Pause size={20} /> : <Play size={20} />}
              <span aria-live="polite" className="overflow-hidden"><AnimatePresence mode="wait" initial={false}><motion.span key={lesson.title} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.18 }} className="block font-medium">{lesson.title}</motion.span></AnimatePresence></span>
            </button>
          </Enter>
        </div>
      </div>

      <div className="mx-auto grid w-[min(1240px,100%-40px)] gap-x-16 gap-y-8 pt-14 pb-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:pt-20 lg:pb-24">
        <div>
          <h2 className={cn('text-[34px] leading-[1.05] lg:text-[46px]', display)}>{lessons.length} lessons, {Math.floor(minutes / 60)} h {minutes % 60}&nbsp;min</h2>
          <p className="mt-4 max-w-[36ch] text-lg leading-normal text-[#f6e6d3c9]">Watch in any order, as often as you like. {lessons.filter((item) => item.free).length} of them are open to everyone, so start there.</p>
        </div>
        <div>
          {parts.map((part, i) => {
            const on = open === i;
            return (
              <Enter key={part.title} index={i} className="border-b border-[#f6e6d326] first:border-t">
                <h3>
                  <button type="button" id={`${uid}-${i}`} aria-expanded={on} aria-controls={`${uid}-${i}-list`} onClick={() => setOpen(on ? -1 : i)} className={cn('flex w-full items-center gap-4 rounded-lg py-5 text-left', ring)}>
                    <span className="flex-1"><span className={cn('block text-[25px] leading-tight', display)}>{part.title}</span><span className="mt-1 block text-[#f6e6d3c9]">{part.text}</span></span>
                    <ChevronDown size={22} className={cn('shrink-0 transition-transform duration-300', on && 'rotate-180')} />
                  </button>
                </h3>
                <motion.div id={`${uid}-${i}-list`} role="region" aria-labelledby={`${uid}-${i}`} inert={!on} initial={false} animate={{ height: on ? 'auto' : 0 }} transition={{ duration: reduce ? 0 : 0.4, ease: [0.2, 0.8, 0.2, 1] }} className="overflow-hidden">
                  <ul className="pb-4">
                    {part.lessons.map((item) => {
                      const now = item === lesson;
                      return (
                        <li key={item.title}>
                          <button type="button" disabled={!item.free} aria-pressed={now && playing} onClick={() => pick(item)} className={cn('flex w-full items-center gap-4 rounded-xl p-2 text-left transition-colors', now ? 'bg-[#f6e6d3] text-[#24120a]' : 'enabled:hover:bg-[#f6e6d314] disabled:text-[#f6e6d3a8]', ring, 'focus-visible:ring-inset')}>
                            <span className={cn('grid size-11 shrink-0 place-items-center rounded-lg', now ? 'bg-[#e58a4e]' : 'bg-[#f6e6d314]')}>{!item.free ? <Lock size={18} /> : now && playing ? <Pause size={18} /> : <Play size={18} />}</span>
                            <span className="flex-1 font-medium">{item.title}</span>
                            {item.free && !now && <span className="text-sm text-[#f0a877]">Free</span>}
                            <span className="pr-2 text-[15px] tabular-nums">{item.minutes} min</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              </Enter>
            );
          })}
        </div>
      </div>
    </section>
  );
}
