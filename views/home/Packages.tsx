'use client';

import type React from 'react';
import { useRef, useState } from 'react';
import { LLink, useTr, useLocale, type T } from '@/i18n/locale';
import { ButtonLink } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { useScrollProgress, useReveal } from '@/motion/hooks';
import { CountUp } from '@/motion/CountUp';
import { fibernetTiers, formatSpeed, type Tier } from '@/content/catalog';
import fibreHomeImg from '@/assets/web/home-fibre.webp';
import logoMarkImg from '@/assets/web/logo-mark.webp';

/**
 * One composition over assets/internt-servise.jpg, matching the design:
 * the house and light trail top-end, a three-up package carousel on the glass
 * ring bottom-start (opens on VIP · Premium · VIP+, Lite one swipe away).
 * No prices (not published); a speed only where confirmed (Premium, 100 Mbps).
 *
 * Motion: title lines rise through a mask, light pulses travel the road a
 * couple of times then rest, cards rise in then float, the centre card's rim
 * breathes, speeds count up, the badge glides in. Off under reduced motion.
 */
const ring: Tier['slug'][] = ['vip', 'premium', 'vip-plus', 'lite'];

/** Light-trail curves, in the photograph's own 1352×784 coordinates. */
const trail = [
  'M 700 222 C 600 222, 518 234, 524 264 C 530 292, 600 290, 680 306 C 820 335, 960 368, 1080 400 C 1180 425, 1270 450, 1360 472',
  'M 690 238 C 612 240, 546 250, 549 272 C 553 298, 622 304, 692 321 C 832 351, 966 387, 1086 419 C 1186 445, 1272 469, 1360 493',
];

function SpeedFigure({ speed, className, delay }: { speed: string; className?: string; delay?: number }) {
  // "100 Mbps" → animated big "100" + small unit, like the design's "$35 /month"
  const [num, ...unit] = speed.split(' ');
  return (
    <bdi className={className}>
      <CountUp value={num} delay={delay} className="speed__num" /> <small>{unit.join(' ')}</small>
    </bdi>
  );
}

export function InternetPackages() {
  const tr = useTr();
  const locale = useLocale();
  const reveal = useReveal<HTMLDivElement>(0.15);
  const media = useScrollProgress<HTMLDivElement>('view', undefined, true);
  const premium = fibernetTiers.find((t) => t.slug === 'premium')!;
  const topSpeed = formatSpeed(premium, locale);

  const lines = (a: T, b: T) => (
    <>
      <span className="ip-line"><span className="ip-line__in">{tr(a)}</span></span>
      <span className="ip-line"><span className="ip-line__in">{tr(b)}</span></span>
    </>
  );

  return (
    <section id="explore" className="ip" aria-labelledby="ip-title">
      <div ref={reveal} className="ip__canvas">
        <div ref={media} className="ip__media">
          <img className="ip__img" src={fibreHomeImg.src} alt="" width={1352} height={784} loading="lazy" decoding="async" />
          <svg className="ip__trail" viewBox="0 0 1352 784" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <filter id="ip-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>
            {trail.map((d, k) => (
              <g key={k} style={{ ['--k' as string]: k }}>
                <path d={d} pathLength={1000} className="ip__pulse ip__pulse--glow" filter="url(#ip-glow)" />
                <path d={d} pathLength={1000} className="ip__pulse" />
                <path d={d} pathLength={1000} className="ip__pulse ip__pulse--late" />
              </g>
            ))}
          </svg>
          <span className="ip__haze" aria-hidden="true" />
          {topSpeed && (
            <div className="ip__badge">
              <span className="ip__badge-mark">
                <img src={logoMarkImg.src} alt={tr({ ar: 'السورية للاتصالات', en: 'Syrian Telecom' })} width={310} height={327} decoding="async" />
              </span>
              <span className="ip__badge-text">
                <span>{tr({ ar: 'حتى', en: 'Up to' })}</span>
                <SpeedFigure speed={topSpeed} className="ip__badge-speed" delay={1300} />
              </span>
            </div>
          )}
        </div>

        <div className="wrap ip__layer">
          <div className="ip__intro">
            <p className="eyebrow reveal-up">{tr({ ar: 'خدمات الإنترنت', en: 'Internet services' })}</p>
            <h2 id="ip-title" className="hm-title ip-title">
              {lines({ ar: 'أسرع. أذكى.', en: 'Faster. Smarter.' }, { ar: 'أكثر اتصالاً.', en: 'More Connected.' })}
            </h2>
            <p className="hm-lede reveal-up" style={{ ['--i' as string]: 3 }}>
              {tr({
                ar: 'إنترنت عالي السرعة عبر حلول فايبر نت للألياف الضوئية.',
                en: 'Experience high-speed internet with our FiberNet fibre solutions.',
              })}
            </p>
            <div className="hm-actions reveal-up" style={{ ['--i' as string]: 4 }}>
              <ButtonLink to="/internet/fibernet" arrow>
                {tr({ ar: 'اعرف المزيد', en: 'Learn more' })}
              </ButtonLink>
            </div>
          </div>

          <div className="ip__pk">
            <p className="eyebrow reveal-up" style={{ ['--i' as string]: 4 }}>{tr({ ar: 'باقاتنا', en: 'Our packages' })}</p>
            <h2 className="hm-title hm-title--sm ip-title ip-title--late">
              {lines({ ar: 'باقات مرنة', en: 'Flexible plans' }, { ar: 'لكل احتياج', en: 'for every need' })}
            </h2>
            <p className="hm-lede reveal-up" style={{ ['--i' as string]: 7 }}>
              {tr({
                ar: 'اختر الباقة التي تناسب أسلوب حياتك وابقَ متصلاً دون عناء.',
                en: 'Choose the package that fits your lifestyle and stay connected without stress.',
              })}
            </p>
            <div className="hm-actions reveal-up" style={{ ['--i' as string]: 8 }}>
              <ButtonLink to="/internet/compare" arrow>
                {tr({ ar: 'عرض الباقات', en: 'View packages' })}
              </ButtonLink>
            </div>
          </div>

          <PackageCarousel />
        </div>
      </div>
    </section>
  );
}

