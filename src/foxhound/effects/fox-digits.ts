import { FOX_ROWS, LOGO_MASK, isInk } from './mask';
import { hash, monoFontFamily, reducedMotionQuery } from './shared';

/** The fox mark drawn in flickering digits, used on About and Careers. */
export function startFoxDigits(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const pts: [number, number][] = [];
  let x0 = Infinity;
  let x1 = 0;
  let y0 = Infinity;
  let y1 = 0;
  LOGO_MASK.slice(0, FOX_ROWS).forEach((row, y) => {
    for (let x = 0; x < row.length * 4; x++) {
      if (!isInk(row, x)) continue;
      pts.push([x, y]);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
  });

  const mq = reducedMotionQuery();
  const family = monoFontFamily();
  let raf = 0;
  let last = 0;

  const draw = (t: number) => {
    const still = mq.matches;
    const r = canvas.getBoundingClientRect();
    const d = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(r.width * d);
    const h = Math.round(r.height * d);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    const c = Math.min(w / (x1 - x0 + 3), h / (y1 - y0 + 3));
    const ox = (w - c * (x1 - x0 + 1)) / 2;
    const oy = (h - c * (y1 - y0 + 1)) / 2;
    ctx.font = `700 ${(c * 1.32).toFixed(1)}px ${family}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // every few seconds one band of the fox glitches sideways
    const q = Math.floor(t * 16);
    const glitching = !still && t % 3.6 < 0.24;
    const band = Math.floor(hash(Math.floor(t / 3.6)) * (y1 - y0));
    pts.forEach(([x, y], i) => {
      const ph = hash(i * 3.1);
      const hit = glitching && Math.abs(y - y0 - band) < 5;
      const digit = Math.floor(ph * 10 + (still ? 0 : t * (0.5 + ph))) % 10;
      const shift = hit ? (hash(y + q) - 0.5) * c * 14 : 0;
      ctx.globalAlpha = still
        ? 0.95
        : 0.86 + 0.14 * Math.sin(t * 2 + ph * 6.28);
      ctx.fillStyle = hit ? (i % 2 ? '#2F6BFF' : '#19FF3C') : '#F4EFE6';
      ctx.fillText(
        String(digit),
        ox + (x - x0 + 0.5) * c + shift,
        oy + (y - y0 + 0.5) * c
      );
    });
  };

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const wait = (now / 1000) % 3.6 < 0.3 ? 50 : 120;
    if (document.hidden || now - last < wait) return;
    last = now;
    draw(now / 1000);
  };
  const drawStill = () => {
    if (mq.matches) draw(0.6);
  };
  const start = () => {
    cancelAnimationFrame(raf);
    if (mq.matches) draw(0.6);
    else raf = requestAnimationFrame(loop);
  };

  start();
  window.addEventListener('resize', drawStill);
  mq.addEventListener('change', start);
  document.fonts?.ready.then(drawStill);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', drawStill);
    mq.removeEventListener('change', start);
  };
}
