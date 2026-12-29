'use client';

import * as React from 'react';
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { Minus, Plus } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { ShaderCanvas } from '@/registry/dropx/ui/shader-canvas';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type HeroSpaProps = {
  className?: string;
  brand?: string;
  title?: string;
  text?: string;
  days?: string[];
  times?: { label: string; price: number }[];
  /** The pool. The water in this photo starts at 61% from the top. */
  photo?: { src: string; alt: string };
  links?: { label: string; href: string }[];
  onReserve?: (visit: { day: string; time: string; guests: number; total: number }) => void;
};

const defaultDays = ['Thu 14', 'Fri 15', 'Sat 16'];
const defaultTimes = [{ label: '6 am', price: 34 }, { label: '9 am', price: 42 }, { label: '4 pm', price: 42 }, { label: '8 pm', price: 38 }];
const defaultPhoto = { src: '/media/spa-pool.webp', alt: 'Stone hot spring pool at dawn above a pine forest' };
const defaultLinks = [{ label: 'Pools', href: '#pools' }, { label: 'Rooms', href: '#rooms' }, { label: 'Getting here', href: '#travel' }];

// Zen Old Mincho, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Zen Old Mincho';font-display:swap;src:url('/media/fonts/zen-old-mincho.woff2') format('woff2')}";
const display = 'font-[family-name:Zen_Old_Mincho,serif] font-normal';
const colors = '[--ink:#0f2f33] [--nav-button:var(--ink)] [--nav-hover:#ffffff80] [--nav-ink:#fff] [--nav-line:#ffffff8c] [--nav-open:#f2f7f6] [--nav:#ffffff66]';

/** Moves the water and lets steam rise from it. b is how full the breath is, 0 to 1. */
const steam = `uniform float b;
float cloud(vec2 p){float a=.5,o=0.;for(int i=0;i<4;i++){o+=a*noise(p);p=p*2.03+vec2(3.1,7.7);a*=.5;}return o;}
float shore(float y){return y<.66?mix(.90,.80,(y-.61)/.05):y<.75?mix(.80,.728,(y-.66)/.09):y<.89?mix(.728,.70,(y-.75)/.14):mix(.70,.38,(y-.89)/.11);}
void main(){
  float x=shore(v.y),w=smoothstep(.612,.65,v.y)*(1.-smoothstep(x-.05,x-.01,v.x)),d=clamp((v.y-.61)/.39,0.,1.),z=1./(d+.1);
  vec2 g=vec2((v.x-.5)*z*5.,z*8.);float k=noise(g+vec2(t*.15,t*.55))+.5*noise(g*2.2+vec2(-t*.3,t*.9))-.75;
  vec3 c=texture2D(s,v+vec2(k*.006,k*.008)*w*(.25+d)).rgb+k*.045*w*(.3+d);
  vec2 p=vec2(v.x*3.2,v.y*2.6);float a=cloud(p+vec2(t*.035,t*.11)+cloud(p*1.4+vec2(-t*.04,t*.07))*1.3),a2=cloud(p*2.1+vec2(-t*.05,t*.17));
  float m=smoothstep(.36,.8,a*.72+a2*.38)*smoothstep(.3,.56,v.y)*(1.-smoothstep(.7,.98,v.y))*(1.-smoothstep(.7,.98,v.x)*.75)*(.25+b*.85);
  gl_FragColor=vec4(mix(c,vec3(.97,.965,.96),clamp(m,0.,.8)),1.);
}`;

const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-(--ink)';