/**
 * Three-up package carousel (design: small · large centre · small).
 * Swipe or drag, arrow buttons, dots, keyboard arrows, or a click on a side
 * card bring a package to the centre; clicking the centre card opens it.
 * Loops through all four packages. Positions are pure CSS (data-pos), so
 * every move is a transition and RTL mirrors through logical properties.
 */
function PackageCarousel() {
  const tr = useTr();
  const locale = useLocale();
  const rtl = locale === 'ar';
  const tiers = ring.map((slug) => fibernetTiers.find((t) => t.slug === slug)!);
  const n = tiers.length;
  const [active, setActive] = useState(1); // Premium in the centre
  const drag = useRef<{ x: number; dx: number; id: number } | null>(null);
  const moved = useRef(false);
  const list = useRef<HTMLDivElement>(null);

  const go = (step: number) => setActive((a) => (a + step + n) % n);
  const posOf = (i: number) => {
    const off = (i - active + n) % n;
    return off === 0 ? 'center' : off === 1 ? 'next' : off === n - 1 ? 'prev' : 'away';
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { x: e.clientX, dx: 0, id: e.pointerId };
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.x;
    if (Math.abs(d.dx) > 6) moved.current = true;
    list.current?.style.setProperty('--drag', `${Math.max(-80, Math.min(80, d.dx * 0.35))}px`);
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    list.current?.style.setProperty('--drag', '0px');
    if (!d || Math.abs(d.dx) < 40) return;
    // swiping toward the start side brings the next card in (mirrored in RTL)
    go((d.dx < 0) !== rtl ? 1 : -1);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    go((e.key === 'ArrowRight') !== rtl ? 1 : -1);
  };

  return (
    <div className="ip__carousel" role="region" aria-roledescription={tr({ ar: 'شريط عرض', en: 'carousel' })} aria-label={tr({ ar: 'باقات فايبر نت', en: 'FiberNet packages' })} onKeyDown={onKeyDown}>
      {/* WAI-ARIA carousel: a plain container of role="group" slides (a list may not contain groups) */}
      <div
        ref={list}
        className="ip__cards"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={(e) => {
          if (moved.current) {
            e.preventDefault();
            e.stopPropagation();
            moved.current = false;
          }
        }}
      >
        {tiers.map((t, i) => {
          const pos = posOf(i);
          const speed = formatSpeed(t, locale);
          const visible = pos !== 'away';
          return (
            <div
              key={t.slug}
              className="ip__card"
              data-pos={pos}
              style={{ ['--i' as string]: pos === 'center' ? 0 : pos === 'prev' ? 1 : 2 }}
              role="group"
              aria-roledescription={tr({ ar: 'شريحة', en: 'slide' })}
              aria-label={`${i + 1} / ${n}`}
              aria-hidden={visible ? undefined : true}
            >
              <LLink
                to={`/internet/fibernet/${t.slug}`}
                className="pk-card"
                tabIndex={visible ? undefined : -1}
                draggable={false}
                onClick={(e) => {
                  // a side card comes to the centre first; the centre card opens
                  if (pos !== 'center') {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              >
                {t.slug === 'premium' && <span className="pk-card__flag">{tr({ ar: 'الأسرع', en: 'Fastest' })}</span>}
                <span className="pk-card__name">
                  <bdi>{t.name}</bdi>
                  <span>{tr({ ar: 'فايبر نت', en: 'FiberNet' })}</span>
                </span>
                <span className="pk-card__label">{speed ? tr({ ar: 'سرعة تصل إلى', en: 'Speeds up to' }) : tr({ ar: 'مناسبة لـ', en: 'Best for' })}</span>
                <span className="pk-card__foot">
                  {speed ? <SpeedFigure speed={speed} className="pk-card__price" delay={850} /> : <span className="pk-card__value">{tr(t.bestFor)}</span>}
                  <span className="pk-card__go" aria-hidden="true">
                    <Icon name="arrow" size={16} />
                  </span>
                </span>
              </LLink>
            </div>
          );
        })}
      </div>

      <div className="ip__nav">
        <button type="button" className="ip__arrow ip__arrow--prev" onClick={() => go(-1)} aria-label={tr({ ar: 'الباقة السابقة', en: 'Previous package' })}>
          <Icon name="arrow" size={16} />
        </button>
        <div className="ip__dots">
          {tiers.map((t, i) => (
            <button
              key={t.slug}
              type="button"
              className="ip__dot"
              aria-current={i === active ? 'true' : undefined}
              aria-label={t.name}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
        <button type="button" className="ip__arrow" onClick={() => go(1)} aria-label={tr({ ar: 'الباقة التالية', en: 'Next package' })}>
          <Icon name="arrow" size={16} />
        </button>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {tiers[active].name}
      </p>
    </div>
  );
}

/* ================================================================ 4. Services */
