/**
 * One shared scroll engine for every scroll-linked effect on the site.
 *
 * - A single passive scroll/resize listener and a single rAF tick.
 * - Each tracked element gets a CSS custom property `--p` (0..1) written
 *   directly to its style: no React re-renders while scrolling.
 * - Modes:
 *     'pin'  progress across a tall section whose child is position: sticky
 *            (0 when the section top hits the viewport top, 1 when its bottom
 *            reaches the viewport bottom)
 *     'view' progress while the element crosses the viewport
 *            (0 when its top enters from below, 1 when its bottom leaves above)
 */
type Mode = 'pin' | 'view';
type Entry = { el: HTMLElement; mode: Mode; cb?: (p: number) => void; last: number };

const entries = new Set<Entry>();
let ticking = false;
let listening = false;

/** True where CSS scroll-driven animations run natively (synced with the
 *  compositor's scroll, no JS per frame). */
export const nativeScrollTimeline = typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: view()');

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Pure read: progress for one entry (no style writes here). */
function progressOf(e: Entry, vh: number) {
  const r = e.el.getBoundingClientRect();
  let p: number;
  if (e.mode === 'pin') {
    const range = r.height - vh;
    p = range <= 0 ? (r.top <= 0 ? 1 : 0) : -r.top / range;
  } else {
    p = (vh - r.top) / (r.height + vh);
  }
  return Math.min(1, Math.max(0, p));
}

/** Pure write. */
function apply(e: Entry, p: number) {
  if (Math.abs(p - e.last) > 0.0005) {
    e.last = p;
    e.el.style.setProperty('--p', p.toFixed(4));
    e.cb?.(p);
  }
}

function measure(e: Entry, vh: number) {
  apply(e, progressOf(e, vh));
}

/* All reads first, then all writes: interleaving them forced a synchronous
   layout per tracked element on every frame, which made scrolling stutter. */
function tick() {
  ticking = false;
  const vh = window.innerHeight;
  const batch: [Entry, number][] = [];
  entries.forEach((e) => batch.push([e, progressOf(e, vh)]));
  for (const [e, p] of batch) apply(e, p);
}

function request() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(tick);
  }
}

function ensureListening() {
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
}

export function track(el: HTMLElement, mode: Mode, cb?: (p: number) => void) {
  const e: Entry = { el, mode, cb, last: -1 };
  entries.add(e);
  ensureListening();
  measure(e, window.innerHeight);
  return () => {
    entries.delete(e);
  };
}

/** Programmatic scroll to a given progress inside a pinned section. */
export function scrollToPinProgress(el: HTMLElement, p: number) {
  const r = el.getBoundingClientRect();
  const top = window.scrollY + r.top + (r.height - window.innerHeight) * p;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}
