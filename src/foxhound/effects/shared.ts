/** Cheap repeatable pseudo-random number between 0 and 1. */
export function hash(n: number): number {
  const v = Math.sin(n * 12.9898) * 43758.5453;
  return v - Math.floor(v);
}

export function reducedMotionQuery(): MediaQueryList {
  return window.matchMedia('(prefers-reduced-motion: reduce)');
}

/** next/font gives the mono font a generated name, and canvas needs the real one. */
export function monoFontFamily(): string {
  const name = getComputedStyle(document.documentElement)
    .getPropertyValue('--font-fh-mono')
    .trim();
  return name ? `${name}, ui-monospace, monospace` : 'ui-monospace, monospace';
}
