'use client';

import { createContext, useCallback, useContext, type ComponentProps, type MouseEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { localePath, stripLocale, type Locale, type T, DEFAULT_LOCALE } from './config';

export * from './config';

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** `<html lang dir>` is rendered on the server by app/[lang]/layout.tsx; this only provides the value to hooks. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

/** Returns a translator: tr({ar, en}) → string for the active locale. */
export function useTr() {
  const locale = useLocale();
  return useCallback((t: T) => t[locale], [locale]);
}

/** Prefix an app path with the active locale: "/internet" → "/ar/internet". */
export function useLocalePath() {
  const locale = useLocale();
  return useCallback((path: string) => localePath(locale, path), [locale]);
}

/**
 * Same page in the other language — used by the language switch.
 * `href` is the plain path (server-renderable); `onClick` keeps the current
 * ?query and #anchor, which only the browser knows.
 */
export function useAlternatePath() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname() ?? '/';
  const other: Locale = locale === 'ar' ? 'en' : 'ar';
  const href = localePath(other, stripLocale(pathname));
  const onClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      router.push(`${href}${window.location.search}${window.location.hash}`);
    },
    [href, router],
  );
  return { other, href, onClick };
}

type LinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { to: string };

/** Locale-aware <Link>. */
export function LLink({ to, ...rest }: LinkProps) {
  const lp = useLocalePath();
  // the site shell handles scrolling on navigation (top of page, instantly)
  return <Link href={lp(to)} scroll={false} {...rest} />;
}

type NavLinkProps = Omit<LinkProps, 'className'> & {
  className?: string | ((s: { isActive: boolean }) => string);
  /** Only match the exact path (default: also match child paths). */
  end?: boolean;
};

/** Locale-aware link that knows whether it points at the current page (like a NavLink). */
export function LNavLink({ to, className, end, ...rest }: NavLinkProps) {
  const lp = useLocalePath();
  const pathname = usePathname() ?? '';
  const href = lp(to);
  const target = href.split(/[?#]/)[0];
  const isActive = pathname === target || (!end && pathname.startsWith(`${target}/`));
  const cls = typeof className === 'function' ? className({ isActive }) : [className, isActive && 'active'].filter(Boolean).join(' ');
  return <Link href={href} scroll={false} className={cls} aria-current={isActive ? 'page' : undefined} {...rest} />;
}
