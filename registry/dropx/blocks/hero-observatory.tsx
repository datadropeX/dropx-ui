'use client';

import * as React from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { ShaderCanvas } from '@/registry/dropx/ui/shader-canvas';
import { Slider } from '@/registry/dropx/ui/slider';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type HeroObservatoryProps = {
  className?: string;
  /** Stands between the sky and the ridge. Six letters fit best. */
  brand?: string;
  title?: string;
  text?: string;
  /** A photo of the night sky, three wide by two high. */
  sky?: string;
  /** The land in front, on a transparent background. */
  ridge?: { src: string; alt: string };
  links?: { label: string; href: string }[];
  onReserve?: () => void;
};

const defaultRidge = { src: '/media/observatory-ridge.webp', alt: 'Small observatory with a lit doorway on a rocky ridge' };
const defaultLinks = [{ label: 'Open nights', href: '#nights' }, { label: 'Telescopes', href: '#telescopes' }, { label: 'Weather', href: '#weather' }];

// Unbounded, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Unbounded';font-weight:200 900;font-display:swap;src:url('/media/fonts/unbounded.woff2') format('woff2')}";
const display = 'font-[family-name:Unbounded,sans-serif] font-medium';
const colors = '[--nav-button:#f3efff] [--nav-hover:#ffffff1a] [--nav-ink:#15102b] [--nav-line:#ffffff24] [--nav-open:#120e26] [--nav:#0d0a1f80]';
const ease = [0.2, 0.8, 0.2, 1] as const;

/** Turns the photo around one point and keeps the brightest light, the way an open shutter does. */
const trails = `uniform float e;
vec3 look(vec2 u){u=1.-abs(mod(u,2.)-1.);return texture2D(s,u).rgb;}
void main(){
  float wide=r.x/r.y;vec2 p=(v-vec2(.5,.62))*vec2(wide,1.);float z=max(wide/1.5,1.)*1.02;
  vec3 bright=vec3(0.),mean=vec3(0.);float count=0.,steps=e<.004?1.:56.,jitter=hash(gl_FragCoord.xy)*.9;
  for(int i=0;i<56;i++){
    float f=float(i);if(f>=steps)break;
    float a=t*.0035+e*1.15*(f+jitter*step(1.5,steps))/steps;float ca=cos(a),sa=sin(a);
    vec3 k=look(mat2(ca,-sa,sa,ca)*p/(z*vec2(1.5,1.))+vec2(.5,.60));
    bright=max(bright,k*(1.-.55*f/steps));mean+=k;count+=1.;
  }
  mean/=count;
  vec3 o=mix(bright,mean*1.05+max(bright-mean-.06,0.)*1.15,smoothstep(0.,.12,e));
  gl_FragColor=vec4(o*mix(1.,.8,smoothstep(.55,0.,v.y)*.6),1.);
}`;

