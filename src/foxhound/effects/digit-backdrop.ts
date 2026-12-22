import { FOX_ROWS, LOGO_MASK, isInk } from './mask';
import { hash, monoFontFamily, reducedMotionQuery } from './shared';

interface Particle {
  ux: number;
  uy: number;
  m: boolean;
  row: number;
  dir: number;
  k: number;
  amb: boolean;
  sy: number;
  sp: number;
  ph: number;
  g: number;
  c: number;
}

/**
 * Draws the Foxhound logo out of digits behind the home page. It zaps in on the
 * element marked data-fh-stage, drifts as loose digits while the page scrolls,
 * and rebuilds as the fox on the element marked data-fh-mark.
 *
 * Returns a function that stops the animation and removes its listeners.
 */
export function startDigitBackdrop(
  canvas: HTMLCanvasElement,
  root: HTMLElement,
  accent: string
): () => void {
  const COLS = 160,
    ROWS = LOGO_MASK.length,
    GL = '0123456789';
  const ctx = canvas.getContext('2d');
  const stage = root.querySelector<HTMLElement>('[data-fh-stage]'),
    slot = root.querySelector<HTMLElement>('[data-fh-mark]');
  if (!ctx || !stage || !slot) return () => {};
  const slotImg = slot.querySelector('img');
  const mq = reducedMotionQuery();
  let W = 0,
    H = 0,
    dpr = 1,
    P: Particle[] = [],
    atlas: HTMLCanvasElement | null = null,
    ac = 0,
    cell = 8,
    lh = 0,
    mcy = 0,
    mh = 1,
    mcx = 0,
    lw = 1,
    raf = 0,
    last = 0,
    alive = true;
  const born = performance.now();
  let ti = -1,
    prev = 0,
    okf = 0,
    fontsOk = !document.fonts,
    loadOk = document.readyState === 'complete';
  let seed = 1337;
  const rnd = function () {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const sm = function (a: number, b: number, x: number) {
    const v = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return v * v * (3 - 2 * v);
  };
  const paint = function () {
    const colors = ['#F4EFE6', '#19FF3C', '#2F6BFF', accent];
    const fs = Math.max(6, Math.round(cell * 1.4));
    ac = Math.ceil(fs * dpr * 1.25);
    atlas = document.createElement('canvas');
    atlas.width = ac * 10;
    atlas.height = ac * 4;
    const a = atlas.getContext('2d');
    if (!a) return;
    a.font = '700 ' + Math.round(fs * dpr) + 'px ' + monoFontFamily();
    a.textAlign = 'center';
    a.textBaseline = 'middle';
    a.lineWidth = 0.55 * dpr;
    for (let c = 0; c < 4; c++) {
      a.fillStyle = a.strokeStyle = colors[c];
      for (let g = 0; g < 10; g++) {
        a.fillText(GL[g], g * ac + ac / 2, c * ac + ac / 2);
        a.strokeText(GL[g], g * ac + ac / 2, c * ac + ac / 2);
      }
    }
  };
  const build = function () {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const sh = stage.getBoundingClientRect().height || H;
    const narrow = W < 640;
    const u = narrow
      ? Math.min((W * 0.72) / 41, (sh * 0.5) / 55)
      : Math.min(W * 0.84, 880, (sh * 0.66 * COLS) / ROWS) / COLS;
    const step = Math.max(1, Math.ceil(3.3 / u));
    cell = u * step;
    lh = narrow ? u * 57 : u * ROWS;
    lw = u * COLS;
    const line = cell * 3.2;
    let y0 = 1e9,
      y1 = -1e9,
      x0 = 1e9,
      x1 = -1e9;
    seed = 1337;
    P = [];
    for (let y = 0; y < ROWS; y += step) {
      const bits = LOGO_MASK[y];
      for (let x = 0; x < COLS; x += step) {
        if (!isInk(bits, x)) continue;
        if (narrow && y >= FOX_ROWS) continue;
        const c = rnd(),
          m = y < FOX_ROWS,
          ux = (x + 0.5 - COLS / 2) * u,
          uy = (y + 0.5 - ROWS / 2) * u;
        if (m) {
          y0 = Math.min(y0, uy);
          y1 = Math.max(y1, uy);
          x0 = Math.min(x0, ux);
          x1 = Math.max(x1, ux);
        }
        const rh = hash(y * 7.13 + 3),
          lane = (rnd() * 3) | 0;
        P.push({
          ux: ux,
          uy: uy,
          m: m,
          row: y,
          dir: rh < 0.5 ? -1 : 1,
          k: 0.25 + 0.55 * hash(y * 3.7 + 11) + 0.35 * rnd(),
          amb: m && rnd() < 0.075,
          sy: H * (0.2 + 0.31 * lane) + (rnd() < 0.5 ? 0 : line * 0.5),
          sp: 10 + rnd() * 26,
          ph: rnd() * 4000,
          g: (rnd() * 10) | 0,
          c: c < 0.4 ? 1 : c < 0.75 ? 2 : 3,
        });
      }
    }
    mcx = (x0 + x1) / 2;
    mcy = (y0 + y1) / 2;
    mh = Math.max(1, y1 - y0 + cell);
    if (narrow) {
      for (let i = 0; i < P.length; i++) {
        P[i].ux -= mcx;
        P[i].uy -= mcy;
      }
      mcx = 0;
      mcy = 0;
    }
    paint();
  };
  const draw = function (now: number) {
    if (!atlas) return;
    const still = mq.matches;
    // the clock starts only once the page has settled, so the opening zap is never played through dropped frames
    const gap = prev ? now - prev : 0;
    prev = now;
    if (!still) {
      if (ti < 0) {
        okf = gap > 0 && gap < 45 ? okf + 1 : 0;
        const waited = now - born;
        if (
          ((fontsOk && loadOk) || waited > 2200) &&
          (okf >= 5 || waited > 3200)
        )
          ti = 0;
      } else {
        ti += Math.min(0.05, gap / 1000);
      }
    }
    const t = still ? 9 : Math.max(0, ti);
    const cr = canvas.getBoundingClientRect(),
      sr = stage.getBoundingClientRect(),
      kr = slot.getBoundingClientRect();
    const scroll = cr.top - root.getBoundingClientRect().top;
    const ax = sr.left - cr.left + sr.width / 2,
      ay = sr.top - cr.top + sr.height / 2 + 8;
    const bx = kr.left - cr.left + kr.width / 2,
      by = kr.top - cr.top + kr.height / 2,
      bs = kr.height / mh;
    if (slotImg)
      slotImg.style.opacity = by > -kr.height && by < H + kr.height ? '0' : '1';
    const fringe = still ? 0 : Math.max(0, 1 - (t - 0.64) / 0.4);
    const fA = sm(-0.8 * sr.height, -0.05 * sr.height, sr.top - cr.top);
    const fB = 1 - sm(0.5 * H, 0.98 * H, by);
    const toA = fA >= fB,
      f = toA ? fA : fB,
      d = 1 - f,
      e = f * f * (3 - 2 * f);
    const jit = (still ? 0 : Math.floor(t * 24)) + Math.floor(scroll / 22);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const beat = Math.floor(t / 3.7),
      gOn = !still && f > 0.97 && t > 1.8 && t % 3.7 < 0.2;
    const gy = -lh / 2 + ((beat * 0.382) % 1) * lh * 0.85,
      gh = lh * 0.16,
      gdx = (Math.floor(t * 24) % 2 ? 1 : -1) * cell * 3.6;
    const span = W + 240,
      tick = Math.floor(t * 7),
      shear = W * 0.75 * Math.pow(d, 2.2),
      wob = cell * 14 * Math.sin(Math.PI * f),
      fade = sm(0, 0.42, f);
    const q = Math.floor(t * 24),
      introOn = !still && toA && t < 1.2 && fA > 0.9;
    let shx = 0,
      shy = 0;
    const pu = t - 0.4,
      split = Math.max(0, 1 - pu / 0.26);
    if (introOn && t >= 0.4 && t < 0.66) {
      shx = (hash(q * 1.3) - 0.5) * 16 * split;
      shy = (hash(q * 2.1) - 0.5) * 9 * split;
    }
    if (introOn && t >= 0.4 && t < 0.5) {
      const fl = ctx.createRadialGradient(
        ax * dpr,
        ay * dpr,
        0,
        ax * dpr,
        ay * dpr,
        lh * 0.9 * dpr
      );
      fl.addColorStop(0, 'rgba(244,239,230,0.16)');
      fl.addColorStop(1, 'rgba(244,239,230,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = fl;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      if (introOn) {
        if (t < 0.1) break;
        let x = ax + p.ux,
          y = ay + p.uy,
          st = 1,
          c = 0,
          al = 0.95;
        if (t < 0.4) {
          if (hash(p.row * 5.3 + q) < 0.5) continue;
          x += p.dir * p.k * W * 0.55;
          st = 30;
          c = p.c;
          al = 0.85;
        } else {
          let S = 1 + 0.3 * Math.exp(-pu * 13) * Math.cos(pu * 30),
            off = 0;
          if (!p.m) {
            const L =
                Math.floor((p.ux / lw + 0.5) * 8) + (p.uy > lh * 0.36 ? 9 : 0),
              ta = 0.54 + hash(L * 9.1) * 0.26;
            if (t < ta) continue;
            if (t < ta + 0.09) {
              c = L % 2 ? 2 : 1;
              off = (hash(L + q) - 0.5) * cell * 12;
            }
            S = 1;
          } else if (t < 0.64) {
            if (i % 5 < 3) {
              c = p.c;
              off = (p.c === 1 ? -1 : p.c === 2 ? 1 : 0) * cell * 7 * split;
              if (p.c === 3) y -= (cell * 4 * split) / S;
            }
            if (t >= 0.5 && hash(p.row * 3.3 + q) < 0.28)
              off += (hash(p.row + q) - 0.5) * cell * 24;
          }
          x = ax + p.ux * S + off;
          y = ay + (y - ay) * S;
          if (t >= 0.64 && fringe > 0 && (q + i) % 3 === 0) {
            x += (p.c === 1 ? -1 : p.c === 2 ? 1 : 0) * cell * 3.4 * fringe;
            c = p.c;
          }
        }
        const g0 = (p.g + q + i) % 10,
          s0 = Math.max(cell * 1.4, 6) * dpr;
        ctx.globalAlpha = al;
        ctx.drawImage(
          atlas,
          g0 * ac,
          c * ac,
          ac,
          ac,
          (x + shx) * dpr - (s0 * st) / 2,
          (y + shy) * dpr - s0 / 2,
          s0 * st,
          s0
        );
        continue;
      }
      let tx,
        ty,
        sc = 1;
      if (toA) {
        tx = ax + p.ux;
        ty = ay + p.uy;
      } else if (p.m) {
        tx = bx + (p.ux - mcx) * bs;
        ty = by + (p.uy - mcy) * bs;
        sc = bs;
      } else continue;
      let x,
        y,
        al,
        st = 1,
        c = f > 0.93 ? 0 : p.c;
      if (p.amb) {
        const flow = (p.ph + t * p.sp + scroll * 0.25) % span;
        const sx = p.dir > 0 ? flow - 120 : W + 120 - flow;
        x = sx + (tx - sx) * e;
        y = p.sy + (ty - p.sy) * e;
        al = 0.12 + 0.8 * e * e;
        sc = 1 + (sc - 1) * e;
        if (f < 0.5) {
          c = 0;
          if (!still) {
            const gl = hash(i * 1.7 + Math.floor(t * 11)),
              burst = hash(p.sy * 0.37 + Math.floor(t * 5)) < 0.05;
            if (gl < 0.06 || burst) {
              x += (hash(i + jit) - 0.5) * cell * 18;
              st = 1 + 6 * hash(i * 3.1 + jit);
              c = p.c;
              al = 0.34;
            } else if (gl > 0.94) al = 0;
          }
        }
      } else {
        if (f < 0.02) continue;
        x = tx + p.dir * p.k * shear + (hash(p.row * 31 + jit) - 0.5) * wob;
        y = ty;
        st = 1 + 16 * d * d;
        al = 0.92 * fade;
      }
      if (gOn && p.uy > gy && p.uy < gy + gh) {
        x += gdx * sc;
        c = i % 2 ? 1 : 2;
      }
      const g = still ? p.g : (p.g + Math.floor((tick + p.ph) / 5)) % 10;
      const sz = Math.max(cell * 1.4, 6) * sc * dpr;
      ctx.globalAlpha = al * (still ? 1 : 0.92 + 0.08 * Math.sin(t * 3 + p.ph));
      ctx.drawImage(
        atlas,
        g * ac,
        c * ac,
        ac,
        ac,
        x * dpr - (sz * st) / 2,
        y * dpr - sz / 2,
        sz * st,
        sz
      );
    }
    ctx.globalAlpha = 1;
  };
  const loop = function (now: number) {
    if (!alive) return;
    if (mq.matches) return;
    if (!document.hidden && (ti < 1.6 || now - last > 30)) {
      last = now;
      draw(now);
    }
    raf = requestAnimationFrame(loop);
  };
  const start = function () {
    build();
    draw(performance.now());
    cancelAnimationFrame(raf);
    if (!mq.matches) raf = requestAnimationFrame(loop);
  };
  const onScroll = function () {
    if (mq.matches) draw(performance.now());
  };
  const onResize = function () {
    const r = canvas.getBoundingClientRect();
    if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
    start();
  };
  const onLoad = function () {
    loadOk = true;
  };
  if (!loadOk) window.addEventListener('load', onLoad);
  window.addEventListener('resize', onResize);
  document.addEventListener('scroll', onScroll, {
    capture: true,
    passive: true,
  });
  mq.addEventListener('change', start);
  if (document.fonts)
    document.fonts.ready.then(function () {
      fontsOk = true;
      if (alive) paint();
    });
  start();
  return function () {
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('load', onLoad);
    document.removeEventListener('scroll', onScroll, { capture: true });
    mq.removeEventListener('change', start);
  };
}
