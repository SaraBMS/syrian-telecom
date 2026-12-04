/**
 * Locale facts that both Server and Client Components need.
 * Pure module: safe to import from route files, metadata, proxy.ts and actions.
 */
export type Locale = 'ar' | 'en';
export const LOCALES: Locale[] = ['ar', 'en'];
export const DEFAULT_LOCALE: Locale = 'ar';

/** A piece of copy in both languages. Every user-facing string goes through this. */
export type T = { ar: string; en: string };

export function isLocale(v: string | undefined | null): v is Locale {
  return v === 'ar' || v === 'en';
}

export const dirOf = (l: Locale) => (l === 'ar' ? 'rtl' : 'ltr');

/** Prefix an app path with a locale: "/internet" → "/ar/internet". External links pass through. */
export function localePath(locale: Locale, path: string) {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`;
}

/** Strip the locale segment: "/en/news/x" → "/news/x". */
export function stripLocale(pathname: string) {
  return pathname.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
}
