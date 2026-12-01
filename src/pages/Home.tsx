import { Fragment, useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { LLink, useLocalePath, useTr, useLocale, type T } from '../i18n/locale';
import { ButtonLink, MoreLink, TextField, Button, JourneyLine } from '../components/ui';
import { Icon, type IconName } from '../components/Icon';
import { useScrollProgress, useReveal } from '../motion/hooks';
import { prefersReducedMotion } from '../motion/scroll';
import { CountUp } from '../motion/CountUp';
import { fibernetTiers, formatSpeed, type Tier } from '../content/catalog';
import { news, newsKinds, newsHref } from '../content/news';
import { newsImages } from '../content/newsImages';
import { contact } from '../content/site';
import { reelSlides } from '../content/campaignArt';
import { campaignCategories } from '../content/campaign';
import { isValidLandline } from '../services/integrations';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import heroImg from '../assets/web/hero-city-ribbon.webp';
import fibreHomeImg from '../assets/web/home-fibre.webp';
import logoMarkImg from '../assets/web/logo-mark.webp';
import servicesArt from '../assets/web/services-phone-orbit.webp';
import mobileImg from '../assets/mobile.jpg';
import './Home.css';

/**
 * Homepage, following the design reference's composition:
 *  1. Hero: dusk photograph with the light ribbon, headline, glass task dock
 *  2–3. Internet + packages: one composition over the house photograph, with
 *     the four FiberNet tiers as glass cards on its glass ring
 *  4. Services: "more than just internet" (ADSL, landline, business, e-services)
 *  5. Coverage: availability check by landline number
 *  6. Customer service: quick access to everyday tasks (dark panel)
 *  7. News carousel, the "Together we protect it" campaign
 *  8. Finale: first step + the four-step journey
 * All facts come from src/content (no invented prices or speeds).
 */
export default function Home() {
  useDocumentTitle({ ar: 'الإنترنت والهاتف الثابت', en: 'Internet and landline' });
  return (
    <div className="home">
      <Hero />
      <div className="home__light">
        <InternetPackages />
        <Services />
        <Coverage />
      </div>
      <CustomerService />
      <div className="home__light home__light--tail">
        <Latest />
        <Campaign />
      </div>
      <Finale />
    </div>
  );
}

/* ================================================================ 1. Hero */
const headline: { ar: string[][]; en: string[][] } = {
  // The last word of the last line carries the orange accent.
  ar: [['نصلك'], ['بغدٍ', 'أفضل']],
  en: [['Connecting'], ['A', 'Better', 'Tomorrow']],
};

/**
 * Hero campaign reel. Plays the campaign images as the hero backdrop, one
 * after another, then returns to the original hero photograph.
 *  - starts on Play, or by itself once the visitor has stayed on the hero
 *    for a few seconds (once per visit, never under reduced motion)
 *  - stops and hands back to the hero image when Play is pressed again or
 *    the visitor scrolls away
 *  - nothing is downloaded until it starts; each image is fetched and
 *    decoded before it is shown, and the next one is fetched meanwhile
 */
const REEL_STEP = 6500;
const REEL_IDLE = 4500;

function useHeroReel(heroRef: React.RefObject<HTMLElement | null>) {
  const n = reelSlides.length;
  const [index, setIndex] = useState(-1); // -1 = the hero photograph
  const [want, setWant] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState<Record<number, 'loading' | 'ready' | 'error'>>({});
  const begun = useRef(new Set<number>());
  const autoUsed = useRef(false);

  const request = useCallback((i: number) => {
    if (i < 0 || i >= n || begun.current.has(i)) return;
    begun.current.add(i);
    setLoaded((l) => ({ ...l, [i]: 'loading' }));
    const { art } = reelSlides[i];
    const img = new Image();
    if (art.srcSet) {
      img.sizes = '100vw';
      img.srcset = art.srcSet;
    }
    img.src = art.src;
    img.onload = () =>
      (img.decode ? img.decode() : Promise.resolve())
        .catch(() => undefined)
        .finally(() => setLoaded((l) => ({ ...l, [i]: 'ready' })));
    img.onerror = () => setLoaded((l) => ({ ...l, [i]: 'error' }));
  }, [n]);

  const stop = useCallback(() => {
    setPlaying(false);
    setWant(null);
    setIndex(-1);
  }, []);

  const play = useCallback(() => {
    if (!n) return;
    autoUsed.current = true;
    setPlaying(true);
    setWant(0);
    request(0);
  }, [n, request]);

  // show the wanted slide once its image is ready (skip one that failed)
  useEffect(() => {
    if (!playing || want === null) return;
    if (want >= n) return stop();
    request(want);
    const state = loaded[want];
    if (state === 'ready') {
      setIndex(want);
      setWant(null);
      request(want + 1);
    } else if (state === 'error') {
      setWant(want + 1);
    }
  }, [playing, want, loaded, n, request, stop]);

  // hold each slide, then move on; after the last, back to the hero image
  useEffect(() => {
    if (!playing || index < 0 || want !== null) return;
    const t = window.setTimeout(() => setWant(index + 1), REEL_STEP);
    return () => clearTimeout(t);
  }, [playing, index, want]);

  // auto-start after a short stay on the hero; scrolling away hands back
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !n || !('IntersectionObserver' in window)) return;
    let idle = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        clearTimeout(idle);
        if (e.intersectionRatio >= 0.6) {
          if (!autoUsed.current && !prefersReducedMotion()) idle = window.setTimeout(play, REEL_IDLE);
        } else {
          stop();
        }
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(idle);
    };
  }, [heroRef, n, play, stop]);

  return { index, playing, loaded, play, stop };
}

