import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config';
import { NOT_FOUND_PATH, isKnownPath } from '@/lib/routes';

/**
 * Edge gate (Next 16 name for middleware.ts).
 *
 * 1. Locale: every page lives under /ar or /en. A URL without one is redirected,
 *    using the visitor's Accept-Language (Arabic by default).
 * 2. 404: a path that isn't in lib/routes.ts is rewritten to the localised
 *    404 page with a real 404 status. (notFound() from a page under a root
 *    layout in a dynamic segment doesn't server-render its UI in Next 16.)
 * 3. Auth: paths in PROTECTED need a session cookie. Today only the sign-in page
 *    exists (/account); add signed-in areas here as the API grows, e.g.
 *    '/account/services'. Pages must ALSO check the session on the server —
 *    this is a fast redirect, not the security boundary.
 */
const PROTECTED: string[] = [];
const SIGN_IN = '/account';

function preferredLocale(req: NextRequest): Locale {
  const header = req.headers.get('accept-language') ?? '';
  const first = header.split(',')[0]?.trim().slice(0, 2).toLowerCase();
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

export function proxy(req: NextRequest) {
  // Never redirect Server Action POSTs: the action would be lost.
  if (req.headers.has('next-action')) return NextResponse.next();

  const { pathname, search } = req.nextUrl;
  const [, first, ...rest] = pathname.split('/');

  if (!isLocale(first)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${preferredLocale(req)}${pathname === '/' ? '' : pathname}`;
    url.search = search;
    return NextResponse.redirect(url);
  }

  const path = `/${rest.join('/')}`;

  if (!isKnownPath(path)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${first}${NOT_FOUND_PATH}`;
    return NextResponse.rewrite(url, { status: 404 });
  }

  const hasSession = req.cookies.has('auth_token') || req.cookies.has('refresh_token');
  if (!hasSession && PROTECTED.some((p) => path === p || path.startsWith(`${p}/`))) {
    const url = req.nextUrl.clone();
    url.pathname = `/${first}${SIGN_IN}`;
    url.search = `?next=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Everything except Next internals, API routes and static files.
  matcher: ['/((?!api|_next/static|_next/image|brand|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)'],
};
