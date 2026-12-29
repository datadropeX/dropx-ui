'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, DarkMode } from 'dropx-icons/react';
import { Enter } from '@/registry/dropx/ui/enter';
import { GlassNav } from '@/registry/dropx/ui/glass-nav';
import { ShaderCanvas } from '@/registry/dropx/ui/shader-canvas';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Night = { day: string; date: number; sky: string };

type HeroPlanetProps = {
  className?: string;
  brand?: string;
  title?: string;
  text?: string;
  /** Three to five nights. */
  nights?: Night[];
  links?: { label: string; href: string }[];
  onHold?: (night: Night) => void;
};

const defaultNights: Night[] = [
  { day: 'Thu', date: 14, sky: 'Thin cloud, clears by midnight' },
  { day: 'Fri', date: 15, sky: 'Clear from dusk to dawn' },
  { day: 'Sat', date: 16, sky: 'Clear, with Saturn up at ten' },
  { day: 'Sun', date: 17, sky: 'Half the sky under cloud' },
  { day: 'Mon', date: 18, sky: 'Clear after a wet evening' },
];
const defaultLinks = [{ label: 'Cabins', href: '#cabins' }, { label: 'Telescopes', href: '#telescopes' }, { label: 'Getting here', href: '#travel' }];
const colors = '[--nav-button:#f4f3f8] [--nav-hover:#ffffff14] [--nav-ink:#0b0c14] [--nav-line:#ffffff1f] [--nav-open:#10121f] [--nav:#0d0f1a8c]';
const glass = 'border border-[#ffffff1f] bg-[#0d0f1a99] backdrop-blur-lg';

