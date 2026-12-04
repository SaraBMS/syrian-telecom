'use client';

import { useEffect, useRef, useState } from 'react';
import { LLink, useTr, type T } from '@/i18n/locale';
import { Icon } from '@/components/Icon';
import { useReveal } from '@/motion/hooks';
import { prefersReducedMotion } from '@/motion/scroll';
import servicesArt from '@/assets/web/services-phone-orbit.webp';

/** Duotone service glyphs: a soft brand-blue fill under a navy line, one orange detail. */
type SvcGlyphName = 'eservices' | 'support' | 'coverage' | 'news';

function SvcGlyph({ name }: { name: SvcGlyphName }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const accent = { ...line, stroke: 'var(--orange-500)' };
  const soft = { fill: 'var(--blue-500)', opacity: 0.16 };
  return (
    <svg className="svc-card__glyph" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
      {name === 'eservices' && (
        <>
          <rect x="8" y="9" width="32" height="22" rx="2.5" style={soft} />
          <rect x="8" y="9" width="32" height="22" rx="2.5" {...line} />
          <path d="M4 35h40l-1.6 3.2a2 2 0 0 1-1.8 1.1H7.4a2 2 0 0 1-1.8-1.1L4 35Z" {...line} />
          <circle cx="24" cy="20" r="6.5" {...accent} />
          <path d="M17.5 20h13M24 13.5c1.9 1.8 2.8 4 2.8 6.5s-.9 4.7-2.8 6.5c-1.9-1.8-2.8-4-2.8-6.5s.9-4.7 2.8-6.5Z" {...accent} />
        </>
      )}
      {name === 'support' && (
        <>
          <rect x="7" y="23" width="8" height="12" rx="3" style={soft} />
          <rect x="33" y="23" width="8" height="12" rx="3" style={soft} />
          <path d="M9 25v-3a15 15 0 0 1 30 0v3" {...line} />
          <rect x="7" y="23" width="8" height="12" rx="3" {...line} />
          <rect x="33" y="23" width="8" height="12" rx="3" {...line} />
          <path d="M37 35v1.5a5 5 0 0 1-5 5h-5" {...line} />
          <circle cx="24.5" cy="41.5" r="2.5" {...accent} />
          <path d="M19 15.5a7.5 7.5 0 0 1 10 0" {...accent} />
        </>
      )}
      {name === 'coverage' && (
        <>
          <path d="M24 17 15 42h18L24 17Z" style={soft} />
          <path d="M24 17 15 42M24 17l9 25M18.3 33h11.4M20.5 27h7M17 38l10-11M31 38 21 27" {...line} />
          <circle cx="24" cy="14" r="2.6" {...line} />
          <path d="M17.5 7.5a9 9 0 0 0 0 13M30.5 7.5a9 9 0 0 1 0 13M13 4a14.5 14.5 0 0 0 0 20M35 4a14.5 14.5 0 0 1 0 20" {...accent} />
        </>
      )}
      {name === 'news' && (
        <>
          <rect x="7" y="7" width="27" height="34" rx="2.5" style={soft} />
          <path d="M34 15h6v21a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V9.5A2.5 2.5 0 0 1 9.5 7h22A2.5 2.5 0 0 1 34 9.5V36a5 5 0 0 0 5 5" {...line} />
          <rect x="12" y="13" width="9" height="8" rx="1" {...line} />
          <path d="M25 14h4M25 19h4" {...accent} />
          <path d="M12 26.5h17M12 31.5h17M12 36.5h11" {...line} />
        </>
      )}
    </svg>
  );
}

/**
 * The orbiting-smartphone artwork fills the section (phone on the end side,
 * opposite the text), with the message on the start side and four glass
 * service cards along the bottom. Where the cards don't all fit (small
 * screens) they become a swipeable row with arrows and dots.
 */
