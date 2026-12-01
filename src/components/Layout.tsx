import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useParams, Navigate } from 'react-router-dom';
import { LocaleProvider, isLocale, DEFAULT_LOCALE, useTr } from '../i18n/locale';
import { Header } from './Header';
import { Footer } from './Footer';

function Shell() {
  const tr = useTr();
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // On route change: go to top (or the hash target) and move focus to <main>
  // so screen-reader and keyboard users land at the new content.
  useEffect(() => {
    const isFirst = first.current;
    first.current = false;
    if (hash) {
      // Pages are loaded on demand, so the target section may not exist yet
      // when the route changes: keep looking for it for a few seconds.
      const id = decodeURIComponent(hash.slice(1));
      let raf = 0;
      let settle = 0;
      const started = performance.now();
      const find = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'instant' });
          // the new page is still settling (images, fonts), which can push the
          // section down: line it up once more, unless the visitor has scrolled
          const landed = window.scrollY;
          settle = window.setTimeout(() => {
            if (Math.abs(window.scrollY - landed) < 4) el.scrollIntoView({ behavior: 'instant' });
          }, 700);
          return;
        }
        if (performance.now() - started < 4000) raf = requestAnimationFrame(find);
      };
      // a new page opens in place: no smooth scrolling (html has scroll-behavior: smooth)
      if (!isFirst) window.scrollTo({ top: 0, behavior: 'instant' });
      find();
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(settle);
      };
    }
    if (isFirst) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">
        {tr({ ar: 'انتقل إلى المحتوى', en: 'Skip to content' })}
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      {import.meta.env.VITE_PREVIEW === '1' && (
        <p className="preview-badge" role="note">
          {tr({ ar: 'نسخة تصميم تجريبية · ليست الموقع الرسمي', en: 'Design preview · not the official site' })}
        </p>
      )}
    </>
  );
}

/** /:lang/* — validates the locale segment and provides it to the tree. */
export function LocaleLayout() {
  const { lang } = useParams();
  const { pathname } = useLocation();
  if (!isLocale(lang)) return <Navigate to={`/${DEFAULT_LOCALE}${pathname}`} replace />;
  return (
    <LocaleProvider locale={lang}>
      <Shell />
    </LocaleProvider>
  );
}