/** Everything in this sky is worked out here: stars, dust, the planet, its rings and one moon. b is where the planet stands and how big it is. */
const planet = `uniform vec2 m;uniform vec3 b;
float f(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}
float stars(vec2 p,float k,float d){vec2 g=p*k,i=floor(g),q=fract(g)-.5;float e=hash(i+d);if(e<.82)return 0.;vec2 o=(vec2(hash(i+d+3.1),hash(i+d+7.7))-.5)*.7;float s=.25+.75*hash(i+d+1.7);float w=.75+.25*sin(t*(.6+2.*hash(i+2.))+6.28*e);return smoothstep(.055*s+.02,.0,length(q-o))*s*w;}
float dens(float q){float a=smoothstep(1.30,1.36,q)*(1.-smoothstep(2.22,2.30,q));a*=1.-.92*smoothstep(1.86,1.88,q)*(1.-smoothstep(1.95,1.97,q));return a*(.32+.68*noise(vec2(q*26.,3.)))*(.72+.28*noise(vec2(q*95.,9.)))*(q<1.55?.55:1.);}
float pn(float x,float k,float s){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(hash(vec2(mod(i,k),s)),hash(vec2(mod(i+1.,k),s)),f);}
float spin(float q,float ph){float s=0.;for(int j=0;j<2;j++){float x=q*15.+float(j)*.5,b=floor(x),w=1.-abs(fract(x)*2.-1.);float a=fract((ph+t*.75/pow((b+.5)/15.,1.5))/6.28318);float c=pn(a*9.,9.,b+3.)*.6+pn(a*34.,34.,b+40.)*.4;float g=pow(pn(a*150.,150.,floor(q*70.)+90.),9.);s+=w*(smoothstep(.28,.74,c)+g*1.1);}return s;}
void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;vec2 sp=p+m*.006;
float band=exp(-pow((sp.y*.86-sp.x*.42-.12)*2.6,2.));float cl=f(sp*2.6+vec2(3.,1.));float du=f(sp*5.2+cl*1.6);vec3 c=mix(vec3(.018,.021,.045),vec3(.055,.055,.13),band*.8);c+=band*pow(cl,1.6)*mix(vec3(.13,.14,.36),vec3(.42,.24,.36),du)*.9;c*=1.-.55*band*smoothstep(.48,.72,du);
float st=stars(sp,26.,0.)+stars(sp+4.,52.,11.)*.7+stars(sp+9.,95.,23.)*(.35+band*.6);c+=st*mix(vec3(.82,.87,1.),vec3(1.,.9,.8),hash(floor(sp*26.)));
vec2 d=(p-b.xy-m*.014)/b.z;float px=1.5/(b.z*r.y),l=length(d);vec3 N=normalize(vec3(.30,.88,.30)),L=normalize(vec3(-.80,.42,.40));float zr=-(d.x*N.x+d.y*N.y)/N.z;vec3 P=vec3(d,zr);float q=length(P),a=dens(q);vec3 U=normalize(cross(N,vec3(0,0,1))),V=cross(N,U);float sn=a>.001?spin(q,atan(dot(P,U),dot(P,V))):0.;a*=.32+.86*sn;a=min(a,1.);
float th=-t*.2+2.2;vec3 M=2.44*(sin(th)*U+cos(th)*V);vec2 me=(d-M.xy)/.062;float ml=length(me),mc=0.;vec3 mo=vec3(0.);if(ml<1.1){vec3 mk=vec3(me,sqrt(max(0.,1.-ml*ml)));mo=vec3(.86,.84,.88)*(.74+.4*f(me*2.6+4.))*(smoothstep(-.1,.8,dot(mk,L))*1.05+.02);float mb=dot(M,L);mo*=mb<0.?mix(.06,1.,smoothstep(.95,1.05,length(M-mb*L))):1.;mc=1.-smoothstep(1.-px/.062,1.+px/.062,ml);}if(M.z<=0.)c=mix(c,mo,mc);
vec3 rc=mix(vec3(.93,.80,.66),vec3(.70,.66,.80),smoothstep(1.4,2.2,q))*(.80+.25*noise(vec2(q*50.,1.)));float bl=dot(P,L);float ps=bl<0.?smoothstep(.96,1.03,length(P-bl*L)):1.;rc*=mix(.035,1.,ps)*(.72+.44*sn);float zs=l<1.?sqrt(1.-l*l):-9.;
if(zr<=0.||l>=1.)c=mix(c,rc,a*.94*step(zr,0.));
if(l<1.+px){vec3 k=vec3(d,max(zs,0.));float la=dot(k,N);float lo=atan(dot(k,U),dot(k,V))+t*.08;vec2 rd=vec2(cos(lo),sin(lo))*sqrt(max(0.,1.-la*la));float tu=f(rd*2.1+vec2(la*5.,9.-la*4.))-.5,y=la+tu*.055;
float w1=noise(vec2(y*11.,.5)),w2=noise(vec2(y*27.+tu,4.));vec3 g=mix(vec3(.80,.62,.50),vec3(.97,.89,.79),w1);g=mix(g,vec3(.62,.50,.62),smoothstep(.55,.9,w2)*.45);g*=.92+.16*f(rd*6.+vec2(la*19.,4.+la*16.));g=mix(g,vec3(.56,.55,.74),smoothstep(.62,.98,abs(la))*.6);
float di=dot(k,L),li=smoothstep(-.10,.85,di);float s=-dot(k,N)/dot(L,N);float rs=s>0.?dens(length(k+s*L)):0.;li*=1.-.78*rs;g*=li*1.12+.008;float fr=pow(1.-k.z,3.);g+=vec3(.42,.46,.72)*fr*smoothstep(-.15,.5,di)*.42;c=mix(c,g,1.-smoothstep(1.-px,1.+px,l));}
if(zr>0.)c=mix(c,rc,a*.94*step(max(zs,0.)*step(l,1.),zr));if(M.z>0.)c=mix(c,mo,mc);
c=pow(c,vec3(.92));c+=(hash(gl_FragCoord.xy+fract(t))-.5)*.012;gl_FragColor=vec4(c,1.);}`;

