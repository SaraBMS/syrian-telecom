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
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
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
