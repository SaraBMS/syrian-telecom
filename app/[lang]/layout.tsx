import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Alexandria, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { LOCALES, dirOf, isLocale } from '@/i18n/config';
import { LocaleProvider } from '@/i18n/locale';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo';
import { SiteShell } from '@/components/Layout';
import { Providers } from '../providers';
import '@/styles/globals.css';

// Self-hosted at build time, preloaded, with a size-adjusted fallback (no layout shift).
const alexandria = Alexandria({ subsets: ['arabic', 'latin'], variable: '--font-alexandria', display: 'swap' });
const plex = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['400', '600'], variable: '--font-plex', display: 'swap' });

const preview = process.env.NEXT_PUBLIC_PREVIEW === '1';

/** Only /ar and /en exist; anything else 404s (proxy.ts already redirects locale-less URLs). */
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: '#0B1F4D', width: 'device-width', initialScale: 1 };

/** '' normally; '/syrian-telecom' in the GitHub Pages build (next.config.ts) */
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { template: `%s — ${SITE_NAME[lang]}`, default: SITE_NAME[lang] },
    description: SITE_DESCRIPTION[lang],
    applicationName: SITE_NAME[lang],
    robots: preview ? { index: false, follow: false } : undefined,
    icons: {
      icon: [
        { url: `${base}/brand/favicon.ico`, sizes: '48x48' },
        { url: `${base}/brand/favicon-32.png`, type: 'image/png', sizes: '32x32' },
        { url: `${base}/brand/favicon-16.png`, type: 'image/png', sizes: '16x16' },
        { url: `${base}/brand/icon-192.png`, type: 'image/png', sizes: '192x192' },
      ],
      apple: `${base}/brand/apple-touch-icon.png`,
    },
    openGraph: { siteName: SITE_NAME[lang], type: 'website' },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${alexandria.variable} ${plex.variable}`}>
      <body>
        <Providers>
          <LocaleProvider locale={lang}>
            <SiteShell>{children}</SiteShell>
          </LocaleProvider>
        </Providers>
      </body>
    </html>
  );
}
