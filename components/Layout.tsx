'use client';

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useTr } from '@/i18n/locale';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * Site chrome: skip link, header, <main>, footer.
 *
 * On client-side navigation Next scrolls to the top (or to the #hash); this
 * moves keyboard / screen-reader focus to <main> so users land at the new
 * content instead of staying on the link they activated.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const tr = useTr();
  const pathname = usePathname();
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // A new page opens like a new screen: at the very top, with no scrolling
  // animation. Links set scroll={false}, so Next doesn't scroll on its own.
  // A #hash to a visible section jumps straight to it; a hash for a page tab
  // (hidden panel) is handled by <PageTabs>, which also opens at the top.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target && target.offsetParent !== null) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (!target) mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  // Same-page links to a section (#id) on pages without tabs: jump straight there.
  // <PageTabs> claims links to its own tabs first (it cancels the click).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (target && target.offsetParent !== null) requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {tr({ ar: 'انتقل إلى المحتوى', en: 'Skip to content' })}
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
      <Footer />
      {process.env.NEXT_PUBLIC_PREVIEW === '1' && (
        <p className="preview-badge" role="note">
          {tr({ ar: 'نسخة تصميم تجريبية · ليست الموقع الرسمي', en: 'Design preview · not the official site' })}
        </p>
      )}
    </>
  );
}
