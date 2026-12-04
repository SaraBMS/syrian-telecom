'use client';

import { useEffect, useRef, useState } from 'react';
import { LLink, useTr } from '@/i18n/locale';
import { MoreLink } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { useReveal } from '@/motion/hooks';
import { prefersReducedMotion } from '@/motion/scroll';
import { news, newsKinds, newsHref } from '@/content/news';
import { newsImages } from '@/content/newsImages';

// Syrian Telecom's own images, card-sized (assets/web/news)
export function Latest() {
  const tr = useTr();
  const reveal = useReveal<HTMLDivElement>(0.15);
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0); // the first card in view
  const [atEnd, setAtEnd] = useState(false); // the last card is in view
  // real news and announcements from the official site, each with its image
  const items = news.filter((n) => n.image);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const first = el.firstElementChild as HTMLElement | null;
        if (!first) return;
        const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0');
        // RTL scrollLeft is negative in modern engines; the distance is what matters.
        setActive(Math.min(items.length - 1, Math.round(Math.abs(el.scrollLeft) / step)));
        setAtEnd(Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 4);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items.length]);

  const go = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    // Scroll only the row, sideways, so the card's start edge meets the row's
    // start edge (right in Arabic, left in English). scrollBy never moves the
    // page itself, which scrollIntoView can do in some Safari versions.
    const row = el.getBoundingClientRect();
    const box = card.getBoundingClientRect();
    const rtl = getComputedStyle(el).direction === 'rtl';
    const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0;
    const delta = rtl ? box.right - (row.right - pad) : box.left - (row.left + pad);
    el.scrollBy({ left: delta, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section className="hm-sec nw" aria-labelledby="nw-title">
      <div ref={reveal} className="wrap nw__grid">
        <div className="nw__intro">
          <p className="eyebrow reveal-up">{tr({ ar: 'آخر الأخبار', en: 'Latest news' })}</p>
          <h2 id="nw-title" className="hm-title reveal-up" style={{ ['--i' as string]: 1 }}>
            {tr({ ar: 'ابقَ على اطلاع', en: 'Stay informed' })}
            <span className="hm-title__sub">{tr({ ar: 'بآخر المستجدات', en: 'with the latest updates' })}</span>
          </h2>
          <p className="hm-lede reveal-up" style={{ ['--i' as string]: 2 }}>
            {tr({ ar: 'أخبار خدماتنا وإعلاناتنا، وأين تتابع كل منها.', en: 'News and announcements about our services, and where to act on each.' })}
          </p>
          <div className="nw__controls reveal-up" style={{ ['--i' as string]: 3 }}>
            <MoreLink to="/news">{tr({ ar: 'كل الأخبار', en: 'View all news' })}</MoreLink>
            <div className="nw__arrows">
              <button type="button" className="nw__arrow nw__arrow--prev" onClick={() => go(Math.max(0, active - 1))} disabled={active === 0} aria-label={tr({ ar: 'السابق', en: 'Previous' })}>
                <Icon name="arrow" size={18} />
              </button>
              <button type="button" className="nw__arrow" onClick={() => go(Math.min(items.length - 1, active + 1))} disabled={atEnd} aria-label={tr({ ar: 'التالي', en: 'Next' })}>
                <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="nw__rail reveal-up" style={{ ['--i' as string]: 2 }}>
          <ul ref={track} role="list" className="nw__track" aria-label={tr({ ar: 'الأخبار والإعلانات', en: 'News and announcements' })}>
            {items.map((n) => (
              <li key={n.id}>
                <LLink to={newsHref(n)} className="nw-card">
                  <span className="nw-card__art" aria-hidden="true" data-img={n.image}>
                    <img src={newsImages[n.image!]} alt="" loading="lazy" decoding="async" width={800} height={450} />
                  </span>
                  <span className="nw-card__chip">
                    {n.date ? <time dateTime={n.date} className="num">{n.date.split('-').reverse().join('/')}</time> : tr(newsKinds[n.kind])}
                  </span>
                  <span className="nw-card__body">
                    <span className="nw-card__title">{tr(n.title)}</span>
                    {n.summary && <span className="nw-card__summary">{tr(n.summary)}</span>}
                    <span className="nw-card__action">
                      {tr(n.action)}
                      <Icon name="chevron" size={14} />
                    </span>
                  </span>
                </LLink>
              </li>
            ))}
          </ul>
          <div className="nw__dots" aria-hidden="true">
            {items.map((n, k) => (
              <span key={n.id} className={k === active ? 'is-on' : ''} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
