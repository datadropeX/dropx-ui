'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BagAdd, Check } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { RollingNumber } from '@/registry/dropx/ui/rolling-number';
import { ShaderCanvas } from '@/registry/dropx/ui/shader-canvas';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Size = {
  label: string;
  price: number;
  lasts: string;
  /** How big the bottle stands, 1 is full size. */
  scale: number;
};

type HeroSerumProps = {
  className?: string;
  brand?: string;
  title?: string;
  text?: string;
  sizes?: Size[];
  /** Your product, cut out, on a transparent background. */
  product?: { src: string; alt: string };
  /** The stone in still water. The water in this photo starts at 74% from the top. */
  scene?: string;
  links?: { label: string; href: string }[];
  onAdd?: (size: Size) => void;
};

const defaultSizes: Size[] = [
  { label: '15 ml', price: 24, lasts: 'About 3 weeks', scale: 0.8 },
  { label: '30 ml', price: 38, lasts: 'About 6 weeks', scale: 0.9 },
  { label: '50 ml', price: 56, lasts: 'About 10 weeks', scale: 1 },
];
const defaultProduct = { src: '/media/serum-bottle.webp', alt: 'Lilac glass serum bottle on a flat stone' };
const defaultLinks = [{ label: 'Serums', href: '#serums' }, { label: 'Ingredients', href: '#ingredients' }, { label: 'Refills', href: '#refills' }];
const colors = '[--button:#5b3fd6] [--ink:#2b1f52] [--nav-button:var(--button)] [--nav-hover:#ffffff99] [--nav-ink:#fff] [--nav-line:#ffffffb3] [--nav-open:#f7f3ff] [--nav:#ffffff80] [--quiet:#5a4f7d]';

/** Four rings at a time. Each drop is x, y and the second it fell. */
const water = `uniform vec3 d0,d1,d2,d3;
float ring(vec3 d){float g=t-d.z;if(g<0.||g>6.)return 0.;float l=length((v-d.xy)*vec2(1.5,4.6)),f=g*.3;return sin((l-f)*62.)*exp(-pow((l-f)*7.,2.))*exp(-g*.75);}
void main(){
  vec2 e=(v-vec2(.489,.822))/vec2(.297,.086);float stone=v.y<.905?1.-smoothstep(1.,1.05,length(e)):0.;
  float m=smoothstep(.735,.79,v.y)*(1.-stone);
  float k=(ring(d0)+ring(d1)+ring(d2)+ring(d3))*m;float s1=(noise(vec2(v.x*9.,v.y*70.-t*.5))-.5)*m;
  gl_FragColor=vec4(texture2D(s,v+vec2(k*.004+s1*.0025,k*.011+s1*.003)).rgb+k*.11+s1*.02,1.);
}`;

