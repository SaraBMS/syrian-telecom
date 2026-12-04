import type { T } from '../i18n/config';

/**
 * The information architecture of the official site (syriantelecom.com.sy),
 * item for item: its top tabs, the four homepage columns, the support box and
 * the six footer columns. Arabic labels are the site's own wording; English
 * labels follow the site's own English footer where it has one.
 *
 * Items the live site keeps in its markup but does not show (board members,
 * executive management, history, audio/visual ads, RFPs, customer opinions)
 * are left out, as on the live site.
 *
 * `to` points at the page (or page section) in this project that carries the
 * item. Items whose content has not been provided yet open a titled page that
 * will be filled tab by tab.
 */
export type SiteLink = { label: T; to: string };
export type SiteSection = { id: string; label: T; to: string; items: SiteLink[] };

const L = (ar: string, en: string): T => ({ ar, en });

/* ---------- the four homepage columns (also the main header tabs) ---------- */
export const company: SiteSection = {
  id: 'company',
  label: L('السورية للاتصالات', 'Syrian Telecom'),
  to: '/about',
  items: [
    { label: L('رؤية الشركة ورسالتها', 'Vision & mission'), to: '/about#vision' },
    { label: L('مجلس الإدارة والإدارة التنفيذية', 'Board & management'), to: '/about#leadership' },
    { label: L('تاريخنا', 'Our history'), to: '/about#history' },
    { label: L('نشاطات الشركة', 'Company activities'), to: '/about#activities' },
    { label: L('المسؤولية الاجتماعية', 'Social responsibility'), to: '/about#csr' },
    { label: L('الموارد البشرية', 'HR'), to: '/about#careers' },
  ],
};

export const residential: SiteSection = {
  id: 'residential',
  label: L('منزلي', 'Residential'),
  to: '/fixed-line',
  items: [
    { label: L('خدمات الهاتف الثابت', 'Landline services'), to: '/fixed-line#services' },
    { label: L('أجور دقائق الهاتف الثابت', 'Landline call rates'), to: '/fixed-line#rates' },
    { label: L('ميزات الهاتف الثابت', 'Landline features'), to: '/fixed-line#features' },
    { label: L('خدمة الإنترنت', 'Internet service'), to: '/internet' },
    { label: L('خدمات تكنولوجيا المعلومات', 'IT services'), to: '/it-services' },
  ],
};

export const business: SiteSection = {
  id: 'business',
  label: L('أعمال', 'Business'),
  to: '/business',
  items: [
    { label: L('ميزات الأعمال', 'Business features'), to: '/business#features' },
    { label: L('خدمة الإنترنت', 'Internet service'), to: '/business#internet' },
    { label: L('الدارات المؤجرة', 'Leased circuits'), to: '/business#leased' },
    { label: L('خدمات أخرى', 'Other services'), to: '/business#other' },
  ],
};

export const eServices: SiteSection = {
  id: 'e-services',
  label: L('الخدمات الإلكترونية', 'E-services'),
  to: '/e-services',
  items: [
    { label: L('الاستعلام عن الفواتير', 'Bill inquiry'), to: '/e-services/bill' },
    { label: L('توفر بوابات إنترنت تراسل', 'Tarassul port availability'), to: '/e-services/tarassul-ports' },
    { label: L('الخدمة الذاتية لتراسل', 'Tarassul self-service'), to: '/e-services#self-service' },
    { label: L('تحميل تطبيق الخدمات', 'Download the services app'), to: '/e-services#app' },
  ],
};

/** The fourth top tab: مركز خدمة المواطن (citizen service centre). */
export const citizenCentre: SiteSection = {
  id: 'citizen-centre',
  label: L('مركز خدمة المواطن', 'Citizen service centre'),
  to: '/citizen-centre',
  items: [
    { label: L('مراكز خدمات الزبائن', 'Customer service centres'), to: '/support/centers' },
    { label: L('أرقام تهمك', 'Important numbers'), to: '/support/numbers' },
    { label: L('لديك شكوى', 'Complaints'), to: '/support/complaint' },
    { label: L('أسئلة شائعة', 'Frequently asked questions'), to: '/support/faq' },
  ],
};

