import type { MetadataRoute } from 'next';
import { LOCALES, localePath } from '@/i18n/config';
import { allPaths } from '@/lib/routes';
import { SITE_URL } from '@/lib/seo';

/** Built once at build time (also lets the GitHub Pages export include it). */
export const dynamic = 'force-static';

/** /sitemap.xml — every page in both languages, with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().map((p) => ({
    url: `${SITE_URL}${localePath('ar', p)}`,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}${localePath(l, p)}`])) },
  }));
}
