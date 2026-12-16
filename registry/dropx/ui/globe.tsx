'use client';

import * as React from 'react';
import { cn } from '@/registry/dropx/lib/utils';

/** Land on a simple 180 by 90 map, one bit for every 2 degrees, from the north-west corner. */
const LAND =
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAAAAAAAAAAAAAH/5///gAAAAAAAAAAAAAAAAAAAAAAAH/////4AA/AAAAAAAAAAAAA' +
  'AAAAAAAH8f///4AAcAAAAAAeAAAAAAAAAAAAAfwA///wAAAAAB4Af/wAAAAAAAAADmAB4Af//wAAAAAHgH////8AAAAB4AAPwYfAP//gAAAwAGDv//////AAgP///hg/H4H//AAAP/AH//////////8f//////j+H/wAAAf/z///////////' +
  '8f/////+B8D+A+AB+/P///////////AP/////8AIB4AAAH5////////////+Af/////gHAAQAAAH5////////////4AHwf///gH8AAAAAH4//////////8MAADAB///8H+AAAAGCx/////////4A8AAEAA////v/AAAAKCD/////////wA4A' +
  'AAAAf///v/wAAAbP//////////9AwAAAAAP/////gAAAH///////////9AAAAAAAH////4YAAAD///////////9AAAAAAAD////+YAAAB///////////4AAAAAAAD////+AAAAB//4fP//////wAAAAAAAD////gAAAAP8vwPf//////jAAA' +
  'AAAAD////gAAAAfgT//v/////8AAAAAAAAD///+AAAAAfADf/v////+cCAAAAAAAB///8AAAAAOOAP///////mOAAAAAAAA///8AAAAAH+AA///////E8AAAAAAAAf//wAAAAAP/gB///////AAAAAAAAAAP//wAAAAAf//////////gAAAA' +
  'AAAAAP/4wAAAAA///////////gAAAAAAAAAF/AQAAAAB/////v/////AAAAAAAAAAC/AAAAAAB/////0////+AAAAAAAAAAA/AQAAAAD////f/D///8AAAAAAAAAAAfEcAAAAD////v+B/z/wAAAAAAAAAAAPMBgAAAH////v8A/B+gAAAAA' +
  'AAAAAAD8AAAAAH////34A+B/AgAAAAAAAAAAAPAAAAAH////3gAcAfAgAAAAAAAAAAADAAAAAD////6AAcAfgAAAAAAAAAAAABB8AAAB/////gAMATAQAAAAAAAAAAAA//AAAB/////gAIAQAIAAAAAAAAAAAAH/wAAA/////gACAIAYAAAA' +
  'AAAAAAAAH/8AAAOH///AAAAIGAAAAAAAAAAAAAH/+AAAAD//+AAAAUOAAAAAAAAAAAAAP/+AAAAD//8AAAAY+gAAAAAAAAAAAAP//gAAAD//4AAAAMegwAAAAAAAAAAAP//4AAAB//wAAAAGNw+AAAAAAAAAAAf///AAAA//wAAAACAAfgAA' +
  'AAAAAAAAP///gAAA//wAAAAB4APwAAAAAAAAAAP///gAAA//wAAAAAJ4AYAAAAAAAAAAH///AAAA//wAAAAAAAAAAAAAAAAAAAD//+AAAA//wgAAAAADxAAAAAAAAAAAB//+AAAA//xgAAAAAHzAAAAAAAAAAAA//+AAAA//jgAAAAAP/gAA' +
  'AAAAAAAAAf/+AAAA//DgAAAAA//gAAAAAAAAAAA//8AAAA//DAAAAAD//wAAAAAAAAAAA//4AAAAf/DAAAAAH//4AAAAAAAAAAA//gAAAAf+CAAAAAH//8AAAAAAAAAAA//AAAAAf8AAAAAAH//+AAAAAAAAAAA//AAAAAP8AAAAAAH//+AA' +
  'AAAAAAAAA/+AAAAAP4AAAAAAH//+AAAAAAAAAAA/8AAAAAHwAAAAAAH4/8AAAAAAAAAAB/gAAAAAAAAAAAAACAP8AAAAAAAAAAB/wAAAAAAAAAAAAAAAD4AGAAAAAAAAB/AAAAAAAAAAAAAAAAAwAGAAAAAAAAB8AAAAAAAAAAAAAAAAAQAI' +
  'AAAAAAAAB8AAAAAAAAAAAAAAAAAQAYAAAAAAAAD4AAAAAAAAAAAAAAAAAAAwAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAA' +
  'AAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
  'AAAAAAAAAGAAAAAAAAB+AD/////gAAAAAAAAAAAPAAAAAAAH//////////4AAAAAAAAAA/AAAAP//////////////gAAAAAB////AAAH////////////////AAAD//////wAB/////////////////AAH////////8P/////////////////' +
  '////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////';

