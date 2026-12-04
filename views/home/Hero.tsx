'use client';

import type React from 'react';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { LLink, useTr, useLocale, type T } from '@/i18n/locale';
import { Icon, type IconName } from '@/components/Icon';
import { useScrollProgress } from '@/motion/hooks';
import { prefersReducedMotion } from '@/motion/scroll';
import { reelSlides } from '@/content/campaignArt';
import { campaignCategories } from '@/content/campaign';
import heroImg from '@/assets/web/hero-city-ribbon.webp';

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

  // show the wanted slide once its image is ready (skip one that failed).
  // A small state machine stepping on async image loads; each step settles in one pass.
  useEffect(() => {
    if (!playing || want === null) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- end of reel: reset is the intended transition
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

export function Hero() {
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
        <img className="hh__img" src={heroImg.src} alt="" width={1331} height={784} fetchPriority="high" decoding="async" />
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
