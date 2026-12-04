import { fibernetTiers } from '@/content/catalog';
import { news, newsWithArticle } from '@/content/news';

/**
 * Registry of every page path (without locale). Used by:
 *  - app/sitemap.ts   → /sitemap.xml
 *  - proxy.ts         → unknown paths get the localised 404 page with a real 404 status
 * Add a path here when you add a page under app/[lang]/(site)/.
 * Pure module (no Node/React APIs): safe in the edge proxy.
 */
export const STATIC_PATHS = [
  '/', '/internet', '/internet/fibernet', '/internet/compare', '/internet/adsl', '/availability', '/fixed-line',
  '/business', '/e-services', '/e-services/bill', '/e-services/tarassul-ports', '/support', '/support/complaint',
  '/support/track', '/support/numbers', '/support/centers', '/support/faq', '/it-services', '/citizen-centre',
  '/news', '/about', '/account',
] as const;

export const tierPaths = () => fibernetTiers.map((t) => `/internet/fibernet/${t.slug}`);
export const articlePaths = () => news.filter((n) => newsWithArticle.has(n.id)).map((n) => `/news/${n.id}`);

export function allPaths(): string[] {
  return [...STATIC_PATHS, ...tierPaths(), ...articlePaths()];
}

/** Internal page the proxy rewrites unknown URLs to (rendered with status 404). */
export const NOT_FOUND_PATH = '/page-not-found';

const known = new Set<string>([...allPaths(), NOT_FOUND_PATH]);

export function isKnownPath(path: string) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return known.has(clean);
}