type Point = [number, number, number];
type Place = { lat: number; lng: number };

export type GlobeMarker = Place & {
  /** A chip beside the dot. */
  label?: React.ReactNode;
  /** Size of the dot in px. Default 4. */
  size?: number;
};
export type GlobeArc = { from: Place; to: Place };

const rad = Math.PI / 180;
const onSphere = ({ lat, lng }: Place): Point => [Math.cos(lat * rad) * Math.sin(lng * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lng * rad)];

const gaps = { sm: 3.2, md: 2.4, lg: 1.8 };

/** Evenly spaced points that fall on land. */
function landDots(gap: number) {
  const bits = Uint8Array.from(atob(LAND), (char) => char.charCodeAt(0));
  const dots: Point[] = [];
  for (let lat = -84; lat <= 84; lat += gap) {
    const count = Math.max(1, Math.round((360 * Math.cos(lat * rad)) / gap));
    for (let i = 0; i < count; i++) {
      const lng = -180 + (360 * (i + 0.5)) / count;
      const cell = Math.floor((90 - lat) / 2) * 180 + Math.min(179, Math.floor((lng + 180) / 2));
      if (bits[cell >> 3] & (128 >> (cell & 7))) dots.push(onSphere({ lat, lng }));
    }
  }
  return dots;
}

/** Points along the shortest way between two places, lifted off the ground in the middle. */
function arcPoints({ from, to }: GlobeArc): Point[] {
  const a = onSphere(from);
  const b = onSphere(to);
  const angle = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) || 0.0001;
  return Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const [p, q] = [Math.sin((1 - t) * angle) / Math.sin(angle), Math.sin(t * angle) / Math.sin(angle)];
    const lift = 1 + Math.sin(t * Math.PI) * Math.min(0.5, angle * 0.22);
    return [(a[0] * p + b[0] * q) * lift, (a[1] * p + b[1] * q) * lift, (a[2] * p + b[2] * q) * lift];
  });
}

const bodies = {
  soft: 'bg-[radial-gradient(circle_at_35%_25%,var(--card),color-mix(in_oklab,var(--muted)_92%,var(--brand))_75%,color-mix(in_oklab,var(--muted)_80%,var(--brand)))] shadow-[inset_0_0_0_1px_var(--border),0_0_70px_-12px_color-mix(in_oklab,var(--brand)_45%,transparent)]',
  night: 'bg-[radial-gradient(circle_at_32%_22%,#2b3170,#12142e_55%,#090a16)] text-white shadow-[inset_0_0_30px_rgb(140_150_255/0.35),0_0_80px_-10px_color-mix(in_oklab,var(--brand)_70%,transparent)]',
  clear: '',
};

type GlobeProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  variant?: keyof typeof bodies;
  markers?: GlobeMarker[];
  /** Lines of light between two places. */
  arcs?: GlobeArc[];
  /** The place in the middle at the start. Default is Dhaka. */
  center?: Place;
  /** Degrees it turns each second. 0 holds it still, a minus turns it the other way. Default 8. */
  speed?: number;
  /** How close the dots sit. */
  density?: keyof typeof gaps;
  /** Let people turn it by hand. Default true. */
  draggable?: boolean;
};

/**
 * A dotted globe drawn on a canvas, with no 3D library and no map to download.
 * It rests while off screen, and only turns by hand for people who ask for reduced motion.
 */
