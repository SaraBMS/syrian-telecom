import type { T } from '../i18n/locale';

/**
 * Campaign presentation (opened by the hero's Play button).
 *
 * Every line here is text the site already publishes (catalog, news,
 * e-services, the "Together we protect it" campaign). No offers, prices,
 * dates or outages are invented; where a fact is not published it is left out.
 *
 * `image` names the generated campaign artwork in src/assets
 * (slideimgN.jpg/.png/.webp). A slide whose artwork is not in the project is
 * skipped automatically, so adding src/assets/slideimg4.jpg brings the
 * awareness slide in without code changes.
 */
export type CampaignCategory = 'about' | 'offers' | 'updates' | 'news';

export type CampaignSlide = {
  id: string;
  image: string; // file stem in src/assets
  category: CampaignCategory;
  title: T;
  body: T;
  cta?: { to?: string; tel?: string; label: T };
  /** object-position for the crop, so the subject survives narrow screens */
  focus: string;
  /** 'brand': artwork on black (the logo), shown on the end side over navy */
  layout?: 'brand';
};

export const campaignCategories: Record<CampaignCategory, T> = {
  about: { ar: 'من نحن', en: 'Who we are' },
  offers: { ar: 'خدمات', en: 'Services' },
  updates: { ar: 'تحديث مهم', en: 'Important update' },
  news: { ar: 'جديدنا', en: 'What’s new' },
};

export const campaignSlides: CampaignSlide[] = [
  {
    id: 'brand',
    image: 'logo-bigger',
    layout: 'brand',
    category: 'about',
    title: { ar: 'السورية للاتصالات', en: 'Syrian Telecom' },
    body: {
      ar: 'نسعى لنكون شركة رائدة في تقديم خدمات الاتصالات والمعلومات، نكسب ولاء الزبون وثقة المجتمع.',
      en: 'We aim to be a leading provider of telecom and information services, earning our customers’ loyalty and society’s trust.',
    },
    cta: { to: '/about', label: { ar: 'تعرّف علينا', en: 'About us' } },
    focus: '50% 50%',
  },
  {
    id: 'fibernet',
    image: 'slideimg3',
    category: 'offers',
    title: { ar: 'فايبر نت في 10 محافظات', en: 'FiberNet in 10 governorates' },
    body: {
      ar: 'الإنترنت عن طريق الألياف الضوئية متوفر في دمشق وريفها وحلب وحمص وحماة واللاذقية وطرطوس ودرعا والسويداء والقنيطرة.',
      en: 'Fibre internet is available in Damascus and its countryside, Aleppo, Homs, Hama, Latakia, Tartus, Daraa, As-Suwayda and Quneitra.',
    },
    cta: { to: '/internet#fibernet-locations', label: { ar: 'أماكن توفر الخدمة', en: 'Where it’s available' } },
    focus: '68% 50%',
  },
  {
    id: 'area-codes',
    image: 'slideimg2',
    category: 'updates',
    title: { ar: 'تعديل النداء القطري', en: 'Area codes are changing' },
    body: {
      ar: 'دير الزور 024 · حمص 012 · حماة 013 · طرطوس 018 · اللاذقية 017، بدءاً من تشرين الأول 2025.',
      en: 'Deir ez-Zor 024 · Homs 012 · Hama 013 · Tartus 018 · Latakia 017, starting October 2025.',
    },
    cta: { to: '/fixed-line#codes', label: { ar: 'مواعيد التعديل', en: 'See the dates' } },
    focus: '80% 60%',
  },
  {
    id: 'e-payment',
    image: 'slideimg1',
    category: 'news',
    title: { ar: 'عودة الدفع الإلكتروني للفواتير', en: 'Pay your bill online again' },
    body: {
      ar: 'سدّد فاتورة الهاتف أو الإنترنت من تطبيق مصرفك، عبر 5 مصارف مرتبطة بمنظومة «مدفوعات».',
      en: 'Pay your phone or internet bill from your bank’s app, at 5 banks linked to “Madfouat”.',
    },
    cta: { to: '/e-services#pay', label: { ar: 'خطوات الدفع', en: 'How to pay' } },
    focus: '44% 50%',
  },
  {
    id: 'line-100',
    image: 'slideimg4',
    category: 'news',
    title: { ar: 'الرقم 100 وسيلتك الأسهل للتواصل معنا', en: 'Line 100: the easiest way to reach us' },
    body: {
      ar: 'عطل في خطك الأرضي أو انقطاع في الإنترنت؟ اتصل على 100 على مدار الساعة: 1 للهاتف الثابت، 2 للإنترنت.',
      en: 'Landline fault or internet dropping? Call 100, around the clock: 1 for landline, 2 for internet.',
    },
    cta: { tel: '100', label: { ar: 'اتصل على 100', en: 'Call 100' } },
    focus: '52% 55%',
  },
];
