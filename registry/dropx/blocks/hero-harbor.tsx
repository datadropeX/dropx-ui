'use client';

import * as React from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowUpDown, Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { ShaderCanvas } from '@/registry/dropx/ui/shader-canvas';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Trip = {
  leaves: string;
  arrives: string;
  boat: string;
  price: number;
  /** Seats taken, 0 to 100. */
  taken: number;
};

type HeroHarborProps = {
  className?: string;
  brand?: string;
  title?: string;
  text?: string;
  from?: string;
  to?: string;
  trips?: Trip[];
  /** A boat on calm water, three wide by two high. The shader expects the waterline at 70% and the boat at 75% from the left. */
  photo?: string;
  links?: { label: string; href: string }[];
  onHold?: (trip: Trip, route: { from: string; to: string }) => void;
};

const defaultTrips: Trip[] = [
  { leaves: '6:10', arrives: '7:40', boat: 'Sea Heron', price: 24, taken: 78 },
  { leaves: '8:30', arrives: '9:45', boat: 'Blue Tern', price: 28, taken: 46 },
  { leaves: '14:00', arrives: '15:20', boat: 'North Star', price: 26, taken: 22 },
];
const defaultLinks = [{ label: 'Routes', href: '#routes' }, { label: 'Islands', href: '#islands' }, { label: 'Boats', href: '#boats' }];

// Gloock, open font licence. Put the file on your own site and change the address here.
const font = "@font-face{font-family:'Gloock';font-display:swap;src:url('/media/fonts/gloock.woff2') format('woff2')}";
const display = 'font-[family-name:Gloock,serif] font-normal';
const colors = '[--ink:#10293a] [--nav-button:var(--ink)] [--nav-hover:#ffffffa6] [--nav-ink:#fff] [--nav-line:#ffffffb3] [--nav-open:#eef4f9] [--nav:#ffffff80] [--quiet:#4c6473]';
const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-(--ink)';

/** Bends the lower part of the photo like water and rocks the boat on it. */
const water = `void main(){
  vec2 u=v,b=(v-vec2(.752,.60))/vec2(.17,.25);float m=1.-smoothstep(.45,1.,length(b)),an=sin(t*.75)*.017*m;
  vec2 q=(v-vec2(.752,.75))*vec2(1.5,1.);q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;u=q/vec2(1.5,1.)+vec2(.752,.75);u.y+=sin(t*1.05+.6)*.0035*m;
  float d=clamp((v.y-.703)/.297,0.,1.),hull=(1.-smoothstep(.12,.15,abs(v.x-.752)))*(1.-smoothstep(.748,.762,v.y)),w=step(.0001,d)*(1.-hull),z=1./(d*.9+.06);
  vec2 g=vec2((v.x-.5)*z*7.,z*9.);
  float a=noise(g+vec2(t*.35,t*1.1))+.5*noise(g*2.1+vec2(-t*.6,t*1.9))-.75,e=noise(g*vec2(.6,1.5)+vec2(t*.2,-t*.7))-.5,k=(.10+d*1.25)*w;
  u+=vec2(a*.016+e*.006,a*.011)*k;u.y=max(u.y,.704*step(.0001,d)*step(.5,1.-hull));
  vec3 c=texture2D(s,u).rgb+a*.075*k;c+=vec3(1.,.86,.72)*smoothstep(.50,.72,a)*w*d*.26;
  gl_FragColor=vec4(c,1.);
}`;