export const homeColumns: SiteSection[] = [company, residential, business, eServices];

/** Header: the official top tabs, plus e-services (a homepage column). */
export const headerTabs: SiteSection[] = [company, residential, business, eServices, citizenCentre];

/** Homepage support box: الدعم والمساعدة. */
export const supportBox: SiteSection = {
  id: 'support',
  label: L('الدعم والمساعدة', 'Support & help'),
  to: '/support',
  items: citizenCentre.items,
};

/* ---------- footer: the six columns of the official footer ---------- */
export const footerColumns: SiteSection[] = [
  {
    id: 'about',
    label: L('عن الشركة', 'About us'),
    to: '/about',
    items: [
      { label: L('رؤية الشركة ورسالتها', 'Vision & mission'), to: '/about#vision' },
      { label: L('نشاطات الشركة', 'Company activities'), to: '/about#activities' },
      { label: L('المسؤولية الاجتماعية', 'Social responsibility'), to: '/about#csr' },
      { label: L('الموارد البشرية', 'HR'), to: '/about#careers' },
    ],
  },
  {
    id: 'offers',
    label: L('العروض', 'Offers'),
    to: '/fixed-line',
    items: [
      { label: L('الهاتف الثابت', 'Landline'), to: '/fixed-line' },
      { label: L('الإنترنت', 'Internet'), to: '/internet' },
    ],
  },
  {
    id: 'announcements',
    label: L('الإعلانات', 'Announcements'),
    to: '/news',
    items: [
      { label: L('بوابات تراسل الشاغرة', 'Vacant Tarassul ports'), to: '/e-services/tarassul-ports' },
      { label: L('مواعيد إصدار الفواتير', 'Bill issue dates'), to: '/e-services/bill' },
      { label: L('المناقصات وطلبات العروض', 'Tenders & RFPs'), to: '/about#tenders' },
    ],
  },
  {
    id: 'customer-service',
    label: L('خدمات الزبائن', 'Customer service'),
    to: '/support',
    items: [
      { label: L('مراكز خدمات الزبائن', 'Customer service centres'), to: '/support/centers' },
      { label: L('أرقام تهمك', 'Important numbers'), to: '/support/numbers' },
      { label: L('لديك شكوى', 'Complaints'), to: '/support/complaint' },
    ],
  },
  {
    id: 'media',
    label: L('المركز الإعلامي', 'Media centre'),
    to: '/about#media',
    items: [
      { label: L('بيانات وتصريحات صحفية', 'Press releases'), to: '/about#media' },
      { label: L('لقاءات إعلامية', 'TV and radio interviews'), to: '/about#media' },
    ],
  },
  {
    id: 'e-services',
    label: L('الخدمات الإلكترونية', 'E-services'),
    to: '/e-services',
    items: [
      { label: L('الاستعلام عن الفواتير', 'Bill inquiry'), to: '/e-services/bill' },
      { label: L('توفر بوابات إنترنت تراسل', 'Tarassul port availability'), to: '/e-services/tarassul-ports' },
      { label: L('الخدمة الذاتية لتراسل', 'Tarassul self-service'), to: '/e-services#self-service' },
    ],
  },
];

/** Pages that exist in the official IA but whose content is still to come. */
export const pendingPages: { path: string; section: SiteSection; label: T }[] = [
  { path: 'it-services', section: residential, label: L('خدمات تكنولوجيا المعلومات', 'IT services') },
];

/** Footer (modern layout): the official sections and customer-service links. */
export const footerLinks: { explore: SiteLink[]; service: SiteLink[] } = {
  explore: [
    { label: company.label, to: company.to },
    { label: residential.label, to: residential.to },
    { label: business.label, to: business.to },
    { label: eServices.label, to: eServices.to },
    { label: L('جديدنا', 'News'), to: '/news' },
  ],
  service: [
    { label: L('أسئلة شائعة', 'Frequently asked questions'), to: '/support/faq' },
    { label: L('لديك شكوى', 'Complaints'), to: '/support/complaint' },
    { label: L('أرقام تهمك', 'Important numbers'), to: '/support/numbers' },
    { label: L('مواعيد إصدار الفواتير', 'Bill issue dates'), to: '/e-services/bill' },
  ],
};
