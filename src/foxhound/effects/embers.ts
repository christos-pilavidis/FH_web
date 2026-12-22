import { reducedMotionQuery } from './shared';

const EMBER_COUNT = 46;

function seed(i: number, k: number): number {
  const v = Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

/** Glowing embers that rise over the Hell From Above scene. */
export function startEmbers(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const mq = reducedMotionQuery();
  let raf = 0;
  let last = 0;

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const box = canvas.getBoundingClientRect();
    if (document.hidden || box.bottom < 0 || box.top > window.innerHeight) {
      return;
    }
    if (now - last < 30) return;
    last = now;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w) return;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';

    const t = now / 1000;
    for (let i = 0; i < EMBER_COUNT; i++) {
      const life = 4.5 + seed(i, 1) * 6;
      const age = t / life + seed(i, 2);
      const run = Math.floor(age);
      const k = age - run;
      const left = seed(i, 3) < 0.55;
      const startX = left
        ? 0.04 + seed(i, run + 4) * 0.36
        : 0.45 + seed(i, run + 4) * 0.52;
      const sway = Math.sin(t * (0.6 + seed(i, 6)) + i) * 0.007;
      const x = (startX + k * (0.03 + seed(i, 5) * 0.09) + sway) * w;
      const y = (1.02 - k * (0.5 + seed(i, 7) * 0.6)) * h;
      const size = ((0.7 + seed(i, 8) * 1.5) * w) / 1440;
      const flicker = 0.6 + 0.4 * Math.sin(t * 7 + i * 2);

      ctx.globalAlpha = Math.max(0, Math.min(1, k * 6) * (1 - k) * flicker);
      ctx.fillStyle = seed(i, 9) < 0.35 ? '#FFD23C' : '#FF7A1E';
      ctx.beginPath();
      ctx.ellipse(x, y, size, size * 1.9, 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const start = () => {
    cancelAnimationFrame(raf);
    if (mq.matches) ctx.clearRect(0, 0, canvas.width, canvas.height);
    else raf = requestAnimationFrame(loop);
  };
  start();
  mq.addEventListener('change', start);

  return () => {
    cancelAnimationFrame(raf);
    mq.removeEventListener('change', start);
  };
}
