'use client';

import { useEffect, useRef } from 'react';

const CELL = 6;
const PIXEL = 4.2;
const LIFE = 480;
const MAX = 140;

type Cell = { x: number; y: number; vx: number; vy: number; born: number; life: number; violet: boolean };

/**
 * Lights up square pixels behind the cursor and throws a few out on click, in the
 * same grid as the hero logo. The arrow itself is a CSS cursor (globals.css), so it
 * never lags. Draws nothing on touch screens or for people who ask for reduced motion.
 */
export function PixelTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const allowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let cells: Cell[] = [];
    let frame = 0;
    let last: { x: number; y: number } | null = null;
    let colors = { brand: '', violet: '' };

    function resize() {
      if (!canvas || !ctx) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(now: number) {
      frame = 0;
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      cells = cells.filter((cell) => now - cell.born < cell.life);
      for (const cell of cells) {
        const age = Math.max(0, (now - cell.born) / cell.life);
        const travel = 1 - (1 - age) ** 3;
        const x = Math.round((cell.x + cell.vx * travel) / CELL) * CELL;
        const y = Math.round((cell.y + cell.vy * travel) / CELL) * CELL;
        ctx.globalAlpha = (1 - age) ** 1.5 * 0.75;
        ctx.fillStyle = cell.violet ? colors.violet : colors.brand;
        ctx.fillRect(x - PIXEL / 2, y - PIXEL / 2, PIXEL, PIXEL);
      }
      ctx.globalAlpha = 1;
      if (cells.length) frame = requestAnimationFrame(draw);
    }

    function wake() {
      if (frame) return;
      const styles = getComputedStyle(document.documentElement);
      colors = { brand: styles.getPropertyValue('--brand').trim(), violet: styles.getPropertyValue('--brand-2').trim() };
      frame = requestAnimationFrame(draw);
    }

    function add(x: number, y: number, vx = 0, vy = 0, life = LIFE) {
      cells.push({ x, y, vx, vy, born: performance.now(), life: life * (0.6 + Math.random() * 0.4), violet: Math.random() > 0.55 });
      if (cells.length > MAX) cells.shift();
    }

    function onMove(event: PointerEvent) {
      if (!allowed.matches || event.pointerType === 'touch') return;
      // Start under the body of the arrow, not its tip, so the target stays clear.
      const point = { x: event.clientX + 10, y: event.clientY + 10 };
      const from = last ?? point;
      const distance = Math.hypot(point.x - from.x, point.y - from.y);
      if (last && distance < CELL) return;
      const steps = Math.min(Math.floor(distance / CELL), 14);
      for (let i = 1; i <= steps; i++) {
        const spread = () => (Math.random() - 0.5) * CELL * 2.6;
        add(from.x + ((point.x - from.x) * i) / steps + spread(), from.y + ((point.y - from.y) * i) / steps + spread());
      }
      last = point;
      if (steps) wake();
    }

    function onDown(event: PointerEvent) {
      if (!allowed.matches || event.pointerType === 'touch') return;
      for (let i = 0; i < 14; i++) {
        const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.3;
        const reach = 22 + Math.random() * 24;
        add(event.clientX, event.clientY, Math.cos(angle) * reach, Math.sin(angle) * reach, 560);
      }
      wake();
    }

    const forget = () => { last = null; };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true, capture: true });
    document.documentElement.addEventListener('pointerleave', forget);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown, { capture: true });
      document.documentElement.removeEventListener('pointerleave', forget);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[200] h-full w-full print:hidden" />;
}
