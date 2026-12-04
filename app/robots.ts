import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/** Built once at build time (also lets the GitHub Pages export include it). */
export const dynamic = 'force-static';

/** Design previews (NEXT_PUBLIC_PREVIEW=1) are never indexed. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_PREVIEW === '1') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/ar/account', '/en/account'] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