/** A night sky drawn live. Ice and dust circle the planet, the near rings faster than the far ones. */
export function HeroPlanet({
  className,
  brand = 'Perigee',
  title = 'Sleep under a sky this dark',
  text = 'Twelve glass-roofed cabins, an hour from the last street light.',
  nights = defaultNights,
  links = defaultLinks,
  onHold,
}: HeroPlanetProps) {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const root = React.useRef<HTMLElement>(null);
  const [index, setIndex] = React.useState(Math.floor(nights.length / 2));
  const [held, setHeld] = React.useState(false);
  const night = nights[index];
  const pointer = React.useRef({ x: 0, y: 0 });
  const lean = React.useRef({ x: 0, y: 0 });

  const uniforms = (): Record<string, [number, number] | [number, number, number]> => {
    const width = root.current?.clientWidth ?? 1280;
    const height = root.current?.clientHeight ?? 860;
    lean.current.x += (pointer.current.x - lean.current.x) * 0.05;
    lean.current.y += (pointer.current.y - lean.current.y) * 0.05;
    return {
      m: [-lean.current.x, lean.current.y],
      b: width < 768 ? [0.05, 0, 0.135] : width < 1024 ? [0.2, -0.07, 0.18] : [(width / height) * 0.5 - 0.35, 0, 0.275],
    };
  };

  return (
    <section
      ref={root}
      className={cn('relative isolate flow-root h-[900px] overflow-clip bg-[#05060c] text-[#f4f3f8] md:h-[860px]', colors, className)}
      onPointerMove={(event) => {
        if (event.pointerType === 'mouse' && !reduce) pointer.current = { x: (event.clientX / window.innerWidth - 0.5) * 2, y: (event.clientY / window.innerHeight - 0.5) * 2 };
      }}
    >
      <ShaderCanvas className="-z-10" fragment={planet} uniforms={uniforms} maxWidth={1500} />
      <GlassNav className="mt-3.5" brand={brand} links={links} action={{ label: 'Book', href: '#book' }} />
      <div className="mx-auto w-[min(1240px,100%-40px)] pt-11 md:pt-[92px]">
        <TextReveal as="h1" variant="mask" trigger="load" className="max-w-[5.6em] text-[46px] leading-[0.95] font-medium tracking-[-0.055em] md:text-[min(7.4vw,104px)]">{title}</TextReveal>
        <Enter delay={0.35}><p className="mt-6 max-w-[34ch] text-[19px] leading-normal text-[#c9c8d6]">{text}</p></Enter>
      </div>

      <div className="absolute inset-x-0 bottom-[30px]">
        <Enter delay={0.55} className="mx-auto w-[min(1240px,100%-40px)]">
          <div className="flex max-w-[760px] flex-col gap-2.5 md:flex-row">
            <div role="group" aria-label="Night" className={cn('flex flex-1 rounded-[18px] p-1.5', glass)}>
              {nights.map((item, i) => (
                <button key={item.date} type="button" aria-pressed={i === index} onClick={() => { setIndex(i); setHeld(false); }} className={cn('relative isolate flex-1 rounded-[13px] py-3 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white', i === index ? 'text-[#0b0c14]' : 'text-[#c9c8d6] hover:text-white')}>
                  {i === index && <motion.span layoutId={`${uid}-night`} className="absolute inset-0 -z-10 rounded-[13px] bg-[#f4f3f8]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  {item.day}
                  <span className="block text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] tabular-nums">{item.date}</span>
                </button>
              ))}
            </div>
            <div className={cn('grid gap-2.5 rounded-[18px] p-3.5 md:w-[250px]', glass)}>
              <div className="overflow-hidden text-[15px] text-[#c9c8d6]" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p key={night.date} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>{night.sky}</motion.p>
                </AnimatePresence>
              </div>
              <button type="button" onClick={() => { setHeld(true); onHold?.(night); }} className="flex h-[42px] items-center justify-center gap-2 rounded-[11px] bg-[#f4f3f8] font-semibold text-[#0b0c14] outline-none transition-transform focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.98]">
                {held ? <Check size={17} /> : <DarkMode size={17} />} {held ? `${night.day} ${night.date} is yours` : 'Hold this night'}
              </button>
            </div>
          </div>
        </Enter>
      </div>
    </section>
  );
}
