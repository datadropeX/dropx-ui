'use client';

import * as React from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/registry/dropx/lib/utils';

/** Five colours for each theme. The first is the ground, the last a small accent. */
const palettes = {
  iris: { light: ['#f4f3ff', '#c5ccff', '#ddd0ff', '#d3dcff', '#eedcff'], dark: ['#0f1024', '#3a43b4', '#5a3aa6', '#1f2a66', '#75479a'] },
  dawn: { light: ['#fff1ea', '#ffc0ab', '#f3c2e0', '#c4d1ff', '#ffe4b3'], dark: ['#2a1230', '#a84b3f', '#713269', '#2f357f', '#a97440'] },
  tide: { light: ['#eafaf8', '#a5e6de', '#b4d2ff', '#cdf2f8', '#fbf0c6'], dark: ['#052731', '#0c656d', '#224b9a', '#093b4d', '#56897a'] },
  ink: { light: ['#f4f4f7', '#dadce6', '#e8e6f1', '#d3dbe7', '#f3e9e6'], dark: ['#0f1015', '#23252f', '#1b1d27', '#2b2c3a', '#332d36'] },
};

type MeshGradientProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  palette?: keyof typeof palettes;
  /** Your own hex colours, two to six. Used in both themes. */
  colors?: string[];
  /** 0 holds it still. Default 1. */
  speed?: number;
  /** One colour leans toward the pointer. */
  interactive?: boolean;
};

const W = 64;
const H = 48;
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Soft colours that drift into each other. It fills its parent, which needs relative and isolate. */
function MeshGradient({ palette = 'iris', colors, speed = 1, interactive = true, className, style, ...props }: MeshGradientProps) {
  const reduce = useReducedMotion();
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const own = colors?.join();

  React.useEffect(() => {
    const element = canvas.current;
    const pen = element?.getContext('2d');
    if (!element || !pen) return;
    const image = pen.createImageData(W, H);
    const pick = () => (own ? own.split(',') : palettes[palette][element.closest('.dark') ? 'dark' : 'light']).map(rgb);
    let goal = pick();
    let now = goal;
    let frame = 0;
    let last = 0;
    let visible = true;
    const pointer = { x: 0.7, y: 0.3 };
    const lean = { ...pointer };

    function paint(t: number) {
      now = now.map((color, i) => color.map((v, j) => v + (goal[i][j] - v) * 0.08));
      lean.x += (pointer.x - lean.x) * 0.05;
      lean.y += (pointer.y - lean.y) * 0.05;
      const spots = now.map((_, i) => {
        const angle = (i / now.length) * Math.PI * 2 - 2.4;
        const x = 0.5 + Math.cos(angle) * 0.44 + Math.sin(t * (0.2 + i * 0.03) + i) * 0.14;
        const y = 0.5 + Math.sin(angle) * 0.44 + Math.cos(t * (0.23 + i * 0.02) + i * 2) * 0.14;
        return i === 1 && interactive ? [x * 0.5 + lean.x * 0.5, y * 0.5 + lean.y * 0.5] : [x, y];
      });
      let at = 0;
      for (let py = 0; py < H; py++) {
        for (let px = 0; px < W; px++) {
          const u = px / W;
          const v = py / H;
          const a = u + 0.07 * Math.sin(v * 5 + t * 0.4);
          const b = v + 0.07 * Math.sin(u * 4.4 - t * 0.35);
          let sum = 0;
          const mix = [0, 0, 0];
          for (let i = 0; i < spots.length; i++) {
            const d = (a - spots[i][0]) ** 2 + (b - spots[i][1]) ** 2;
            const weight = 1 / (d * d + 0.012);
            sum += weight;
            for (let j = 0; j < 3; j++) mix[j] += now[i][j] * weight;
          }
          for (let j = 0; j < 3; j++) image.data[at++] = mix[j] / sum;
          image.data[at++] = 255;
        }
      }
      pen!.putImageData(image, 0, 0);
    }
    const still = reduce || speed === 0;
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      // 25 frames a second is plenty for something this slow.
      if (!visible || time - last < 40) return;
      last = time;
      paint((time / 1000) * speed);
    };
    paint(3);
    if (!still) frame = requestAnimationFrame(loop);

    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    seen.observe(element);
    const theme = new MutationObserver(() => {
      goal = pick();
      if (still) { now = goal; paint(3); }
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      pointer.x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
      pointer.y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
    };
    if (interactive && !still) window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      theme.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, [own, palette, speed, interactive, reduce]);

  return (
    <div aria-hidden data-slot="mesh-gradient" className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-muted', className)} style={style} {...props}>
      <canvas ref={canvas} width={W} height={H} className="size-full" />
    </div>
  );
}

export { MeshGradient };
export type { MeshGradientProps };