function Globe({ variant = 'soft', markers = [], arcs = [], center = { lat: 23.8, lng: 90.4 }, speed = 8, density = 'md', draggable = true, className, 'aria-label': label = 'Globe', ...props }: GlobeProps) {
  const root = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const chips = React.useRef<(HTMLSpanElement | null)[]>([]);
  const view = React.useRef({ lng: center.lng, lat: Math.max(-60, Math.min(60, center.lat)), spin: 0, held: false });
  // The drawing loop reads the newest props from here, so new arrays don't restart it.
  const latest = React.useRef({ markers, arcs, speed, variant });
  const wake = React.useRef<() => void>(() => {});
  const arcKey = JSON.stringify(arcs);
  const lines = React.useMemo(() => (JSON.parse(arcKey) as GlobeArc[]).map(arcPoints), [arcKey]);
  const linesRef = React.useRef(lines);

  React.useEffect(() => {
    latest.current = { markers, arcs, speed, variant };
    linesRef.current = lines;
    wake.current();
  });

  React.useEffect(() => {
    view.current.lng = center.lng;
    view.current.lat = Math.max(-60, Math.min(60, center.lat));
    wake.current();
  }, [center.lat, center.lng]);

  React.useEffect(() => {
    const element = canvas.current;
    const box = root.current;
    const pen = element?.getContext('2d');
    if (!element || !box || !pen) return;
    const dots = landDots(gaps[density]);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let size = 0;
    let frame = 0;
    let before = 0;
    let visible = false;
    let ink = '';
    let brand = '';
    const readColors = () => {
      ink = getComputedStyle(element).color;
      brand = variant === 'night' ? '#aab4ff' : getComputedStyle(element).getPropertyValue('--brand').trim() || ink;
    };

    function draw(now: number) {
      frame = 0;
      if (!pen || !size) return;
      const { markers, speed, variant } = latest.current;
      const state = view.current;
      const seconds = Math.min(0.05, (now - before) / 1000);
      before = now;
      if (!state.held) {
        if (!still.matches) state.lng -= speed * seconds;
        state.lng += state.spin * seconds;
        state.spin *= Math.exp(-3 * seconds);
        if (Math.abs(state.spin) < 0.5) state.spin = 0;
      }

      const middle = size / 2;
      const radius = size * 0.39;
      const [sinA, cosA, sinB, cosB] = [Math.sin(state.lng * rad), Math.cos(state.lng * rad), Math.sin(state.lat * rad), Math.cos(state.lat * rad)];
      const place = ([x, y, z]: Point): Point => {
        const side = x * cosA - z * sinA;
        const deep = x * sinA + z * cosA;
        return [middle + side * radius, middle - (y * cosB - deep * sinB) * radius, y * sinB + deep * cosB];
      };
      pen.clearRect(0, 0, size, size);

      // Dots are grouped by brightness so each group is one fill.
      const grain = radius * gaps[density] * rad * 0.27;
      const groups: Point[][] = [[], [], [], [], []];
      for (const dot of dots) {
        const at = place(dot);
        if (at[2] > 0.02) groups[1 + Math.min(3, Math.floor(at[2] * 4))].push(at);
        else if (variant === 'clear') groups[0].push(at);
      }
      pen.fillStyle = ink;
      groups.forEach((group, i) => {
        pen.globalAlpha = [0.09, 0.2, 0.38, 0.55, 0.7][i];
        pen.beginPath();
        for (const [x, y, z] of group) {
          const r = grain * (0.55 + 0.45 * Math.abs(z));
          pen.moveTo(x + r, y);
          pen.arc(x, y, r, 0, 7);
        }
        pen.fill();
      });

      pen.strokeStyle = pen.fillStyle = brand;
      pen.lineCap = 'round';
      const hidden = ([x, y, z]: Point) => z < 0 && Math.hypot(x - middle, y - middle) < radius;
      linesRef.current.forEach((line, index) => {
        const points = line.map(place);
        const head = still.matches ? 2 : ((now / 2600 + index * 0.37) % 1) * 1.5;
        for (let i = 1; i < points.length; i++) {
          if (hidden(points[i]) || hidden(points[i - 1])) continue;
          const behind = head - i / (points.length - 1);
          const glow = behind >= 0 && behind < 0.35 ? 1 - behind / 0.35 : 0;
          pen.globalAlpha = 0.28 + 0.72 * glow;
          pen.lineWidth = 1.5 + glow * 1.2;
          pen.beginPath();
          pen.moveTo(points[i - 1][0], points[i - 1][1]);
          pen.lineTo(points[i][0], points[i][1]);
          pen.stroke();
        }
      });

      markers.forEach((marker, i) => {
        const [x, y, z] = place(onSphere(marker));
        const shown = Math.min(1, Math.max(0, z * 5));
        const r = marker.size ?? 4;
        if (shown) {
          const beat = still.matches ? 0.4 : (now / 1800 + i * 0.3) % 1;
          pen.globalAlpha = shown * (1 - beat) * 0.45;
          pen.beginPath();
          pen.arc(x, y, r + beat * r * 3, 0, 7);
          pen.fill();
          pen.globalAlpha = shown;
          pen.beginPath();
          pen.arc(x, y, r, 0, 7);
          pen.fill();
        }
        const chip = chips.current[i];
        if (chip) {
          chip.style.opacity = String(shown);
          chip.style.transform = `translate(${x + r + 8}px, ${y}px) translateY(-50%)`;
        }
      });
      pen.globalAlpha = 1;
      if (visible && (!still.matches || state.held || state.spin)) frame = requestAnimationFrame(draw);
    }

    const start = () => {
      if (!frame) {
        before = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    wake.current = start;
    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      const sharp = Math.min(2, window.devicePixelRatio || 1);
      element.width = element.height = Math.round(size * sharp);
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      start();
    });
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    // Light and dark mode change the colours of the page.
    const theme = new MutationObserver(() => {
      readColors();
      start();
    });
    readColors();
    resize.observe(box);
    watch.observe(box);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    still.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      wake.current = () => {};
      resize.disconnect();
      watch.disconnect();
      theme.disconnect();
      still.removeEventListener('change', start);
    };
  }, [density, variant]);

  function grab(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!draggable || event.button !== 0) return;
    const target = event.currentTarget;
    const state = view.current;
    let [x, y, time] = [event.clientX, event.clientY, event.timeStamp];
    const degrees = 90 / (target.clientWidth * 0.39);
    target.setPointerCapture(event.pointerId);
    state.held = true;
    state.spin = 0;
    wake.current();
    const move = (next: PointerEvent) => {
      const turn = -(next.clientX - x) * degrees;
      state.lng += turn;
      state.lat = Math.max(-70, Math.min(70, state.lat + (next.clientY - y) * degrees));
      state.spin = Math.max(-240, Math.min(240, (turn / Math.max(8, next.timeStamp - time)) * 1000));
      [x, y, time] = [next.clientX, next.clientY, next.timeStamp];
      wake.current();
    };
    const drop = (next: PointerEvent) => {
      state.held = false;
      if (next.timeStamp - time > 80) state.spin = 0;
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerup', drop);
      target.removeEventListener('pointercancel', drop);
      wake.current();
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', drop);
    target.addEventListener('pointercancel', drop);
  }

  return (
    <div ref={root} data-slot="globe" role="img" aria-label={label} className={cn('relative isolate aspect-square w-full max-w-md select-none', variant === 'night' && 'text-white', className)} {...props}>
      <div aria-hidden className={cn('absolute inset-[11%] -z-10 rounded-full', bodies[variant])} />
      <canvas ref={canvas} aria-hidden onPointerDown={grab} className={cn('absolute inset-0 size-full touch-pan-y', draggable && 'cursor-grab active:cursor-grabbing')} />
      {markers.map((marker, i) =>
        marker.label ? (
          <span
            key={i}
            ref={(node) => { chips.current[i] = node; }}
            className="pointer-events-none absolute top-0 left-0 rounded-full bg-popover px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-popover-foreground opacity-0 shadow-dx-2"
          >
            {marker.label}
          </span>
        ) : null,
      )}
    </div>
  );
}

export { Globe };