export function Services() {
  const tr = useTr();
  const reveal = useReveal<HTMLElement>(0.15);
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const items: { to: string; glyph: SvcGlyphName; title: T; body: T }[] = [
    { to: '/e-services', glyph: 'eservices', title: { ar: 'الخدمات الإلكترونية', en: 'Electronic Services' }, body: { ar: 'خدماتك أسهل وأسرع', en: 'Your services, simpler and faster' } },
    { to: '/support/complaint', glyph: 'support', title: { ar: 'الشكاوى والدعم', en: 'Complaints & Support' }, body: { ar: 'نحن هنا لخدمتكم', en: 'We are here to help' } },
    { to: '/availability', glyph: 'coverage', title: { ar: 'تغطية الشبكة', en: 'Network Coverage' }, body: { ar: 'شبكة أقوى.. لتبقى أقرب', en: 'A stronger network, keeping you closer' } },
    { to: '/news', glyph: 'news', title: { ar: 'أخبار الشركة', en: 'Company News' }, body: { ar: 'آخر الأخبار والمستجدات', en: 'The latest news and updates' } },
  ];

  // which card is in view while the row is swiped (small screens)
  useEffect(() => {
    const el = track.current;
    if (!el || !('IntersectionObserver' in window)) return;
    // several cards can be in view at once: the first of them is the current one
    const visible = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const k = Number((e.target as HTMLElement).dataset.k);
          if (e.isIntersecting) visible.add(k);
          else visible.delete(k);
        }
        if (visible.size) setActive(Math.min(...visible));
        setAtEnd(visible.has(el.children.length - 1));
      },
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll<HTMLElement>('.svc__item').forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const goTo = (k: number) => {
    const el = track.current;
    const target = el?.querySelectorAll<HTMLElement>('.svc__item')[Math.max(0, Math.min(items.length - 1, k))];
    if (!el || !target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
  };

  return (
    <section ref={reveal} className="svc" aria-labelledby="svc-title">
      {/* .svc__inner is not positioned: on wide screens the artwork fills the
          whole section; on small screens it becomes a band in the flow */}
      <div className="wrap svc__inner">
        <div className="svc__media" aria-hidden="true">
          <img className="svc__bg" src={servicesArt.src} alt="" width={1672} height={941} loading="lazy" decoding="async" />
          <svg className="svc__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="svc-wave-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
                <stop offset="0.45" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="0.8" stopColor="var(--orange-400)" stopOpacity="0.9" />
                <stop offset="1" stopColor="var(--orange-500)" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path d="M0 78C220 18 470 4 720 44s520 78 720 8" fill="none" stroke="url(#svc-wave-line)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <div className="svc__copy">
          <p className="svc__eyebrow">
            <span className="svc__eyebrow-line" aria-hidden="true" />
            {tr({ ar: 'خدماتنا', en: 'Our Services' })}
            <span className="svc__eyebrow-line" aria-hidden="true" />
          </p>
          <h2 id="svc-title" className="svc__title">
            {tr({ ar: 'أكثر من مجرد إنترنت', en: 'More Than Just Internet' })}
          </h2>
          <p className="svc__lede">
            {tr({ ar: 'مجموعة متكاملة من الخدمات تبقيك متصلاً، دائماً.', en: 'A complete range of services to keep you connected, always.' })}
          </p>
          <LLink to="/internet" className="svc__cta">
            <span>{tr({ ar: 'اكتشف خدماتنا', en: 'Explore our services' })}</span>
            <span className="svc__cta-icon" aria-hidden="true">
              <Icon name="arrow" size={20} />
            </span>
          </LLink>
        </div>

        <ul ref={track} role="list" className="svc__cards">
          {items.map((s, k) => (
            <li key={s.to} className="svc__item" data-k={k} style={{ ['--i' as string]: k }}>
              <LLink to={s.to} className="svc-card">
                <SvcGlyph name={s.glyph} />
                <span className="svc-card__title">{tr(s.title)}</span>
                <span className="svc-card__body">{tr(s.body)}</span>
                <span className="svc-card__go" aria-hidden="true">
                  <Icon name="arrow" size={18} />
                </span>
              </LLink>
            </li>
          ))}
        </ul>

        <div className="svc__ctrl" role="group" aria-label={tr({ ar: 'تصفح الخدمات', en: 'Browse services' })}>
          <button
            type="button"
            className="svc__nav svc__nav--prev"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label={tr({ ar: 'السابق', en: 'Previous' })}
          >
            <Icon name="arrow" size={20} />
          </button>
          <div className="svc__dots">
            {items.map((s, k) => (
              <button
                key={s.to}
                type="button"
                className="svc__dot"
                aria-current={k === active ? 'true' : undefined}
                aria-label={tr(s.title)}
                onClick={() => goTo(k)}
              />
            ))}
          </div>
          <button
            type="button"
            className="svc__nav"
            onClick={() => goTo(active + 1)}
            disabled={atEnd}
            aria-label={tr({ ar: 'التالي', en: 'Next' })}
          >
            <Icon name="arrow" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 5. Coverage */
