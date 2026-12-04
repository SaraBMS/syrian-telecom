import { useEffect, useRef, useState, type RefObject } from 'react';
import { track, prefersReducedMotion, nativeScrollTimeline } from './scroll';

/**
 * Writes --p to the element as it scrolls. Optional callback receives p (not a React state).
 * `cssNative`: the element's effects are also written as CSS scroll-driven
 * animations, so where the browser supports those the JS tracking is skipped.
 */
export function useScrollProgress<T extends HTMLElement>(mode: 'pin' | 'view', cb?: (p: number) => void, cssNative = false): RefObject<T | null> {
  const ref = useRef<T>(null);
  const cbRef = useRef(cb);
  useEffect(() => {
    cbRef.current = cb;
  });
  useEffect(() => {
    if (!ref.current) return;
    if (prefersReducedMotion()) {
      ref.current.style.setProperty('--p', '1');
      cbRef.current?.(1);
      return;
    }
    if (cssNative && nativeScrollTimeline && !cbRef.current) return;
    return track(ref.current, mode, (p) => cbRef.current?.(p));
  }, [mode, cssNative]);
  return ref;
}

/**
 * Sets data-in="true" once the element is meaningfully in view. CSS owns the
 * choreography (delays per child via --i), so a section reveals as one sequence.
 */
export function useReveal<T extends HTMLElement>(threshold = 0.25): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      el.dataset.in = 'true';
      el.dataset.live = 'true';
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = 'true';
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );
    // data-live: on screen right now. Looping decorations pause without it,
    // so off-screen sections don't keep repainting while the visitor scrolls.
    const live = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.dataset.live = 'true';
      else delete el.dataset.live;
    });
    io.observe(el);
    live.observe(el);
    return () => {
      io.disconnect();
      live.disconnect();
    };
  }, [threshold]);
  return ref;
}

/** React state that only changes when a discrete step changes (e.g. active tier). */
export function useStep(count: number) {
  const [step, setStep] = useState(0);
  const last = useRef(0);
  const onProgress = (p: number) => {
    const s = Math.min(count - 1, Math.floor(p * count * 0.9999));
    if (s !== last.current) {
      last.current = s;
      setStep(s);
    }
  };
  return { step, setStep, onProgress };
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}