function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: number; onChange: (index: number) => void }) {
  const uid = React.useId();
  return (
    <div role="group" aria-label={label} className="flex gap-[3px] rounded-xl bg-[#0f2f330d] p-1">
      {options.map((option, i) => (
        <button key={option} type="button" aria-pressed={i === value} onClick={() => onChange(i)} className={cn('relative isolate h-12 flex-1 rounded-[9px] font-medium whitespace-nowrap transition-colors', i !== value && 'hover:bg-white/60', ring)}>
          {i === value && <motion.span layoutId={uid} className="absolute inset-0 -z-10 rounded-[9px] bg-white" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          {option}
        </button>
      ))}
    </div>
  );
}

/** A hot spring hero with moving water and steam. It can lead three slow breaths, and the steam follows them. */
export function HeroSpa({
  className,
  brand = 'Kettle Springs',
  title = 'The water has been warm all night',
  text = 'Three slow breaths. The steam follows you.',
  days = defaultDays,
  times = defaultTimes,
  photo = defaultPhoto,
  links = defaultLinks,
  onReserve,
}: HeroSpaProps) {
  const reduce = useReducedMotion();
  const [day, setDay] = React.useState(Math.min(1, days.length - 1));
  const [time, setTime] = React.useState(0);
  const [guests, setGuests] = React.useState(2);
  const [held, setHeld] = React.useState(false);
  /** 0 is the headline. 1 to 6 are in, out, in, out, in, out. */
  const [step, setStep] = React.useState(0);
  const started = React.useRef(0);
  const full = useMotionValue(0.35);
  const dot = useTransform(full, (at) => 0.3 + at * 0.55);
  const total = guests * times[time].price;

  useAnimationFrame((now) => {
    let goal = 0.35 + (reduce ? 0 : 0.1 * Math.sin(now / 2600));
    if (step) {
      // Four seconds in, six seconds out.
      const seconds = Math.max(0, now - (started.current ||= now)) / 1000;
      const inBreath = seconds % 10 < 4;
      const next = seconds >= 30 ? 0 : Math.floor(seconds / 10) * 2 + (inBreath ? 1 : 2);
      const part = inBreath ? (seconds % 10) / 4 : 1 - ((seconds % 10) - 4) / 6;
      goal = part * part * (3 - 2 * part);
      if (next !== step) setStep(next);
    }
    full.set(full.get() + (goal - full.get()) * (step ? 0.12 : 0.04));
  });

  const change = <T,>(set: (value: T) => void) => (value: T) => { set(value); setHeld(false); };

  return (
    <section className={cn('relative isolate flow-root h-[940px] overflow-clip bg-[#0f2f33] text-(--ink) lg:h-[880px]', colors, className)}>
      <style href="dropx-zen-old-mincho" precedence="default">{font}</style>
      <div className="absolute inset-0 -z-10 overflow-hidden [container-type:size]">
        <div className="absolute bottom-0 left-1/2 aspect-[3/2] w-[max(100cqw,150cqh)] -translate-x-1/2">
          <img src={photo.src} alt={photo.alt} className="absolute inset-0 size-full" />
          <ShaderCanvas image={photo.src} fragment={steam} uniforms={() => ({ b: full.get() })} />
        </div>
      </div>

      <GlassNav className="mt-3.5" brand={brand} brandClassName={cn(display, 'tracking-normal')} links={links} action={{ label: 'Gift a day', href: '#gift' }} />
      <div className="mx-auto w-[min(1240px,100%-40px)] pt-10 lg:pt-[62px]">
        {step === 0 ? (
          <TextReveal as="h1" variant="mask" trigger="load" delay={0.15} className={cn('max-w-[8em] text-[42px] leading-[1.08] tracking-[-0.04em] lg:text-[78px]', display)}>{title}</TextReveal>
        ) : (
          <div aria-live="polite" className={cn('text-[42px] leading-[1.08] tracking-[-0.04em] lg:text-[78px]', display)}>
            <AnimatePresence mode="wait">
              <motion.p key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>{step % 2 ? 'Breathe in' : 'Breathe out'}</motion.p>
            </AnimatePresence>
          </div>
        )}
        <Enter delay={0.5}>
          <p className="mt-5 max-w-[21ch] text-lg leading-normal">{step ? `Breath ${Math.ceil(step / 2)} of 3` : text}</p>
          <button type="button" onClick={() => { started.current = 0; setStep(step ? 0 : 1); }} className={cn('mt-5 inline-flex h-[52px] items-center gap-3 rounded-full border border-[#0f2f3340] bg-white/65 pr-5 pl-2.5 font-semibold transition-colors hover:bg-white/85', ring)}>
            <span aria-hidden className="grid size-[33px] place-items-center rounded-full border-[1.6px] border-(--ink)"><motion.span style={{ scale: dot }} className="size-[31px] rounded-full bg-(--ink)" /></span>
            {step ? 'Stop' : 'Breathe with the pool'}
          </button>
        </Enter>
      </div>

      <div className="absolute inset-x-0 bottom-[26px]">
        <Enter delay={0.6} className="mx-auto grid w-[min(1240px,100%-40px)] gap-2 rounded-[18px] border border-white/70 bg-[#f6faf9e0] p-2 backdrop-blur-xl lg:grid-cols-[1.25fr_1.7fr_auto_auto]">
          <Choice label="Day" options={days} value={day} onChange={change(setDay)} />
          <Choice label="Time" options={times.map(({ label }) => label)} value={time} onChange={change(setTime)} />
          <div className="flex items-center justify-between rounded-xl bg-[#0f2f330d] p-1">
            <button type="button" aria-label="Fewer guests" disabled={guests === 1} onClick={() => change(setGuests)(guests - 1)} className={cn('grid size-12 place-items-center rounded-[9px] hover:bg-white/60 disabled:opacity-40', ring)}><Minus size={18} /></button>
            <span aria-live="polite" className="min-w-20 text-center font-medium tabular-nums">{guests} {guests > 1 ? 'guests' : 'guest'}</span>
            <button type="button" aria-label="More guests" disabled={guests === 6} onClick={() => change(setGuests)(guests + 1)} className={cn('grid size-12 place-items-center rounded-[9px] hover:bg-white/60 disabled:opacity-40', ring)}><Plus size={18} /></button>
          </div>
          <button type="button" onClick={() => { setHeld(true); onReserve?.({ day: days[day], time: times[time].label, guests, total }); }} className={cn('h-14 min-w-44 rounded-xl bg-(--ink) px-6 font-semibold text-white tabular-nums transition-transform focus-visible:ring-offset-2 active:scale-[0.98]', ring)}>
            {held ? `Held, ${times[time].label}` : `Reserve, $${total}`}
          </button>
        </Enter>
      </div>
    </section>
  );
}
