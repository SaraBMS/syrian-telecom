'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './scroll';

/**
 * Counts a number up from 0 when it first scrolls into view.
 * Renders the final value in the markup (no-JS, reduced motion and screen
 * readers always get the real figure) and writes intermediate frames straight
 * to the DOM, so React does not re-render per frame.
 */
export function CountUp({ value, duration = 1800, delay = 0, className }: { value: string; duration?: number; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = Number.parseInt(value, 10);

  useEffect(() => {
    const el = ref.current;
    if (!el || Number.isNaN(target) || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    el.textContent = '0';
    let raf = 0;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // wait for the element's own entrance before counting
        timer = window.setTimeout(() => {
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(2, -10 * t); // ease-out expo
            el.textContent = String(Math.round(target * (t === 1 ? 1 : eased)));
            if (t < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }, delay);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [target, value, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