/** A ferry hero on a photo whose water moves. Swap the route, pick a boat and hold a seat. */
export function HeroHarbor({
  className,
  brand = 'Harbor',
  title = 'Book the boat before the tide turns',
  text = 'Compare departures, see the seats left on deck, and hold your place in one step.',
  from = 'Port Alder',
  to = 'Fern Island',
  trips = defaultTrips,
  photo = '/media/harbor.webp',
  links = defaultLinks,
  onHold,
}: HeroHarborProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [index, setIndex] = React.useState(Math.min(1, trips.length - 1));
  const [turns, setTurns] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const trip = trips[index];
  const route = turns % 2 ? { from: to, to: from } : { from, to };
  const scene = React.useRef<HTMLDivElement>(null);
  const picture = React.useRef<HTMLDivElement>(null);
  const board = React.useRef<HTMLDivElement>(null);
  const pointer = useMotionValue(0);
  const lean = useSpring(pointer, { stiffness: 50, damping: 18 });
  const x = useTransform(lean, (at) => at * -18);

  // Keeps the boat above the booking board at every width.
  React.useLayoutEffect(() => {
    const [area, element, panel] = [scene.current, picture.current, board.current];
    if (!area || !element || !panel) return;
    const fit = () => {
      const wide = area.clientWidth;
      const phone = wide < 700;
      const waterline = panel.offsetTop - (phone ? 40 : 74);
      const height = Math.max(wide / 1.5, waterline / 0.747) * 1.05;
      const width = height * 1.5;
      const left = Math.min(0, Math.max(wide - width, (phone ? 0.5 : 0.77) * wide - 0.755 * width));
      Object.assign(element.style, { width: `${width}px`, height: `${height}px`, left: `${left}px`, top: `${waterline - 0.747 * height}px` });
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(area);
    return () => watch.disconnect();
  }, []);

  return (
    <section
      className={cn('relative isolate flex min-h-[990px] flex-col overflow-clip bg-[#405e67] text-(--ink)', colors, className)}
      onPointerMove={(event) => { if (event.pointerType === 'mouse' && !reduce) pointer.set(event.clientX / window.innerWidth - 0.5); }}
    >
      <style href="dropx-gloock" precedence="default">{font}</style>
      <motion.div ref={scene} aria-hidden style={{ x, scale: 1.02 }} className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={picture} className="absolute [mask-image:linear-gradient(#000_86%,transparent)]">
          <img src={photo} alt="" className="absolute inset-0 size-full max-w-none" />
          <ShaderCanvas image={photo} fragment={water} />
        </div>
      </motion.div>

      <GlassNav className="mt-3.5" brand={brand} brandClassName={cn(display, 'text-[25px] tracking-normal')} links={links} action={{ label: 'Sign in', href: '#sign-in' }} />
      <div className="mx-auto w-[min(1240px,100%-40px)] pt-[38px] lg:pt-14">
        <TextReveal as="h1" variant="mask" trigger="load" className={cn('max-w-[12.5em] text-[42px] leading-none tracking-[-0.02em] text-balance lg:text-[min(6.6vw,88px)]', display)}>{title}</TextReveal>
        <Enter delay={0.35}><p className="mt-[18px] max-w-[42ch] text-lg leading-normal">{text}</p></Enter>
      </div>

      <div ref={board} className="mx-auto mt-[410px] mb-[34px] w-[min(1240px,100%-40px)] lg:mt-auto">
        <Enter delay={0.5} className="grid gap-2.5 rounded-[22px] border border-white/75 bg-white/80 p-2.5 backdrop-blur-lg lg:grid-cols-[320px_1fr]">
          <div className="grid content-start gap-2 p-3.5">
            <div className="relative grid gap-2">
              {(['from', 'to'] as const).map((end) => (
                <p key={end} className="overflow-hidden rounded-xl bg-white px-3.5 py-[9px]">
                  <span className="block text-[13px] text-(--quiet)">{end === 'from' ? 'From' : 'To'}</span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={route[end]} className="block font-semibold" initial={{ opacity: 0, y: end === 'from' ? 18 : -18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{route[end]}</motion.span>
                  </AnimatePresence>
                </p>
              ))}
              <motion.button type="button" aria-label="Swap the route" onClick={() => { setTurns(turns + 1); setHeld(false); }} animate={{ rotate: turns * 180 }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 20 }} className={cn('absolute top-1/2 right-3.5 -mt-[21px] grid size-[42px] place-items-center rounded-full bg-[#ff6b3d] text-[#26100a]', ring)}><ArrowUpDown size={19} /></motion.button>
            </div>
            <button type="button" onClick={() => { setHeld(true); onHold?.(trip, route); }} className={cn('flex h-[50px] items-center justify-center gap-2.5 rounded-xl bg-(--ink) font-semibold text-white transition-transform focus-visible:ring-offset-2 active:scale-[0.98]', ring)}>
              {held ? <><Check size={18} /> Held on {trip.boat}</> : 'Hold a place'}
            </button>
          </div>
          <div>
            {trips.map((item, i) => (
              <button key={item.leaves} type="button" aria-pressed={i === index} onClick={() => { setIndex(i); setHeld(false); }} className={cn('relative isolate grid w-full grid-cols-[62px_1fr_auto] items-center gap-3 rounded-[14px] p-3 text-left lg:grid-cols-[74px_1fr_auto_104px] lg:gap-4 lg:px-4 lg:py-3.5', i !== index && 'transition-colors hover:bg-white/60', ring)}>
                {i === index && <motion.span layoutId={`${uid}-trip`} className="absolute inset-0 -z-10 rounded-[14px] bg-white" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className="text-lg font-semibold tabular-nums">{item.leaves}</span>
                <span><span className="block font-semibold">{item.boat}</span><span className="block text-sm text-(--quiet)">Arrives {item.arrives}</span></span>
                <span className="font-semibold tabular-nums">${item.price}<span className="block text-sm font-normal text-(--quiet)">per seat</span></span>
                <span className="hidden lg:block">
                  <span className="block h-2 overflow-hidden rounded-full bg-[#10293a1f]"><motion.span key={turns} className="block h-full rounded-full bg-[#1c7a93]" initial={{ width: 0 }} animate={{ width: `${item.taken}%` }} transition={{ duration: reduce ? 0 : 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }} /></span>
                  <span className="mt-0.5 block text-sm text-(--quiet) tabular-nums">{100 - item.taken}% free</span>
                </span>
              </button>
            ))}
          </div>
        </Enter>
      </div>
    </section>
  );
}
