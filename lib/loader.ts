/** The DropX mark on a 36 by 33 grid. x is a ribbon, t the triangle. Sampled from the paths in components/site/Logo.tsx. */
export const MARK =
  '.............................x|......x......................x|...xxxxxxxxxxxxxx...........xxx|..xxxxxxxxxxxxxxxxxxxx.....xxxx|.xxxxxxxxxxxxxxxxxxxxxx....xxxxx|.xxxxxxxxxxxxxxxxxxxxxx...xxxxxx|xxxxxxxxxxxxxxxxxxxxxxxx..xxxxxx|xxxxxx......xxxxxxxxxxx..xxxxxx|.xxxxxx.........xxxxxx..xxxxxxx|.xxxxxx........xxxxxxx..xxxxxx|.xxxxxxx.......xxxxxx..xxxxxx|..xxxxxx......xxxxxx....xxxxxx|..xxxxxx.....xxxxxxx.tt.xxxxxx|...xxxxxx....xxxxxx..tt..xxxxxx|...xxxxxx...xxxxxx..tttt.xxxxxx|....xxxxxx.xxxxxxx.ttttt..xxxxxx|....xxxxxx..xxxxx..tttttt.xxxxxx|.....xxxxxx.xxxx..ttttttt..xxxxxx|.....xxxxxx..xxx.ttttttttt.xxxxxx|......xxxxxx.xx..ttttttttt..xxxxxx|......xxxxxx....ttt....tttt.xxxxxx|.......xxxxxx..tt.......ttt..xxxxxx|.......xxxxxx.............tt.xxxxxx|......xxxxxx..................xxxxxx|.....xxxxxxx.xxxxxxxxxxx......xxxxxx|.....xxxxxx..xxxxxxxxxxxxxxxxxxxxxxx|....xxxxxx....xxxxxxxxxxxxxxxxxxxxxx|....xxxxxx....xxxxxxxxxxxxxxxxxxxxxx|.....xxxx......xxxxxxxxxxxxxxxxxxxx|.....xxxx...........xxxxxxxxxxxxxx|.....xxx|......x|......x';

/**
 * Runs inside the page, before React, so the loader is there at the first paint.
 * Keep it free of imports: it is turned into text. window.dxLoader lets the app show it again.
 */
function loader(mark: string) {
  const root = document.getElementById('page-loader') as HTMLDivElement;
  const canvas = root.firstElementChild as HTMLCanvasElement;
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const size = 320, cell = 5, dot = 3.7;
  const pixels: { x: number; y: number; dx: number; dy: number; wait: number; shade: number; tip: boolean }[] = [];
  mark.split('|').forEach((row, r) => {
    [...row].forEach((part, c) => {
      if (part === '.') return;
      const angle = Math.random() * 6.283, reach = 40 + Math.random() * 90;
      pixels.push({ x: 70 + c * cell, y: 78 + r * cell, dx: Math.cos(angle) * reach, dy: Math.sin(angle) * reach, wait: Math.random() * 200, shade: Math.random(), tip: part === 't' });
    });
  });
  let frame = 0, start = 0, leaving = 0, timer = 0;

  function draw(now: number) {
    if (!ctx) return;
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--foreground') || '#16171c', brand = css.getPropertyValue('--brand') || '#5b6cff', violet = css.getPropertyValue('--brand-2') || '#8b5cf6';
    ctx.clearRect(0, 0, size, size);
    const out = leaving ? Math.min(1, (now - leaving) / 340) : 0;
    for (const p of pixels) {
      const t = Math.max(0, Math.min(1, (now - start - p.wait) / 420));
      const away = (1 - t) ** 3 + out * out * 0.8;
      // After the mark is whole, a wave runs over it until the page is ready.
      const wave = now - start > 720 ? 0.5 + 0.5 * Math.sin((p.x + p.y) / 24 - (now - start) / 130) : 1;
      ctx.globalAlpha = t * (1 - out) * (0.62 + p.shade * 0.2 + wave * 0.18);
      ctx.fillStyle = p.tip ? (p.shade > 0.5 ? brand : violet) : ink;
      ctx.fillRect(p.x + p.dx * away, p.y + p.dy * away, dot, dot);
    }
    frame = requestAnimationFrame(draw);
  }
  function show() {
    if (still || !ctx) return;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.height = size * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    leaving = 0;
    start = performance.now();
    root.dataset.state = 'on';
    frame = requestAnimationFrame(draw);
  }
  function hide() {
    if (root.dataset.state !== 'on') return;
    // Let the pixels land first, so it never flashes half a logo.
    timer = window.setTimeout(() => {
      leaving = performance.now();
      root.dataset.state = 'out';
      timer = window.setTimeout(() => { cancelAnimationFrame(frame); root.dataset.state = 'off'; }, 360);
    }, Math.max(0, start + 760 - performance.now()));
  }
  window.dxLoader = { show, hide };
  root.dataset.state = 'off';
  show();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hide);
  else hide();
}

export const loaderHtml = `<div id="page-loader" aria-hidden="true"><canvas></canvas></div>`;
export const loaderScript = `(${loader.toString()})(${JSON.stringify(MARK)})`;

declare global {
  interface Window { dxLoader?: { show: () => void; hide: () => void } }
}