/** A product hero on real water. The bottle grows with the size you pick, and the water ripples where you tap it. */
export function HeroSerum({
  className,
  brand = 'Morrow',
  title = 'Three drops, then the day',
  text = 'A light water serum for the morning, in glass you send back and refill.',
  sizes = defaultSizes,
  product = defaultProduct,
  scene = '/media/serum-stone.webp',
  links = defaultLinks,
  onAdd,
}: HeroSerumProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [index, setIndex] = React.useState(Math.min(1, sizes.length - 1));
  const [added, setAdded] = React.useState(false);
  const size = sizes[index];
  const drops = React.useRef<[number, number, number][]>([[0, 0, -9], [0, 0, -9], [0, 0, -9], [0, 0, -9]]);
  const next = React.useRef(0);

  const drop = React.useCallback((x: number, y: number) => {
    drops.current[next.current++ % 4] = [x, y, performance.now() / 1000];
  }, []);

  React.useEffect(() => {
    if (reduce) return;
    const landing = setTimeout(() => { drop(0.28, 0.89); drop(0.7, 0.89); }, 1250);
    const rain = setInterval(() => drop(0.08 + Math.random() * 0.84, 0.8 + Math.random() * 0.17), 2300);
    return () => { clearTimeout(landing); clearInterval(rain); };
  }, [drop, reduce]);

  const pick = (i: number) => {
    setIndex(i);
    setAdded(false);
    drop(0.3, 0.9);
    drop(0.68, 0.9);
  };

  return (
    <section className={cn('relative isolate flow-root overflow-clip bg-[#ddd2f2] text-(--ink) lg:h-[860px]', colors, className)}>
      <div className="absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden [container-type:size] lg:h-full">
        <div
          className="absolute bottom-0 left-1/2 aspect-[3/2] w-[max(100cqw,150cqh)] -translate-x-1/2"
          onPointerDown={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            drop((event.clientX - box.left) / box.width, Math.max(0.79, (event.clientY - box.top) / box.height));
          }}
        >
          <img src={scene} alt="" className="absolute inset-0 size-full" />
          <ShaderCanvas image={scene} fragment={water} uniforms={() => ({ d0: drops.current[0], d1: drops.current[1], d2: drops.current[2], d3: drops.current[3] })} />
          <div className="pointer-events-none absolute bottom-[20.5%] left-[49%] aspect-[535/1480] h-[44%] -translate-x-1/2 lg:h-[56%]">
            <span aria-hidden className="absolute -right-[22%] -bottom-[2.4%] -left-[14%] h-[6.5%] rounded-[50%] bg-[radial-gradient(closest-side,#1d1733a8,#1d173300)]" />
            <motion.img
              src={product.src}
              alt={product.alt}
              className="relative size-full origin-bottom"
              initial={{ y: -90, opacity: 0, scale: size.scale }}
              animate={{ y: 0, opacity: 1, scale: size.scale }}
              transition={reduce ? { duration: 0 } : { y: { duration: 1.1, delay: 0.25, ease: [0.4, 0, 0.3, 1] }, opacity: { duration: 0.6, delay: 0.25 }, scale: { type: 'spring', stiffness: 160, damping: 15 } }}
            />
          </div>
        </div>
      </div>

      <GlassNav className="mt-3.5" brand={brand} links={links} action={{ label: 'Bag', href: '#bag' }} />
      <div className="pointer-events-none mx-auto w-[min(1240px,100%-40px)] pt-10 lg:pt-16">
        <TextReveal as="h1" variant="mask" trigger="load" delay={0.2} className="max-w-[6.4em] text-[42px] leading-none font-medium tracking-[-0.055em] lg:text-[72px]">{title}</TextReveal>
        <Enter delay={0.6}><p className="mt-5 max-w-[30ch] text-lg leading-normal text-(--quiet)">{text}</p></Enter>
      </div>

      <div className="mx-auto mt-[458px] w-[min(1240px,100%-40px)] pb-5 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:pb-9">
        <Enter delay={0.7} className="rounded-[18px] border border-white/80 bg-white/85 p-[18px] backdrop-blur-xl lg:pointer-events-auto lg:ml-auto lg:w-[312px] lg:bg-white/65">
          <div className="flex items-baseline justify-between">
            <RollingNumber value={size.price} prefix="$" className="text-[34px] leading-[1.1] font-semibold tracking-[-0.045em]" />
            <p className="text-[15px] text-(--quiet)">{size.lasts}</p>
          </div>
          <div role="group" aria-label="Bottle size" className="mt-3.5 mb-3 flex rounded-xl bg-[#5b3fd61a] p-1">
            {sizes.map((item, i) => (
              <button key={item.label} type="button" aria-pressed={i === index} onClick={() => pick(i)} className="relative isolate h-[42px] flex-1 rounded-[9px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-(--button)">
                {i === index && <motion.span layoutId={`${uid}-size`} className="absolute inset-0 -z-10 rounded-[9px] bg-white" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                {item.label}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => { setAdded(true); drop(0.72, 0.88); onAdd?.(size); }} className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-(--button) font-semibold text-white outline-none transition-transform focus-visible:ring-2 focus-visible:ring-(--button) focus-visible:ring-offset-2 active:scale-[0.98]">
            {added ? <Check size={18} /> : <BagAdd size={18} />} {added ? 'In your bag' : 'Add to bag'}
          </button>
        </Enter>
      </div>
    </section>
  );
}
