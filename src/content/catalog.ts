import type { T } from '../i18n/locale';

/**
 * FiberNet catalogue.
 * Confirmed by source material: tier names (Lite / VIP / VIP+ / Premium) and
 * "speeds up to 100 Mbps" with Premium as the top tier.
 * NOT provided: per-tier speeds below Premium, prices, installation/router costs,
 * contract terms, FTTH/FTTB technology per tier. These stay null (see CONTENT_GAPS.md)
 * and the UI says where to get them rather than showing invented numbers.
 */
export type Tier = {
  slug: 'lite' | 'vip' | 'vip-plus' | 'premium';
  name: string; // product names are the same in both languages, as on the current banner
  rank: number; // 1..4, used for the speed ladder when speeds are unknown
  speedMbps: number | null;
  monthlyPriceSyp: number | null;
  installation: T | null;
  router: T | null;
  contract: T | null;
  technology: T | null;
  bestFor: T;
  summary: T;
  suits: T[];
};

export const fibernetTiers: Tier[] = [
  {
    slug: 'lite',
    name: 'Lite',
    rank: 1,
    speedMbps: null,
    monthlyPriceSyp: null,
    installation: null,
    router: null,
    contract: null,
    technology: null,
    bestFor: { ar: 'استخدام أساسي', en: 'Everyday basics' },
    summary: { ar: 'نقطة البداية مع الألياف: تصفّح ومراسلة ودراسة عن بُعد.', en: 'The entry point to fibre: browsing, messaging and online study.' },
    suits: [
      { ar: 'التصفح والبريد', en: 'Browsing and email' },
      { ar: 'المراسلة ومكالمات الصوت', en: 'Messaging and voice calls' },
    ],
  },
  {
    slug: 'vip',
    name: 'VIP',
    rank: 2,
    speedMbps: null,
    monthlyPriceSyp: null,
    installation: null,
    router: null,
    contract: null,
    technology: null,
    bestFor: { ar: 'العائلات', en: 'Families' },
    summary: { ar: 'لبيت فيه أكثر من جهاز متصل في الوقت نفسه.', en: 'For a household with several devices online at once.' },
    suits: [
      { ar: 'عدة أجهزة معاً', en: 'Several devices at once' },
      { ar: 'بث الفيديو', en: 'Video streaming' },
      { ar: 'مكالمات الفيديو', en: 'Video calls' },
    ],
  },
  {
    slug: 'vip-plus',
    name: 'VIP+',
    rank: 3,
    speedMbps: null,
    monthlyPriceSyp: null,
    installation: null,
    router: null,
    contract: null,
    technology: null,
    bestFor: { ar: 'الاستخدام الكثيف', en: 'Heavy use' },
    summary: { ar: 'للعمل من المنزل والتحميلات الكبيرة دون انتظار.', en: 'For working from home and large downloads without the wait.' },
    suits: [
      { ar: 'العمل عن بُعد', en: 'Remote work' },
      { ar: 'تحميل الملفات الكبيرة', en: 'Large downloads' },
      { ar: 'بث بجودة عالية', en: 'High-quality streaming' },
    ],
  },
  {
    slug: 'premium',
    name: 'Premium',
    rank: 4,
    speedMbps: 100,
    monthlyPriceSyp: null,
    installation: null,
    router: null,
    contract: null,
    technology: null,
    bestFor: { ar: 'المستخدمون المحترفون', en: 'Power users' },
    summary: { ar: 'أعلى سرعات فايبر نت، حتى 100 ميغابت/ثا.', en: 'The fastest FiberNet tier, up to 100 Mbps.' },
    suits: [
      { ar: 'بيت مليء بالأجهزة', en: 'A house full of devices' },
      { ar: 'رفع وتحميل مستمر', en: 'Constant uploads and downloads' },
      { ar: 'الألعاب عبر الإنترنت', en: 'Online gaming' },
    ],
  },
];

export function getTier(slug: string | undefined) {
  return fibernetTiers.find((t) => t.slug === slug);
}

/** Questions used by the guided recommender. Maps needs to a minimum tier rank. */
export const needs: { id: string; label: T; minRank: number }[] = [
  { id: 'browse', label: { ar: 'تصفح ومراسلة', en: 'Browsing and messaging' }, minRank: 1 },
  { id: 'stream', label: { ar: 'مشاهدة الفيديو', en: 'Watching video' }, minRank: 2 },
  { id: 'calls', label: { ar: 'مكالمات فيديو ودراسة عن بُعد', en: 'Video calls and online classes' }, minRank: 2 },
  { id: 'work', label: { ar: 'العمل من المنزل', en: 'Working from home' }, minRank: 3 },
  { id: 'gaming', label: { ar: 'ألعاب عبر الإنترنت', en: 'Online gaming' }, minRank: 4 },
];

export const householdSizes: { id: string; label: T; minRank: number }[] = [
  { id: '1-2', label: { ar: 'شخص أو شخصان', en: '1–2 people' }, minRank: 1 },
  { id: '3-4', label: { ar: '3 إلى 4 أشخاص', en: '3–4 people' }, minRank: 2 },
  { id: '5+', label: { ar: '5 أشخاص أو أكثر', en: '5 or more people' }, minRank: 3 },
];

export function recommendTier(needIds: string[], householdId: string | null): Tier {
  const fromNeeds = needs.filter((n) => needIds.includes(n.id)).reduce((m, n) => Math.max(m, n.minRank), 1);
  const fromHousehold = householdSizes.find((h) => h.id === householdId)?.minRank ?? 1;
  const rank = Math.max(fromNeeds, fromHousehold);
  return fibernetTiers.find((t) => t.rank === rank) ?? fibernetTiers[0];
}

export function formatSpeed(tier: Tier, locale: 'ar' | 'en') {
  if (tier.speedMbps == null) return null;
  return locale === 'ar' ? `${tier.speedMbps} ميغابت/ثا` : `${tier.speedMbps} Mbps`;
}
