import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation, type LinkProps, type NavLinkProps } from 'react-router-dom';

export type Locale = 'ar' | 'en';
export const LOCALES: Locale[] = ['ar', 'en'];
export const DEFAULT_LOCALE: Locale = 'ar';

/** A piece of copy in both languages. Every user-facing string goes through this. */
export type T = { ar: string; en: string };

export function isLocale(v: string | undefined): v is Locale {
  return v === 'ar' || v === 'en';
}

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

/** Returns a translator: tr({ar, en}) -> string for the active locale. */
export function useTr() {
  const locale = useLocale();
  return (t: T) => t[locale];
}

/** Prefix an app path with the active locale: "/internet" -> "/ar/internet". */
export function useLocalePath() {
  const locale = useLocale();
  return (path: string) => localePath(locale, path);
}

export function localePath(locale: Locale, path: string) {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`;
}

/** Same page in the other language — used by the language switch. */
export function useAlternatePath() {
  const locale = useLocale();
  const { pathname, search, hash } = useLocation();
  const other: Locale = locale === 'ar' ? 'en' : 'ar';
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, '');
  return { other, href: `/${other}${rest}${search}${hash}` };
}

export function LLink({ to, ...rest }: Omit<LinkProps, 'to'> & { to: string }) {
  const lp = useLocalePath();
  return <Link to={lp(to)} {...rest} />;
}

export function LNavLink({ to, ...rest }: Omit<NavLinkProps, 'to'> & { to: string }) {
  const lp = useLocalePath();
  return <NavLink to={lp(to)} {...rest} />;
}
