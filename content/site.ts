import type { T } from '../i18n/config';
import { headerTabs } from './sitemap';

/**
 * Site-wide facts. Sources: current-site screenshots + assessment PDFs.
 * Values set to null are KNOWN GAPS — see CONTENT_GAPS.md. The UI handles null
 * by routing customers to a channel that does exist (199 / service centres).
 */
export const contact = {
  hotline: '199',
  address: {
    ar: 'دمشق — المزة — شارع فايز منصور',
    en: 'Fayez Mansour St., Mazzeh, Damascus',
  } satisfies T,
  social: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/syriantelecomcompany' },
    // Handles below were not legible in the source material — GAP.
    { id: 'instagram', label: 'Instagram', href: null },
    { id: 'telegram', label: 'Telegram', href: null },
    { id: 'youtube', label: 'YouTube', href: null },
  ] as { id: string; label: string; href: string | null }[],
};

/** External destinations that exist on the current site but whose URLs were not provided. */
export const externalLinks = {
  billPaymentPortal: null as string | null,
  servicesAppAndroid: null as string | null,
  servicesAppIos: null as string | null,
  tarassulSelfService: null as string | null,
};

export type NavItem = { to: string; label: T; desc?: T };
export type NavGroup = { to: string; label: T; items: NavItem[] };

/**
 * Header navigation: the official site's top tabs (see sitemap.ts), so every
 * menu matches syriantelecom.com.sy item for item.
 */
export const primaryNav: NavGroup[] = headerTabs.map((t) => ({ to: t.to, label: t.label, items: t.items }));

export const secondaryNav: NavItem[] = [
  { to: '/news', label: { ar: 'جديدنا', en: 'News' } },
  { to: '/about', label: { ar: 'عن الشركة', en: 'About us' } },
];

export const governorates: T[] = [
  { ar: 'دمشق', en: 'Damascus' },
  { ar: 'ريف دمشق', en: 'Rif Dimashq' },
  { ar: 'حلب', en: 'Aleppo' },
  { ar: 'حمص', en: 'Homs' },
  { ar: 'حماة', en: 'Hama' },
  { ar: 'اللاذقية', en: 'Latakia' },
  { ar: 'طرطوس', en: 'Tartus' },
  { ar: 'إدلب', en: 'Idlib' },
  { ar: 'درعا', en: 'Daraa' },
  { ar: 'السويداء', en: 'As-Suwayda' },
  { ar: 'القنيطرة', en: 'Quneitra' },
  { ar: 'دير الزور', en: 'Deir ez-Zor' },
  { ar: 'الرقة', en: 'Raqqa' },
  { ar: 'الحسكة', en: 'Al-Hasakah' },
];