function exposure(value: number) {
  const minutes = Math.round((value / 100) ** 2 * 180);
  if (minutes < 1) return '20 seconds';
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ''}`;
}

/** A night hero. Drag the exposure and the stars in the photo draw trails around the pole. */
export function HeroObservatory({
  className,
  brand = 'Vesper',
  title = 'Leave the shutter open and stay a while',
  text = 'Public nights at a mountain observatory, with a camera on every mount.',
  sky = '/media/milky-way.webp',
  ridge = defaultRidge,
  links = defaultLinks,
  onReserve,
}: HeroObservatoryProps) {
  const reduce = useReducedMotion();
  const [value, setValue] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const goal = React.useRef(0);
  const now = React.useRef(0);
  const demo = React.useRef<{ stop: () => void } | null>(null);
  const pointer = useMotionValue(0);
  const lean = useSpring(pointer, { stiffness: 60, damping: 18 });
  const nameX = useTransform(lean, (at) => at * 30);
  const ridgeX = useTransform(lean, (at) => at * -22);

  const set = React.useCallback((next: number) => {
    goal.current = next / 100;
    setValue(next);
  }, []);

  // Opens the shutter once by itself, so people see what the slider does.
  React.useEffect(() => {
    if (reduce) return;
    const run = animate(0, 62, { delay: 1.9, duration: 3.2, ease: 'easeOut', onUpdate: set });
    demo.current = run;
    return () => run.stop();
  }, [reduce, set]);

  return (
    <section
      className={cn('dark relative isolate flow-root h-[800px] overflow-clip bg-[#07060f] text-[#f3efff] md:h-[880px]', colors, className)}
      onPointerMove={(event) => { if (event.pointerType === 'mouse' && !reduce) pointer.set(event.clientX / window.innerWidth - 0.5); }}
    >
      <style href="dropx-unbounded" precedence="default">{font}</style>
      <img src={sky} alt="" className="absolute inset-0 -z-40 size-full object-cover" />
      <ShaderCanvas
        className="-z-40"
        image={sky}
        fragment={trails}
        redrawKey={value}
        uniforms={() => {
          now.current = reduce ? goal.current : now.current + (goal.current - now.current) * 0.09;
          return { e: now.current ** 2 };
        }}
      />
      <span aria-hidden className="absolute inset-x-0 top-0 -z-30 h-[420px] bg-[linear-gradient(#07060fd9,#07060f8c_50%,transparent)]" />

      <motion.div aria-hidden style={{ x: nameX }} className={cn('absolute inset-x-0 bottom-[276px] -z-20 text-center text-[18vw] leading-[0.8] tracking-[-0.075em] whitespace-nowrap uppercase md:bottom-44 md:pr-[9vw] md:text-[15.8vw]', display)}>
        {[...brand].map((letter, i) => (
          <motion.span key={i} className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: reduce ? 0 : 1.5, delay: 0.2 + i * 0.08, ease }}>{letter}</motion.span>
        ))}
      </motion.div>
      <motion.div style={{ x: ridgeX }} className="absolute -right-[14%] bottom-10 -z-10 w-[230%] after:absolute after:inset-x-0 after:top-[30%] after:-bottom-[42px] after:bg-[linear-gradient(transparent,#07060fe6)] md:-right-[2%] md:bottom-0 md:w-[104%] md:after:top-[45%] md:after:bottom-0">
        <motion.img src={ridge.src} alt={ridge.alt} className="block w-full" initial={{ y: 90 }} animate={{ y: 0 }} transition={{ duration: reduce ? 0 : 1.5, ease }} />
      </motion.div>

      <GlassNav className="mt-3.5" brand={brand} brandClassName={cn(display, 'text-base tracking-[-0.02em]')} links={links} action={{ label: 'Tickets', href: '#tickets' }} />
      <div className="mx-auto w-[min(1240px,100%-40px)] pt-9 md:pt-[46px]">
        <TextReveal as="h1" variant="mask" trigger="load" delay={0.5} className="max-w-[11em] text-[34px] leading-[1.04] font-medium tracking-[-0.045em] text-balance md:text-[52px]">{title}</TextReveal>
        <Enter delay={0.8}><p className="mt-4 max-w-[34ch] text-lg leading-normal text-[#e4defa]">{text}</p></Enter>
      </div>

      <div className="absolute inset-x-0 bottom-5 md:bottom-[26px]">
        <Enter delay={0.5} className="mx-auto flex w-[min(1240px,100%-40px)] flex-col gap-2.5 md:flex-row md:justify-between">
          <div className="flex-1 rounded-2xl border border-[#ffffff24] bg-[#0d0a1fa6] px-[18px] pt-3 pb-4 backdrop-blur-lg [--brand-2:#fff] [--brand:#fff] [--secondary:#ffffff40] md:max-w-[560px]">
            <p className="flex justify-between font-medium"><span>Exposure</span><span className="font-semibold tabular-nums">{exposure(value)}</span></p>
            <Slider aria-label="Exposure" className="mt-3.5" size="sm" value={[value]} onPointerDown={() => demo.current?.stop()} onKeyDown={() => demo.current?.stop()} onValueChange={([next]) => set(next)} />
          </div>
          <button type="button" onClick={() => { setHeld(true); onReserve?.(); }} className="flex h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-[#f3efff] px-7 font-semibold text-[#15102b] outline-none transition-transform focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.98] md:h-auto">
            {held ? <>Camera held <Check size={18} /></> : <>Reserve a camera <ArrowRight size={18} /></>}
          </button>
        </Enter>
      </div>
    </section>
  );
}
