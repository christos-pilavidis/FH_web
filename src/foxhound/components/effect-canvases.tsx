'use client';

import { useEffect, useRef } from 'react';
import { startDigitBackdrop } from '../effects/digit-backdrop';
import { startEmbers } from '../effects/embers';
import { startFoxDigits } from '../effects/fox-digits';

/** Must be a direct child of .fh-site, which it uses as the scroll reference. */
export function DigitBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const root = canvas?.closest<HTMLElement>('.fh-site');
    if (canvas && root) return startDigitBackdrop(canvas, root, '#7421D6');
  }, []);
  return (
    <div aria-hidden="true" className="fh-backdrop">
      <canvas ref={ref} />
    </div>
  );
}

export function FoxDigits() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) return startFoxDigits(ref.current);
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="fh-fox" />;
}

export function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) return startEmbers(ref.current);
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="fh-hell-embers" />;
}