function Hero() {
  const tr = useTr();
  const locale = useLocale();
  const ref = useScrollProgress<HTMLElement>('view', undefined, true);
  const lines = headline[locale];
  const lastLine = lines.length - 1;
  let n = 0;
  const reel = useHeroReel(ref);
  const slide = reel.index >= 0 ? reelSlides[reel.index] : null;

  const dock: { to: string; icon: IconName; label: T }[] = [
    { to: '/internet', icon: 'wifi', label: { ar: 'خدمات الإنترنت', en: 'Internet services' } },
    { to: '/fixed-line', icon: 'phone', label: { ar: 'الهاتف الثابت', en: 'Landline' } },
    { to: '/internet/compare', icon: 'signal', label: { ar: 'الباقات', en: 'Packages' } },
    { to: '/e-services#pay', icon: 'card', label: { ar: 'تسديد الفاتورة', en: 'Bill payment' } },
    { to: '/support', icon: 'headset', label: { ar: 'خدمة الزبائن', en: 'Customer service' } },
    { to: '/availability', icon: 'pin', label: { ar: 'تحقق من التغطية', en: 'Check coverage' } },
  ];

  return (
    <section ref={ref} className="hh" data-tone="dark" aria-labelledby="hero-title">
      <div className="hh__media" aria-hidden="true">
        <img className="hh__img" src={heroImg} alt="" width={1331} height={784} fetchPriority="high" decoding="async" />
        {/* Campaign reel: the four campaign images cross-fade over the hero
            photograph, then hand back to it. Images load one ahead. */}
        <div className="hh__reel">
          {reelSlides.map((sl, i) =>
            reel.loaded[i] === 'ready' ? (
              sl.layout === 'brand' ? (
                <div key={sl.id} className="hh__frame hh__frame--brand" data-on={i === reel.index || undefined}>
                  <img src={sl.art.src} alt="" width={1331} height={784} decoding="async" />
                </div>
              ) : (
                <img
                  key={sl.id}
                  className="hh__frame"
                  data-on={i === reel.index || undefined}
                  src={sl.art.src}
                  srcSet={sl.art.srcSet}
                  sizes={sl.art.srcSet ? '100vw' : undefined}
                  alt=""
                  width={1376}
                  height={768}
                  decoding="async"
                  style={{ objectPosition: sl.focus }}
                />
              )
            ) : null,
          )}
        </div>
      </div>
      <div className="hh__scrim" aria-hidden="true" />

      <div className="wrap hh__inner">
        <div className="hh__copy">
          <div className="hh__swap" data-slide={slide ? 'on' : undefined}>
          <div className="hh__base" aria-hidden={slide ? true : undefined}>
          <h1 id="hero-title" className="hh__title" aria-label={lines.map((l) => l.join(' ')).join(' ')}>
            {lines.map((words, li) => (
              <span key={li} className="hh__line" aria-hidden="true">
                {words.map((w, wi) => {
                  const accent = li === lastLine && wi === words.length - 1;
                  const i = n++;
                  return (
                    <Fragment key={wi}>
                      <span className="hh__w" style={{ ['--i' as string]: i }}>
                        <span className={accent ? 'hh__in hh__accent' : 'hh__in'}>{w}</span>
                      </span>
                      {wi < words.length - 1 ? ' ' : null}
                    </Fragment>
                  );
                })}
              </span>
            ))}
          </h1>
          <p className="hh__lede">
            {tr({ ar: 'مع السورية للاتصالات…', en: 'With Syrian Telecom…' })}
            <br />
            {tr({ ar: 'نقرّبك ممّا يهمّك.', en: 'we bring you closer to what matters.' })}
          </p>
          </div>
          {/* while the reel plays, each campaign image brings its own real
              content (content/campaign.ts) into the headline's place */}
          {slide ? (
            <div className="hh__cap" key={slide.id} role="group" aria-roledescription={tr({ ar: 'شريحة', en: 'slide' })}>
              <p className="hh__cap-cat">
                <span className="hh__cap-line" aria-hidden="true" />
                {tr(campaignCategories[slide.category])}
                <span className="hh__cap-count num" aria-hidden="true">
                  <span>{String(reel.index + 1).padStart(2, '0')}</span>
                  <span>/</span>
                  <span>{String(reelSlides.length).padStart(2, '0')}</span>
                </span>
              </p>
              <p className="hh__cap-title">{tr(slide.title)}</p>
              <p className="hh__cap-body">{tr(slide.body)}</p>
              {slide.cta ? (
                slide.cta.to ? (
                  <LLink to={slide.cta.to} className="btn btn--primary hh__cap-cta">
                    <span>{tr(slide.cta.label)}</span>
                    <Icon name="arrow" size={16} className="btn__arrow" />
                  </LLink>
                ) : (
                  <a href={`tel:${slide.cta.tel}`} className="btn btn--primary hh__cap-cta">
                    <Icon name="phone" size={16} />
                    <span>{tr(slide.cta.label)}</span>
                  </a>
                )
              ) : null}
            </div>
          ) : null}
          </div>
          <div className="hh__ctas">
            <LLink to="/availability" className="hh__round">
              <span className="hh__round-icon">
                <Icon name="signal" size={20} />
              </span>
              <span>{tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}</span>
            </LLink>
            <button
              type="button"
              className="hh__round hh__play"
              onClick={reel.playing ? reel.stop : reel.play}
              aria-pressed={reel.playing}
            >
              <span className="hh__round-icon hh__play-icon">
                <Icon name={reel.playing ? 'pause' : 'play'} size={20} />
              </span>
              <span>{reel.playing ? tr({ ar: 'إيقاف', en: 'Pause' }) : tr({ ar: 'شاهد حملاتنا', en: 'Watch our campaigns' })}</span>
            </button>
          </div>
        </div>

        <a className="hh__cue" href="#explore" aria-hidden="true" tabIndex={-1}>
          <span className="hh__mouse" />
          <span>{tr({ ar: 'مرّر للاستكشاف', en: 'Scroll to explore' })}</span>
        </a>

        <nav className="hh__dock" aria-label={tr({ ar: 'وصول سريع', en: 'Quick access' })}>
          <ul role="list">
            {dock.map((d, k) => (
              <li key={d.to} style={{ ['--i' as string]: k }}>
                <LLink to={d.to} className="hh__dock-item">
                  <Icon name={d.icon} size={26} />
                  <span>{tr(d.label)}</span>
                </LLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/* ================================================================ 2–3. Internet + packages */
/**
 * One composition over src/assets/internt-servise.jpg, matching the design:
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

function InternetPackages() {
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
          <img className="ip__img" src={fibreHomeImg} alt="" width={1352} height={784} loading="lazy" decoding="async" />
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
                <img src={logoMarkImg} alt={tr({ ar: 'السورية للاتصالات', en: 'Syrian Telecom' })} width={310} height={327} decoding="async" />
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
  const list = useRef<HTMLUListElement>(null);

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
      <ul
        ref={list}
        role="list"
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
            <li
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
            </li>
          );
        })}
      </ul>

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
function Services() {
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
          <img className="svc__bg" src={servicesArt} alt="" width={1672} height={941} loading="lazy" decoding="async" />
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
function Coverage() {
  const tr = useTr();
  const navigate = useNavigate();
  const lp = useLocalePath();
  const reveal = useReveal<HTMLDivElement>(0.2);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string>();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidLandline(phone)) {
      setError(tr({ ar: 'أدخل رقم الهاتف الثابت مع رمز المحافظة، مثل 011 1234567.', en: 'Enter your landline number with the area code, e.g. 011 1234567.' }));
      return;
    }
    navigate(`${lp('/availability')}?phone=${encodeURIComponent(phone)}`);
  };

  return (
    <section className="hm-sec cov" aria-labelledby="cov-title">
      <div ref={reveal} className="wrap">
        <div className="cov__card reveal-up">
          <div className="cov__copy">
            <p className="eyebrow">{tr({ ar: 'تحقق من التغطية', en: 'Check coverage' })}</p>
            <h2 id="cov-title" className="hm-title hm-title--sm">
              {tr({ ar: 'هل تصل خدماتنا إلى منطقتك؟', en: 'See if we’re in your area' })}
            </h2>
            <p className="hm-lede">
              {tr({ ar: 'أدخل رقم خطك الثابت لترى الخدمات والباقات المتاحة لك.', en: 'Enter your landline number to see the services and packages you can get.' })}
            </p>
            <form className="cov__form" onSubmit={onSubmit} noValidate>
              <TextField
                label={tr({ ar: 'رقم الهاتف الثابت', en: 'Landline number' })}
                inputMode="tel"
                autoComplete="tel"
                placeholder="011 1234567"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError(undefined);
                }}
                error={error}
              />
              <Button type="submit" icon="search">
                {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
              </Button>
            </form>
            <p className="cov__alt">
              {tr({ ar: 'لا يوجد لديك خط ثابت؟', en: 'No landline?' })} <LLink to="/availability?by=area">{tr({ ar: 'تحقق حسب المنطقة', en: 'Check by area' })}</LLink>
            </p>
          </div>
          <div className="cov__art" aria-hidden="true">
            <span className="cov__ring" />
            <span className="cov__ring" style={{ ['--d' as string]: '1s' }} />
            <span className="cov__ring" style={{ ['--d' as string]: '2s' }} />
            <svg className="cov__pin" viewBox="0 0 64 84">
              <defs>
                <linearGradient id="cov-pin" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2F63D6" />
                  <stop offset="1" stopColor="#0B1F4D" />
                </linearGradient>
              </defs>
              <path d="M32 82S4 50 4 30a28 28 0 0 1 56 0c0 20-28 52-28 52Z" fill="url(#cov-pin)" />
              <circle cx="32" cy="30" r="11" fill="#F29111" />
              <path d="M14 18a22 22 0 0 1 14-10" stroke="rgb(255 255 255 / 0.5)" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 6. Customer service */
function CustomerService() {
  const tr = useTr();
  const reveal = useReveal<HTMLDivElement>(0.15);
  const art = useScrollProgress<HTMLDivElement>('view', undefined, true);
  const tasks: { to: string; icon: IconName; label: T }[] = [
    { to: '/e-services#pay', icon: 'card', label: { ar: 'تسديد الفاتورة', en: 'Pay your bill' } },
    { to: '/e-services/bill', icon: 'bill', label: { ar: 'الاستعلام عن الفاتورة', en: 'Check your bill' } },
    { to: '/support/track', icon: 'track', label: { ar: 'تابع طلبك', en: 'Track your request' } },
    { to: '/support/complaint', icon: 'wrench', label: { ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' } },
    { to: '/support/centers', icon: 'pin', label: { ar: 'مراكز خدمات الزبائن', en: 'Service centres' } },
    { to: '/support/faq', icon: 'question', label: { ar: 'أسئلة شائعة', en: 'FAQs' } },
  ];
  return (
    <section className="cs" data-tone="dark" aria-labelledby="cs-title">
      <div className="wrap">
        <div className="cs__card">
          {/* the phone photograph, fading into the navy card on the end side */}
          <div ref={art} className="cs__photo" aria-hidden="true">
            <img src={mobileImg} alt="" width={1645} height={640} loading="lazy" decoding="async" />
          </div>
          {/* glass rim along the card's curved edge */}
          <svg className="cs__rim" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="cs-rim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="0.55" stopColor="#DCE7FF" stopOpacity="0.55" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path d="M 0 96 C 30 94, 62 91, 92 86 Q 100 84.5 100 77 V 6" fill="none" stroke="url(#cs-rim)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>

          <div ref={reveal} className="cs__content">
            <p className="eyebrow cs__eyebrow reveal-up">{tr({ ar: 'خدمة الزبائن', en: 'Customer service' })}</p>
            <h2 id="cs-title" className="cs__title reveal-up" style={{ ['--i' as string]: 1 }}>
              {tr({ ar: 'وصول سريع إلى خدماتك', en: 'Quick access to your services' })}
            </h2>
            <p className="cs__lede reveal-up" style={{ ['--i' as string]: 2 }}>
              {tr({ ar: 'تابع فاتورتك وطلباتك واحصل على المساعدة بسهولة.', en: 'Follow your bill and requests, and get help with ease.' })}
            </p>
            <ul role="list" className="cs__tasks">
              {tasks.map((t, k) => (
                <li key={t.to} className="reveal-up" style={{ ['--i' as string]: k + 3 }}>
                  <LLink to={t.to} className="cs-task">
                    <span className="cs-task__icon" aria-hidden="true">
                      <Icon name={t.icon} size={23} />
                    </span>
                    <span className="cs-task__label">{tr(t.label)}</span>
                  </LLink>
                </li>
              ))}
            </ul>
            <div className="cs__actions reveal-up" style={{ ['--i' as string]: 9 }}>
              <LLink to="/citizen-centre" className="cs__go">
                <span>{tr({ ar: 'اذهب إلى الخدمات', en: 'Go to services' })}</span>
                <span className="cs__go-icon" aria-hidden="true">
                  <Icon name="arrow" size={20} />
                </span>
              </LLink>
              <a className="cs__call" href={`tel:${contact.hotline}`}>
                <Icon name="phone" size={20} />
                <span className="num">{contact.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 7. News + campaign */
// Syrian Telecom's own images, card-sized (src/assets/web/news)
function Latest() {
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

function Campaign() {
  const tr = useTr();
  const reveal = useReveal<HTMLElement>(0.4);
  return (
    <section ref={reveal} className="hm-sec camp" aria-labelledby="camp-title">
      <div className="wrap">
        <div className="camp__card reveal-up">
          <span className="camp__icon" aria-hidden="true">
            <Icon name="shield" size={30} />
          </span>
          <div className="camp__copy">
            <h2 id="camp-title" className="camp__title">
              {tr({ ar: 'معاً نحميها', en: 'Together we protect it' })}
            </h2>
            <p>
              {tr({
                ar: 'شبكة الاتصالات ملك للجميع. إن لاحظت تعدياً على الشبكة أو محاولة احتيال باسم السورية للاتصالات، أبلغنا على 199.',
                en: 'The telecom network belongs to everyone. If you notice tampering with the network, or fraud using Syrian Telecom’s name, tell us on 199.',
              })}
            </p>
          </div>
          <a className="btn btn--ghost" href={`tel:${contact.hotline}`}>
            <Icon name="phone" size={18} />
            <span>
              {tr({ ar: 'أبلغ على', en: 'Report on' })} <span className="num">{contact.hotline}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 8. Finale */
function Finale() {
  const tr = useTr();
  const reveal = useReveal<HTMLDivElement>(0.25);
  const glow = useScrollProgress<HTMLElement>('view', undefined, true);
  return (
    <section ref={glow} className="fin" data-tone="dark" aria-labelledby="fin-title">
      <span className="fin__globe" aria-hidden="true" />
      <div ref={reveal} className="wrap fin__inner">
        <div className="fin__head">
          <h2 id="fin-title" className="hm-title reveal-up">
            {tr({ ar: 'معاً من أجل', en: 'Together for a' })}
            <br />
            {tr({ ar: 'سورية أكثر اتصالاً', en: 'More Connected Syria' })}
          </h2>
          <p className="hm-lede reveal-up" style={{ ['--i' as string]: 1 }}>
            {tr({ ar: 'خطوتك الأولى: تحقق مما يصل إلى بيتك.', en: 'Your first step: see what reaches your home.' })}
          </p>
          <div className="hm-actions reveal-up" style={{ ['--i' as string]: 2 }}>
            <ButtonLink to="/availability" arrow>
              {tr({ ar: 'ابدأ الآن', en: 'Get started' })}
            </ButtonLink>
            <a className="btn btn--on-dark" href={`tel:${contact.hotline}`}>
              <Icon name="phone" size={18} />
              <span>
                {tr({ ar: 'اتصل بـ', en: 'Call' })} <span className="num">{contact.hotline}</span>
              </span>
            </a>
          </div>
        </div>
        <div className="fin__journey reveal-up" style={{ ['--i' as string]: 3 }}>
          <JourneyLine
            tone="dark"
            layout="row"
            steps={[
              { title: { ar: 'تحقق من التوفر', en: 'Check availability' }, body: { ar: 'برقم هاتفك الثابت أو بمنطقتك.', en: 'With your landline number or your area.' } },
              { title: { ar: 'اختر باقتك', en: 'Choose a package' }, body: { ar: 'قارن ما هو متاح لك.', en: 'Compare what’s available to you.' } },
              { title: { ar: 'قدّم طلبك', en: 'Apply' }, body: { ar: 'في مركز خدمة الزبائن أو عبر 199.', en: 'At a service centre or by calling 199.' } },
              { title: { ar: 'التركيب والتفعيل', en: 'Installation and activation' }, body: { ar: 'احتفظ برقم طلبك لمتابعته.', en: 'Keep your request number to follow it up.' } },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
