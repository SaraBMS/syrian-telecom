'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LLink, useAlternatePath, useTr } from '@/i18n/locale';
import { primaryNav, secondaryNav, contact } from '@/content/site';
import { Icon } from './Icon';
import { Logo } from './Logo';
import './Header.css';

export function Header() {
  const tr = useTr();
  const pathname = usePathname() ?? '/';
  const alt = useAlternatePath();
  const [open, setOpen] = useState<string | null>(null); // desktop panel
  const [sheet, setSheet] = useState(false); // mobile sheet
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const sheetBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Close everything on navigation (adjusting state during render, not in an effect)
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(null);
    setSheet(false);
  }

  useEffect(() => {
    // The capsule is always light (the official logo needs a light surface);
    // scrolling only firms up its glass and shadow.
    let raf = 0;
    const measure = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (sheet) {
        setSheet(false);
        sheetBtnRef.current?.focus();
      }
      setOpen(null);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [sheet]);

  useEffect(() => {
    document.body.style.overflow = sheet ? 'hidden' : '';
    // closing the menu resets it: every group folds back to the main list
    if (!sheet) {
      sheetRef.current?.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
      sheetRef.current?.scrollTo({ top: 0 });
    }
  }, [sheet]);

  // Tapping a link in a menu closes it at once, before the next page loads
  // (and also for links to a tab on the page you're already on).
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as Element).closest('a')) {
      setOpen(null);
      setSheet(false);
    }
  };

  const solid = scrolled || open !== null || sheet;
  const isActive = (to: string) => pathname.replace(/^\/(ar|en)/, '').startsWith(to);

  return (
    <header className={`site-header ${solid ? 'site-header--solid' : ''}`}>
      <div className="site-header__frame">
      <div className="site-header__bar" ref={navRef} onClick={closeOnLink}>
        <LLink to="/" className="site-header__logo" aria-label={tr({ ar: 'السورية للاتصالات — الرئيسية', en: 'Syrian Telecom — home' })}>
          <Logo />
        </LLink>

        <nav className="site-nav" aria-label={tr({ ar: 'القائمة الرئيسية', en: 'Main menu' })}>
          <ul role="list" className="site-nav__list">
            {primaryNav.map((g) => {
              const id = `panel-${g.to.slice(1)}`;
              const expanded = open === g.to;
              return (
                <li key={g.to} className="site-nav__item">
                  <button
                    className={`site-nav__trigger ${isActive(g.to) ? 'is-active' : ''}`}
                    aria-expanded={expanded}
                    aria-controls={id}
                    onClick={() => setOpen(expanded ? null : g.to)}
                  >
                    {tr(g.label)}
                    <Icon name="chevron" size={14} className="site-nav__caret" />
                  </button>
                  <div id={id} className="site-nav__panel" hidden={!expanded}>
                    <div className="site-nav__panel-inner">
                      <LLink to={g.to} className="site-nav__overview">
                        <span>{tr({ ar: 'نظرة عامة', en: 'Overview' })}</span>
                        <strong>{tr(g.label)}</strong>
                      </LLink>
                      <ul role="list" className="site-nav__links">
                        {g.items.map((it) => (
                          <li key={it.to}>
                            <LLink to={it.to}>
                              <span className="site-nav__link-title">{tr(it.label)}</span>
                              {it.desc && <span className="site-nav__link-desc">{tr(it.desc)}</span>}
                            </LLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__utils">
          <Link href={alt.href} onClick={alt.onClick} className="site-header__lang" lang={alt.other} hrefLang={alt.other}>
            {alt.other === 'en' ? 'English' : 'العربية'}
          </Link>
          <a className="site-header__call" href={`tel:${contact.hotline}`} aria-label={tr({ ar: 'اتصل بالرقم 199', en: 'Call 199' })}>
            <Icon name="phone" size={18} />
            <span className="num">{contact.hotline}</span>
          </a>
          <LLink to="/account" className="site-header__account">
            <Icon name="user" size={18} />
            <span>{tr({ ar: 'حسابي', en: 'My account' })}</span>
          </LLink>
          <button
            ref={sheetBtnRef}
            className="site-header__menu"
            aria-expanded={sheet}
            aria-controls="mobile-sheet"
            onClick={() => setSheet((s) => !s)}
          >
            <Icon name={sheet ? 'close' : 'menu'} size={24} />
            <span className="visually-hidden">{tr({ ar: 'القائمة', en: 'Menu' })}</span>
          </button>
        </div>
      </div>
      </div>

      {/* Mobile sheet */}
      <div id="mobile-sheet" ref={sheetRef} className="mobile-sheet" hidden={!sheet} onClick={closeOnLink}>
        <div className="mobile-sheet__tasks">
          <LLink to="/e-services/bill" className="mobile-task">
            <Icon name="bill" />
            {tr({ ar: 'فاتورتي', en: 'My bill' })}
          </LLink>
          <LLink to="/availability" className="mobile-task">
            <Icon name="signal" />
            {tr({ ar: 'التوفر', en: 'Availability' })}
          </LLink>
          <LLink to="/support/complaint" className="mobile-task">
            <Icon name="wrench" />
            {tr({ ar: 'بلّغ عن مشكلة', en: 'Report a problem' })}
          </LLink>
        </div>
        <nav aria-label={tr({ ar: 'القائمة الرئيسية', en: 'Main menu' })}>
          {primaryNav.map((g) => (
            <details key={g.to} name="mobile-nav" className="mobile-group">
              <summary>
                {tr(g.label)}
                <Icon name="chevron" size={18} />
              </summary>
              <ul role="list">
                <li>
                  <LLink to={g.to}>{tr({ ar: 'نظرة عامة', en: 'Overview' })}</LLink>
                </li>
                {g.items.map((it) => (
                  <li key={it.to}>
                    <LLink to={it.to}>{tr(it.label)}</LLink>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <ul role="list" className="mobile-secondary">
            {secondaryNav.map((it) => (
              <li key={it.to}>
                <LLink to={it.to}>{tr(it.label)}</LLink>
              </li>
            ))}
            <li>
              <LLink to="/account">{tr({ ar: 'حسابي', en: 'My account' })}</LLink>
            </li>
          </ul>
        </nav>
        <div className="mobile-sheet__foot">
          <a href={`tel:${contact.hotline}`} className="btn btn--secondary">
            <Icon name="phone" size={18} />
            <span>
              {tr({ ar: 'اتصل بـ', en: 'Call' })} <span className="num">{contact.hotline}</span>
            </span>
          </a>
          <Link href={alt.href} onClick={alt.onClick} className="btn btn--ghost" lang={alt.other}>
            {alt.other === 'en' ? 'English' : 'العربية'}
          </Link>
        </div>
      </div>
    </header>
  );
}
