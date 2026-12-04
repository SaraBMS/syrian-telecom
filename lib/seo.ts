import type { Metadata } from 'next';
import { LOCALES, localePath, type Locale, type T } from '@/i18n/config';

export const SITE_NAME: T = { ar: 'السورية للاتصالات', en: 'Syrian Telecom' };
export const SITE_DESCRIPTION: T = {
  ar: 'السورية للاتصالات — الإنترنت والهاتف الثابت وخدمات الأعمال والخدمات الإلكترونية.',
  en: 'Syrian Telecom — internet, landline, business services and e-services.',
};

/** Public origin used for canonical / hreflang URLs. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

/**
 * Per-page metadata: localised <title>, description, canonical and hreflang
 * alternates for the same page in the other language.
 *   export const generateMetadata = pageMeta('/internet', { ar: 'الإنترنت', en: 'Internet' })
 */
export function pageMetadata(lang: Locale, path: string, title?: T, description?: T): Metadata {
  return {
    title: title ? title[lang] : undefined,
    description: description?.[lang],
    alternates: {
      canonical: localePath(lang, path),
      languages: Object.fromEntries(LOCALES.map((l) => [l, localePath(l, path)])),
    },
    openGraph: title ? { title: title[lang], locale: lang === 'ar' ? 'ar_SY' : 'en_GB' } : undefined,
  };
}

type Params = Promise<{ lang: string }>;

/** Shorthand for static pages: `export const generateMetadata = staticMeta('/about', {...})`. */
export function staticMeta(path: string, title: T, description?: T) {
  return async ({ params }: { params: Params }): Promise<Metadata> => {
    const { lang } = await params;
    return pageMetadata(lang as Locale, path, title, description);
  };
}
