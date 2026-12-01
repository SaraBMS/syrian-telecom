import type { T } from '../i18n/locale';

/**
 * Items visible in "جديدنا" (What's new) and the footer "Announcements" column of
 * the current site. Full bodies were not available, so each item links to the page
 * where the customer can act on it. Dates are only shown where the source shows one.
 */
export type NewsImage = 'payments' | 'network' | 'fibre' | 'shield' | 'phone' | 'home' | 'city';

export type NewsItem = {
  id: string;
  kind: 'news' | 'announcement' | 'media';
  title: T;
  /** one line from the official page, where it has one */
  summary?: T;
  date: string | null; // ISO
  to: string; // where the customer acts on it
  action: T;
  /** one of Syrian Telecom's own images, for cards */
  image?: NewsImage;
};

/** From the official site's جديدنا box, notices (متفرقات) and announcements. */
export const news: NewsItem[] = [
  {
    id: 'area-codes',
    kind: 'announcement',
    title: { ar: 'تعديل النداء القطري لبعض المحافظات', en: 'Area codes change for some governorates' },
    summary: { ar: 'دير الزور 024 · حمص 012 · حماة 013 · طرطوس 018 · اللاذقية 017', en: 'Deir ez-Zor 024 · Homs 012 · Hama 013 · Tartus 018 · Latakia 017' },
    date: '2025-10-12',
    to: '/fixed-line#codes',
    action: { ar: 'مواعيد التعديل', en: 'See the dates' },
    image: 'network',
  },
  {
    id: 'intl-call-rates',
    kind: 'news',
    title: { ar: 'تعديل أجور الدقائق للمكالمات الدولية الصادرة', en: 'New per-minute rates for international calls' },
    summary: { ar: 'سبع فئات للدول، من 30 إلى 555 ل.س للدقيقة.', en: 'Seven country bands, from 30 to 555 SYP per minute.' },
    date: '2025-11-01',
    to: '/fixed-line#rates',
    action: { ar: 'أجور الدقائق', en: 'Call rates' },
    image: 'phone',
  },
  {
    id: 'e-payment',
    kind: 'news',
    title: { ar: 'عودة خدمة الدفع الإلكتروني للفواتير الهاتفية', en: 'Electronic payment of phone bills is back' },
    summary: { ar: 'من تطبيق مصرفك، عبر 5 مصارف مرتبطة بمنظومة «مدفوعات».', en: 'From your bank’s app, at 5 banks linked to “Madfouat”.' },
    date: null,
    to: '/e-services#pay',
    action: { ar: 'خطوات الدفع', en: 'How to pay' },
    image: 'payments',
  },
  {
    id: 'bill-dates',
    kind: 'announcement',
    title: { ar: 'صدرت فواتير شهري تموز وآب', en: 'July and August bills are out' },
    summary: { ar: 'يرجى التسديد قبل 2026/10/30 تجنباً للقطع المالي.', en: 'Please pay before 30/10/2026 to avoid being cut off.' },
    date: null,
    to: '/e-services/bill',
    action: { ar: 'استعلم عن فاتورتك', en: 'Check your bill' },
    image: 'city',
  },
  {
    id: 'fibernet-locations',
    kind: 'news',
    title: { ar: 'أماكن توفر خدمة الفايبر نت', en: 'Where FiberNet is available' },
    summary: { ar: 'متوفرة في 10 محافظات؛ للاشتراك راجع المركز الهاتفي.', en: 'In 10 governorates; to subscribe, visit your telephone exchange.' },
    date: null,
    to: '/internet#fibernet-locations',
    action: { ar: 'المحافظات', en: 'Governorates' },
    image: 'fibre',
  },
  {
    id: 'line-100',
    kind: 'news',
    title: { ar: 'الرقم 100 وسيلتك الأسهل للتواصل معنا', en: 'Line 100: the easiest way to reach us' },
    summary: { ar: 'على مدار الساعة: 1 للهاتف الثابت، 2 للإنترنت.', en: 'Around the clock: 1 for landline, 2 for internet.' },
    date: null,
    to: '/support/numbers',
    action: { ar: 'الأرقام الخدمية', en: 'Service numbers' },
    image: 'shield',
  },
  {
    id: 'adsl-options',
    kind: 'news',
    title: { ar: 'خيارات جديدة لبوابة إنترنت تراسل ADSL', en: 'New options for Tarassul ADSL internet' },
    summary: { ar: 'أصبحت 1 ميغابت/ثا أقل سرعة للاشتراك الجديد.', en: '1 Mb/s is now the lowest speed for a new subscription.' },
    date: null,
    to: '/internet/adsl',
    action: { ar: 'عن تراسل ADSL', en: 'About Tarassul ADSL' },
    image: 'home',
  },
  {
    id: 'vacant-ports',
    kind: 'announcement',
    title: { ar: 'بوابات تراسل الشاغرة', en: 'Vacant Tarassul ports' },
    date: null,
    to: '/e-services/tarassul-ports',
    action: { ar: 'تحقق من توفر بوابة', en: 'Check port availability' },
  },
  {
    id: 'tenders',
    kind: 'announcement',
    title: { ar: 'المناقصات وطلبات العروض', en: 'Tenders and requests for proposals' },
    date: '2026-10-26',
    to: '/about#tenders',
    action: { ar: 'المناقصات', en: 'Tenders' },
  },
  {
    id: 'press',
    kind: 'media',
    title: { ar: 'السورية للاتصالات تشارك بمعرض HiTech 2023', en: 'Syrian Telecom at HiTech 2023' },
    date: '2023-06-05',
    to: '/about#media',
    action: { ar: 'المركز الإعلامي', en: 'Media centre' },
  },
];

/**
 * Items whose full official text is in src/content/official (from
 * syriantelecom.com.sy), so they get their own article page at /news/:id.
 * The others (tenders, vacant ports) have no published body and keep
 * linking straight to where the customer acts on them.
 */
export const newsWithArticle = new Set(['area-codes', 'intl-call-rates', 'e-payment', 'bill-dates', 'fibernet-locations', 'line-100', 'adsl-options', 'press']);

/** Where a news card leads: its article when there is one, otherwise the page to act on it. */
export const newsHref = (n: NewsItem) => (newsWithArticle.has(n.id) ? `/news/${n.id}` : n.to);

export const newsKinds: Record<NewsItem['kind'], T> = {
  news: { ar: 'خبر', en: 'News' },
  announcement: { ar: 'إعلان', en: 'Announcement' },
  media: { ar: 'إعلام', en: 'Media' },
};
