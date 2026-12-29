'use client';

import { useEffect, useRef } from 'react';
import { logoMark } from './Logo';

const SIZE = 560;
const MARK_WIDTH = 408;
const STEP = 6;
const PIXEL = 4.2;

type Pixel = { homeX: number; homeY: number; x: number; y: number; vx: number; vy: number; part: number; shade: number };

/** Sample the original vector into square pixels, then spring each one back home. */
export function PixelLogo({ plain = false, className }: { plain?: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const paths = logoMark.paths.map((path) => new Path2D(path));
    const scale = MARK_WIDTH / logoMark.width;
    const offsetX = (SIZE - MARK_WIDTH) / 2;
    const offsetY = (SIZE - logoMark.height * scale) / 2;
    const pixels: Pixel[] = [];

    for (let y = offsetY; y < SIZE - offsetY; y += STEP) {
      for (let x = offsetX; x < SIZE - offsetX; x += STEP) {
        const part = paths.findIndex((path) => ctx.isPointInPath(path, (x - offsetX) / scale, (y - offsetY) / scale));
        if (part === -1) continue;
        const shade = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
        const spread = reducedMotion.matches ? 0 : 24;
        pixels.push({
          homeX: x, homeY: y,
          x: x + Math.sin(x + y) * spread,
          y: y + Math.cos(x - y) * spread,
          vx: 0, vy: 0, part, shade: Math.abs(shade),
        });
      }
    }

    let palette = { ink: '', brand: '', violet: '' };
    let frame = 0;
    let lastTime = 0;
    let visible = true;
    let disposed = false;
    const pointer = { x: -1000, y: -1000, active: false };

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, SIZE, SIZE);
      for (const pixel of pixels) {
        const displacement = Math.hypot(pixel.x - pixel.homeX, pixel.y - pixel.homeY);
        ctx.fillStyle = pixel.part === 2 ? (pixel.shade > 0.5 ? palette.brand : palette.violet) : palette.ink;
        ctx.globalAlpha = Math.min(1, 0.66 + pixel.shade * 0.34 + displacement / 140);
        ctx.fillRect(pixel.x - PIXEL / 2, pixel.y - PIXEL / 2, PIXEL, PIXEL);
      }
      ctx.globalAlpha = 1;
    }

    function animate(time: number) {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      const dt = lastTime ? Math.min((time - lastTime) / 16.667, 2) : 1;
      lastTime = time;
      let moving = false;

      for (const pixel of pixels) {
        let targetX = pixel.homeX;
        let targetY = pixel.homeY;
        if (pointer.active && !reducedMotion.matches) {
          const dx = pixel.homeX - pointer.x;
          const dy = pixel.homeY - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 100) {
            const angle = distance > 0.1 ? Math.atan2(dy, dx) : pixel.shade * Math.PI * 2;
            const force = (1 - distance / 100) ** 2 * 76;
            targetX += Math.cos(angle) * force;
            targetY += Math.sin(angle) * force;
          }
        }

        if (reducedMotion.matches) {
          pixel.x = pixel.homeX;
          pixel.y = pixel.homeY;
          pixel.vx = pixel.vy = 0;
        } else {
          const damping = Math.pow(0.77, dt);
          pixel.vx = (pixel.vx + (targetX - pixel.x) * 0.085 * dt) * damping;
          pixel.vy = (pixel.vy + (targetY - pixel.y) * 0.085 * dt) * damping;
          pixel.x += pixel.vx * dt;
          pixel.y += pixel.vy * dt;
          if (Math.abs(targetX - pixel.x) + Math.abs(targetY - pixel.y) + Math.abs(pixel.vx) + Math.abs(pixel.vy) > 0.05) {
            moving = true;
          } else {
            pixel.x = targetX;
            pixel.y = targetY;
            pixel.vx = pixel.vy = 0;
          }
        }
      }

      draw();
      if (moving) frame = requestAnimationFrame(animate);
      else lastTime = 0;
    }

    function wake() {
      if (!frame && visible && !document.hidden && !disposed) frame = requestAnimationFrame(animate);
    }

    function updatePalette() {
      const styles = getComputedStyle(document.documentElement);
      palette = {
        ink: styles.getPropertyValue('--foreground').trim() || '#16171c',
        brand: styles.getPropertyValue('--brand').trim() || '#5b6cff',
        violet: styles.getPropertyValue('--brand-2').trim() || '#8b5cf6',
      };
      draw();
    }

    function resize() {
      if (!canvas || !ctx) return;
      const resolution = Math.round(canvas.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2));
      if (!resolution) return;
      canvas.width = canvas.height = resolution;
      ctx.setTransform(resolution / SIZE, 0, 0, resolution / SIZE, 0, 0);
      draw();
    }

    function onPointerMove(event: PointerEvent) {
      if (!canvas || reducedMotion.matches || event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) * SIZE / bounds.width;
      pointer.y = (event.clientY - bounds.top) * SIZE / bounds.height;
      pointer.active = true;
      wake();
    }

    function release() {
      pointer.active = false;
      wake();
    }

    function onVisibilityChange() {
      lastTime = 0;
      release();
    }

    const resizeObserver = new ResizeObserver(resize);
    const themeObserver = new MutationObserver(updatePalette);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      lastTime = 0;
      if (visible) wake();
      else pointer.active = false;
    });

    updatePalette();
    resize();
    resizeObserver.observe(canvas);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
    intersectionObserver.observe(canvas);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', release);
    canvas.addEventListener('pointercancel', release);
    window.addEventListener('blur', release);
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotion.addEventListener('change', release);
    wake();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', release);
      canvas.removeEventListener('pointercancel', release);
      window.removeEventListener('blur', release);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotion.removeEventListener('change', release);
    };
  }, []);

  if (plain) return <canvas ref={canvasRef} width={SIZE} height={SIZE} role="img" aria-label="DropX mark made of small squares" className={className} />;
  return (
    <figure className="relative mx-auto w-full max-w-[560px] select-none" aria-label="DataDropX logo made of tiny square pixels that react to your cursor">
      <div className="relative aspect-square">
        <div aria-hidden className="pointer-events-none absolute inset-10 border border-border/60 [mask-image:linear-gradient(135deg,#000,transparent_30%,transparent_70%,#000)]" />
        <span aria-hidden className="absolute top-8 left-8 size-4 border-t border-l border-foreground/25" />
        <span aria-hidden className="absolute right-8 bottom-8 size-4 border-r border-b border-foreground/25" />
        <canvas ref={canvasRef} width={SIZE} height={SIZE} className="relative block h-full w-full" aria-hidden="true" />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2.5 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase sm:bottom-3 sm:text-[11px]">
        <span className="size-1.5 bg-brand" aria-hidden />
        <span className="hidden [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:inline">Move your cursor to explore</span>
        <span className="[@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:hidden">One mark. A thousand little pieces.</span>
      </figcaption>
    </figure>
  );
}
