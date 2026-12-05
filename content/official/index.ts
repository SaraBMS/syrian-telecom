import type { T } from '../../i18n/config';

/**
 * Content published on syriantelecom.com.sy, exported page by page from the
 * live site (syriantelecom-pages.json). Arabic is the site's own wording;
 * English is a translation. Nothing here is invented: where the live site
 * shows only a heading (its details open on click), only the heading is kept.
 */
const L = (ar: string, en: string): T => ({ ar, en });

/* ================================================================ Company */
export const vision: T = L(
  'نسعى لنكون شركة رائدة في تقديم خدمات الاتصالات والمعلومات وكسب ولاء الزبون وثقة المجتمع والمساهمة في تحسين وتسهيل حياة جميع الشركاء',
  'We aim to be a leading provider of telecommunications and information services, earning our customers’ loyalty and society’s trust, and helping to improve and ease the lives of all our partners.',
);

export const mission = {
  intro: L(
    'تعمل السورية للاتصالات لتكون الأفضل في تقديم خدمات الاتصالات والمعلومات في سورية من خلال',
    'Syrian Telecom works to be the best provider of telecommunications and information services in Syria by',
  ),
  points: [
    L(
      'تقديم الخدمات الشاملة والحلول المتكاملة المتطورة لخدمات الاتصالات والمعلومات على مستوى القطر بجودة عالية وأسعار منافسة.',
      'Offering comprehensive services and advanced, integrated telecom and information solutions across the country, at high quality and competitive prices.',
    ),
    L(
      'التوجه نحو الزبائن في مختلف شرائحهم وتلبية احتياجاتهم والحفاظ على رضاهم.',
      'Focusing on customers of every segment, meeting their needs and keeping them satisfied.',
    ),
    L(
      'الاستثمار في بناء القدرات والمعرفة والمهارات وتعزيز التوجه نحو الإبداع والابتكار والعمل الجماعي في مختلف قطاعات الشركة.',
      'Investing in capabilities, knowledge and skills, and encouraging creativity, innovation and teamwork across the company.',
    ),
  ],
};

export const values: T[] = [L('التميّز', 'Excellence'), L('النزاهة', 'Integrity'), L('الولاء', 'Loyalty'), L('المسؤولية الاجتماعية', 'Social responsibility')];

export type Person = { name: T; role: T };

export const board: Person[] = [
  { name: L('المهندس ناظم بحصاص', 'Eng. Nazem Bahsas'), role: L('رئيس مجلس الإدارة', 'Chairman of the Board') },
  { name: L('الدكتور فواز الصالح', 'Dr. Fawaz Al-Saleh'), role: L('نائب رئيس مجلس الإدارة', 'Vice-chairman of the Board') },
  { name: L('المهندسة لبنى القوس', 'Eng. Lubna Al-Qous'), role: L('أمين سر مجلس الإدارة', 'Board secretary') },
  { name: L('الدكتور راضي خازم', 'Dr. Radi Khazem'), role: L('عضو مجلس الإدارة', 'Board member') },
  { name: L('الدكتورة غادة عباس', 'Dr. Ghada Abbas'), role: L('عضو مجلس الإدارة', 'Board member') },
  { name: L('الدكتور غسان فلوح', 'Dr. Ghassan Falouh'), role: L('عضو مجلس الإدارة', 'Board member') },
  { name: L('الدكتور إيلي سلامة', 'Dr. Elie Salameh'), role: L('عضو مجلس الإدارة', 'Board member') },
  { name: L('الدكتور زياد عربش', 'Dr. Ziad Arbash'), role: L('عضو مجلس الإدارة', 'Board member') },
  { name: L('الدكتور مازن محايري', 'Dr. Mazen Mahayri'), role: L('عضو مجلس الإدارة', 'Board member') },
  { name: L('بشير حلبوني', 'Bashir Halbouni'), role: L('عضو مجلس الإدارة', 'Board member') },
];

export const management: Person[] = [
  { name: L('المهندس بكر بكر', 'Eng. Bakr Bakr'), role: L('المدير العام', 'General Manager') },
  { name: L('المهندس محمد سمير الحليبي', 'Eng. Mohammad Samir Al-Halibi'), role: L('معاون المدير العام', 'Deputy General Manager') },
  { name: L('المهندس أحمد سنبل', 'Eng. Ahmad Sunbul'), role: L('مدير الإدارة التجارية', 'Commercial Director') },
  { name: L('المهندس غسان عكاش', 'Eng. Ghassan Akkash'), role: L('مدير إدارة المعلوماتية', 'IT Director') },
  { name: L('المهندس إياد الخطيب', 'Eng. Iyad Al-Khatib'), role: L('مدير الإدارة الفنية', 'Technical Director') },
  { name: L('المهندس نصوح الخطيب', 'Eng. Nasouh Al-Khatib'), role: L('مدير إدارة الموارد البشرية (تكليفاً)', 'HR Director (acting)') },
  { name: L('عبد الكريم الشاطر', 'Abdulkarim Al-Shater'), role: L('مدير الإدارة المالية', 'Finance Director') },
];

export const hr = {
  title: L('إدارة الموارد البشرية', 'Human Resources'),
  paragraphs: [
    L(
      'تهتم الإدارة بوضع وتطوير سياسات الشركة الخاصة بالكادر البشري من حيث الاستقطاب والتوظيف والتدريب وتطوير المسيرة المهنية للموظفين بما يخدم الأهداف الأساسية للشركة والمجتمع في سورية.',
      'The department sets and develops the company’s people policies: attracting talent, recruitment, training and career development, in service of the company’s core goals and of society in Syria.',
    ),
    L(
      'تطوير وتدريب الموظفين أحد الركائز الأساسية لتطوير عمل الشركة ومواكبة التغيرات على المستوى الإداري والفني، ويتم ذلك من خلال مديرية التدريب والتطوير ضمن الشركة أو بالتعاون مع معاهد ومراكز خارجية.',
      'Developing and training staff is a cornerstone of the company’s progress and of keeping pace with administrative and technical change. This is done through the company’s Training and Development Directorate or with external institutes and centres.',
    ),
    L(
      'تهتم الشركة بالموظفين لديها من خلال حزمة من الميزات والحوافز (خط هاتفي مصلحي، وتأمين وسائط النقل إلى العمل، وغيرها).',
      'The company looks after its employees with a package of benefits and incentives (a service phone line, transport to work, and more).',
    ),
  ],
  links: [L('أنظمة الشركة السورية للاتصالات', 'Syrian Telecom regulations'), L('إعلان عن وظائف', 'Job vacancies')],
};

/** Timeline (تاريخنا). */
export const history: { year: number; text: T }[] = [
  { year: 1900, text: L('تمديد الخط البرقي الحجازي بين السلط حتى المدينة المنورة مروراً بدمشق (ولاية الشام)، وأقيم النصب التذكاري في ساحة الشهداء بالمرجة.', 'The Hejaz telegraph line extended from Salt to Medina via Damascus (Vilayet of Syria); a memorial was raised in Martyrs’ Square, Marjeh.') },
  { year: 1908, text: L('إحداث الهاتف في ولاية الشام، واقتصر على الدوائر الرسمية الملكية والعسكرية.', 'The telephone introduced in the Vilayet of Syria, limited to official civil and military offices.') },
  { year: 1916, text: L('استخدام أول اتصال برقي سلكي في إنكلترا - أول وسيلة اتصال.', 'First wired telegraph link used in England, the first means of communication.') },
  { year: 1921, text: L('إعادة تشكيل إدارة البرق والبريد في سورية ولبنان.', 'The telegraph and post administration in Syria and Lebanon reorganised.') },
  { year: 1922, text: L('إحداث مصلحة الهاتف، عُهد إليها تأمين المخابرات التلفونية الرسمية في عموم أراضي دولة دمشق.', 'A telephone service created to provide official telephone calls across the State of Damascus.') },
  { year: 1929, text: L('إحداث مركزين للبرق اللاسلكي المدني في مدينتي حلب ودير الزور.', 'Two civil wireless-telegraph centres opened in Aleppo and Deir ez-Zor.') },
  { year: 1932, text: L('الترخيص بفتح خط برقي برّي بين دمشق وعمّان للمخابرات البرقية الرسمية والخصوصية.', 'A land telegraph line licensed between Damascus and Amman for official and private telegrams.') },
  { year: 1933, text: L('تدشين الخط التلفوني الدولي بين فلسطين وسورية.', 'The international telephone line between Palestine and Syria inaugurated.') },
  { year: 1934, text: L('إصدار نظام الاستثمار البرقي.', 'The telegraph operating regulations issued.') },
  { year: 1944, text: L('إحداث وظيفة مدير عام لمصالح البريد والبرق في الجمهورية العربية السورية.', 'The post of Director-General of Post and Telegraph created in the Syrian Arab Republic.') },
  { year: 1947, text: L('إحداث أول اتصال برقي لاسلكي مباشر بين سورية والحجاز.', 'The first direct wireless-telegraph link between Syria and the Hejaz.') },
  { year: 1949, text: L('الاتفاق بين سورية والعراق، وكذلك سورية والأردن، لتأمين المواصلات الهاتفية والبرقية بين هذه البلدان.', 'Agreements between Syria and Iraq, and Syria and Jordan, to provide telephone and telegraph links between them.') },
  { year: 1951, text: L('إصدار قرار إحداث غرف هاتفية للعموم لاستثمارها.', 'Decision to open public telephone rooms.') },
  { year: 1952, text: L('إحداث اتصال لاسلكي مباشر بين سورية وبريطانيا لتبادل البرقيات، مركزه دمشق.', 'A direct wireless link between Syria and Britain for telegrams, centred in Damascus.') },
  { year: 1954, text: L('تصديق اتفاقية الاتحاد العربي للمواصلات السلكية واللاسلكية في القاهرة.', 'The Arab Telecommunication Union agreement ratified in Cairo.') },
  { year: 1957, text: L('افتتاح اتصال برقي لاسلكي مباشر بين سورية واتحاد الجمهوريات السوفييتية الاشتراكية.', 'A direct wireless-telegraph link opened between Syria and the USSR.') },
  { year: 1961, text: L('مرسوم إحداث مدرسة للبريد ومعهد للتدريب الفني للمواصلات السلكية واللاسلكية.', 'Decree founding a postal school and a technical training institute for telecommunications.') },
  { year: 1964, text: L('إحداث أول اتصال برقي لاسلكي مباشر بين سورية واليمن.', 'The first direct wireless-telegraph link between Syria and Yemen.') },
  { year: 1967, text: L('انضمام سورية إلى اتفاقية تأسيس شبكة مواصلات الفضاء العالمية عن طريق الأقمار الصناعية.', 'Syria joins the agreement founding the global satellite communications network.') },
  { year: 1970, text: L('تصديق اتفاق ثلاثي بين سورية والجمهورية العربية المتحدة ولبنان لإنشاء وتشغيل وصيانة نظام مواصلات سلكية، بكبل بحري بين بيروت والإسكندرية وكبل محوري أرضي بين بيروت ودمشق.', 'A tripartite agreement between Syria, the United Arab Republic and Lebanon ratified: a submarine cable between Beirut and Alexandria and a land coaxial cable between Beirut and Damascus.') },
  { year: 1972, text: L('تصديق اتفاقية إنتلسات.', 'The INTELSAT agreement ratified.') },
  { year: 1975, text: L('إحداث الشركة السورية لصناعة وتسويق التجهيزات السلكية واللاسلكية (سيركوتيل) بالاتفاق مع شركة سيت ألكاتيل الفرنسية.', 'The Syrian company for manufacturing and marketing telecom equipment (Sircotel) founded with France’s CIT-Alcatel.') },
  { year: 1990, text: L('انضمام الجمهورية العربية السورية إلى منظمة الاتصالات الفضائية الدولية (إنترسبوتنيك).', 'Syria joins the international space communications organisation Intersputnik.') },
  { year: 1992, text: L('اتفاقية إنشاء نظام كبل ألياف ضوئية بحري SEA-ME-WE 2 يربط جنوب شرق آسيا والشرق الأوسط وأوروبا والقارة الهندية.', 'Agreement to build the SEA-ME-WE 2 submarine fibre cable linking South-East Asia, the Middle East, Europe and the Indian subcontinent.') },
  { year: 1995, text: L('تصديق اتفاقية إنشاء وصيانة كبل بحري بالألياف الضوئية (طرطوس - الإسكندرية) كبل أليتار.', 'Agreement ratified to build and maintain the Aletar submarine fibre cable (Tartus–Alexandria).') },
];

/** Press releases (بيانات وتصريحات صحفية). Only the first has a published body. */
export const pressReleases: { title: T; date?: string; body?: string }[] = [
  {
    title: L('السورية للاتصالات تشارك بمعرض HiTech 2023', 'Syrian Telecom at HiTech 2023'),
    date: '2023-06-05',
    body: 'تتشرف الشركة السورية للاتصالات بدعوتكم لزيارة جناحها في معرض تكنولوجيا المعلومات والاتصالات بدورته التاسعة، المقام على أرض مدينة المعارض في دمشق من 7 حتى 11 حزيران. زوروا جناحنا وشاركوا في السحوبات الخاصة بزوار جناح السورية للاتصالات. أوقات الزيارة من الساعة 5 عصراً حتى الساعة 11 مساءً، وخدمة النقل مجانية للزوار على مدار الساعة طوال أيام المعرض من جسر الرئيس وباب توما.',
  },
  {
    title: L('المؤتمر السنوي للشركة', 'The company’s annual conference'),
    date: '2023-01-26',
    body: 'عقدت الشركة السورية للاتصالات مؤتمرها السنوي لتقييم أعمالها خلال العام الماضي ورسم خططها للعام الحالي، بحضور رئيس مجلس الإدارة والمدير العام ومدراء فروع الاتصالات في المحافظات. وتم خلال المؤتمر عرض استراتيجية الشركة للأعوام القادمة وأهدافها الرئيسية والمشاريع المرتبطة بها، والاستماع إلى مداخلات مدراء الإدارات والفروع حول الصعوبات والحلول المقترحة.',
  },
];

/* ================================================================ Home (منزلي) */
export const fixedServices: T[] = [
  L('تركيب الهاتف الثابت', 'Landline installation'),
  L('تركيب الهاتف الثابت لغير السوريين', 'Landline installation for non-Syrians'),
  L('نقل الاشتراك الهاتفي', 'Moving a subscription'),
  L('إعادة الاشتراك لخط ملغى مالياً', 'Reconnecting a line cut for non-payment'),
  L('التنازل', 'Transfer of ownership'),
  L('مد كبل وصل', 'Laying a connection cable'),
  L('إبدال الرقم الهاتفي', 'Changing your number'),
  L('تركيب خط ISDN', 'ISDN line installation'),
  L('البيان التفصيلي', 'Itemised statement'),
  L('كبل لزوم تركيب الهاتف الثابت', 'Cable for landline installation'),
  L('البرق', 'Telegraph'),
];

export const fixedFeatures: T[] = [
  L('ميزات الحجب', 'Call barring'),
  L('التحويل', 'Call forwarding'),
  L('الإظهار', 'Caller ID'),
  L('النداء ثلاثي الأطراف', 'Three-way calling'),
  L('نقل المكالمة خلال سير المكالمة', 'Transfer during a call'),
  L('تحديد وانتقاء القوائم للمكالمات الصادرة والواردة', 'Incoming and outgoing call lists'),
  L('عدم نشر الرقم', 'Unlisted number'),
  L('الأرقام المختصرة', 'Speed dial'),
  L('الرنين المتوازي', 'Parallel ringing'),
  L('الانتظار', 'Call waiting'),
  L('الخط الساخن', 'Hotline'),
  L('التنبيه', 'Wake-up alert'),
  L('إيقاف الخط بناءً على طلب المشترك', 'Line suspension on request'),
  L('ملاحقة الإزعاج', 'Nuisance-call tracing'),
  L('حجب إظهار رقم الطالب', 'Hide your number'),
  L('ميزة عدم الإزعاج', 'Do not disturb'),
];

/** Premium numbers, offered to homes and businesses alike. */
export const premiumNumbers: T[] = [
  L('الرقم المميز الماسي', 'Diamond number'),
  L('الرقم المميز البلاتيني', 'Platinum number'),
  L('الرقم المميز الذهبي', 'Gold number'),
  L('الرقم المميز الفضي', 'Silver number'),
];

export const rateTypes: T[] = [
  L('أجر المكالمة المحلية', 'Local call charge'),
  L('أجرة الدقيقة القطرية', 'National per-minute rate'),
  L('أجرة الدقيقة الدولية', 'International per-minute rate'),
  L('أجر الدقيقة من هاتف ثابت لخلوي', 'Landline-to-mobile per-minute rate'),
];

/** International per-minute rates, in new Syrian pounds, from 2025-11-01. */
export const intlRates = {
  effective: '2025-11-01',
  currency: L('الأجور بالليرة السورية الجديدة', 'Rates in new Syrian pounds'),
  tiers: [
    { tier: L('الأولى', 'Band 1'), price: 30, countries: 'إسبانيا - البرتغال - الدانمارك - السعودية - العراق - الفلبين - النرويج - النمسا - الولايات المتحدة الأمريكية - إيران - إيرلندا - إيطاليا / الفاتيكان - أرمينيا - إريتريا - ألاسكا - ألبانيا - ألمانيا - أندورا - أوكرانيا - بلجيكا - بولندا - سلوفاكيا - سنغافورة - سويسرا - صربيا - عمان - فرنسا - فنلندا - قيرغيزستان - كرواتيا - لوكسمبورغ - مالطا - مولدوفا - هولندا - هونغ كونغ - أفغانستان - أنغولا - الأرجنتين - أستراليا وجزر (كوكوس – كيلينغ - الميلاد) - البحرين - بنغلادش - بوتان - البرازيل - بروناي - كمبوديا - كندا - كولومبيا - كوستاريكا - قبرص - جمهورية التشيك - مصر - السلفادور - جبل طارق - اليونان - غوام - غواتيمالا - هنغاريا - آيسلندا - إندونيسيا - اليابان - الأردن - الكويت - لاوس - لبنان - ماكاو - ماليزيا - نيبال - نيوزيلندا - نيجيريا - باكستان - قطر - رومانيا - كوريا الجنوبية - سريلانكا - السودان - تايوان - تايلاند - تركيا - تركمانستان - الإمارات العربية المتحدة - أوزبكستان - فيتنام - اليمن' },
    { tier: L('الثانية', 'Band 2'), price: 45, countries: 'البوسنة والهرسك - الدومينيكان - السويد - الصومال - الكاميرون - المغرب - النيجر - الهند - أوسيتيا - أوغندا - بلغاريا - بيلاروسيا - تنزانيا - جنوب أفريقيا - روسيا - ساحل العاج - سلوفينيا - غانا - غيانا / غويانا الفرنسية - أبخازيا - البهاما - الصين - غوادلوب - أروبا - أذربيجان - باربادوس - بليز - بوليفيا - بوتسوانا - دومينيكا - الإكوادور - إثيوبيا - جامايكا - هندوراس - كينيا - ليبيا - موريشيوس - المكسيك - منغوليا - ميانمار - ناميبيا - كاليدونيا الجديدة - بنما - باراغواي - البيرو - بورتوريكو - رواندا - سانت كيتس ونيفس - سانت مارتن - سورينام - طاجيكستان - ترينيداد وتوباغو - الأوروغواي - فنزويلا' },
    { tier: L('الثالثة', 'Band 3'), price: 60, countries: 'الجزائر - الكونغو - الكونغو الديمقراطية - بريطانيا - تشيلي - غامبيا - غرينادا - مالاوي - موريتانيا - هاييتي - ألبانيا - أنتيغوا وبربودا - بنين - جزر العذراء البريطانية - جيبوتي - جورجيا - مقدونيا - مارتينيك - الجبل الأسود - مونتسرات - موزمبيق - نيكاراغوا - جزر ماريانا الشمالية - بالاو - سانت لوسيا - سانت فنسنت والغرينادين - سوازيلاند - توغو - المملكة المتحدة - جزر العذراء الأمريكية' },
    { tier: L('الرابعة', 'Band 4'), price: 85, countries: 'أفريقيا الوسطى - غرينلاند - ليختنشتاين - طاجيكستان - الجبل الأسود - جنوب السودان - أنغويلا - بوركينا فاسو - الرأس الأخضر - جزر كايمان - تشاد - جزر القمر - إستونيا - غينيا الاستوائية - جزر فارو - فيجي - بولينيزيا الفرنسية - الغابون - غويانا - لاتفيا - ليسوتو - ليتوانيا - جزر مارشال - ميكرونيزيا - موناكو - جزر الأنتيل الهولندية - سيراليون - سان بيير وميكلون - جزر توركس وكايكوس' },
    { tier: L('الخامسة', 'Band 5'), price: 140, countries: 'بوروندي - كوراساو - جزر الكاريبي الهولندية - كوسوفو - برمودا - كوبا - تيمور الشرقية - غينيا - غينيا بيساو - كوريا الشمالية - ليبيريا - مدغشقر - مالي - ريونيون (مايوت) - سان مارينو - السنغال - سيشل - تونس - واليس وفوتونا - زامبيا - زيمبابوي' },
    { tier: L('السادسة', 'Band 6'), price: 280, countries: 'ساو تومي وبرينسيب - جزيرة أسنسيون - دييغو غارسيا - جزر فوكلاند - كازاخستان - المالديف' },
    { tier: L('السابعة', 'Band 7'), price: 555, countries: 'أيروموبايل - القارة القطبية الجنوبية - إنمارسات - الاتصالات البحرية - ناورو - ساموا - الثريا - جزر كوك - كيريباتي - بابوا غينيا الجديدة - توكيلاو - تونغا - فانواتو - نيوي - جزيرة نورفولك - سانت هيلانة - جزر سليمان - توفالو' },
  ],
};

export const internetServices: { label: T; to?: string }[] = [
  { label: L('تراسل ADSL', 'Tarassul ADSL'), to: '/internet/adsl' },
  { label: L('خدمة تراسل TV', 'Tarassul TV') },
  { label: L('الإنترنت عن طريق الألياف الضوئية / فايبر نت', 'Fibre internet / FiberNet'), to: '/internet/fibernet' },
  { label: L('خدمة Real IP', 'Real IP service') },
  { label: L('خدمة الإنترنت عبر النفاذ المباشر', 'Direct-access internet'), to: '/business#internet' },
];

/** Where FiberNet is available (أماكن توفر خدمة الفايبر نت). */
export const fibernetGovernorates: T[] = [
  L('دمشق', 'Damascus'),
  L('ريف دمشق', 'Rif Dimashq'),
  L('حلب', 'Aleppo'),
  L('حمص', 'Homs'),
  L('حماة', 'Hama'),
  L('اللاذقية', 'Latakia'),
  L('طرطوس', 'Tartus'),
  L('درعا', 'Daraa'),
  L('السويداء', 'As-Suwayda'),
  L('القنيطرة', 'Quneitra'),
];
export const fibernetHowTo: T = L('للاشتراك بالخدمة مراجعة المركز الهاتفي.', 'To subscribe, visit your telephone exchange.');

/* ================================================================ Business */
export const businessFeatures: T[] = [
  L('الرقم الرباعي', 'Four-digit number'),
  L('الميزة التسلسلية', 'Hunting group'),
  L('الاتصال / الدخول المباشر DID', 'Direct inward dialling (DID)'),
  L('الطوفان Over Flow', 'Overflow'),
];

export const leasedCircuits: T[] = [
  L('الدارات النحاسية', 'Copper circuits'),
  L('دارة خاصة بالشبكة الرقمية المتكاملة الخدمات ISDN', 'ISDN private circuit'),
  L('دارات E1', 'E1 circuits'),
  L('دارات E3', 'E3 circuits'),
  L('دارات STM1', 'STM1 circuits'),
  L('دارات STM4', 'STM4 circuits'),
  L('دارات STM16', 'STM16 circuits'),
  L('دارات STM64', 'STM64 circuits'),
  L('النقل الرقمي عبر منافذ Ethernet', 'Digital transport over Ethernet'),
  L('النقل الرقمي عبر منافذ Ethernet للسعات الأقل من 1G', 'Ethernet transport below 1 Gb/s'),
  L('النقل الرقمي عبر منافذ Ethernet من 1-10 Gb/s', 'Ethernet transport, 1–10 Gb/s'),
  L('خدمة النقل الميكروي عبر الوصلات الميكروية PTP 18/23 GHz', 'Microwave point-to-point links, 18/23 GHz'),
];

export const otherBusinessServices: T[] = [L('الفاكس', 'Fax'), L('خدمة البرق', 'Telegraph'), L('خدمات البنى التحتية', 'Infrastructure services')];

/* ================================================================ E-services */
export const servicesApp = {
  title: L('تطبيق خدمة زبائن السورية للاتصالات', 'Syrian Telecom customer service app'),
  features: [
    L('الاستعلام عن الفواتير', 'Check your bills'),
    L('الاستعلام عن البوابات الشاغرة في أي مركز', 'Check free ports at any exchange'),
    L('الاستعلام عن الباقات والاستهلاك اليومي للإنترنت الخاص بمزوّد الخدمة تراسل', 'See your Tarassul packages and daily internet usage'),
  ],
  stores: [L('تحميل التطبيق من خلال متجر Google Play', 'Get it on Google Play'), L('تحميل مباشر من السورية للاتصالات', 'Direct download from Syrian Telecom')],
};

export const portsStatus: T = L('الخدمة قيد التحديث، يرجى المحاولة لاحقاً. شكراً لكم.', 'This service is being updated. Please try again later. Thank you.');

/** E-payment of phone bills (عودة خدمة الدفع الإلكتروني). */
export const ePayment = {
  title: L('عودة خدمة الدفع الإلكتروني للفواتير الهاتفية', 'Electronic bill payment is back'),
  intro: L(
    'يسرّنا إعلامكم بعودة خدمة دفع الفواتير الهاتفية إلكترونياً عبر حساباتكم المصرفية لدى أحد المصارف المرتبطة بمنظومة الشركة السورية للمدفوعات الإلكترونية «مدفوعات»، وهي حالياً:',
    'You can again pay phone bills online from your bank account, at any bank linked to the Syrian Electronic Payments company (“Madfouat”). Currently:',
  ),
  banks: [
    L('المصرف التجاري السوري', 'Commercial Bank of Syria'),
    L('المصرف العقاري', 'Real Estate Bank'),
    L('بنك بيمو السعودي الفرنسي', 'Bank BEMO Saudi Fransi'),
    L('بنك البركة', 'Al Baraka Bank'),
    L('بنك سورية الدولي الإسلامي', 'Syria International Islamic Bank'),
  ],
  steps: [
    L('الولوج إلى الموقع الإلكتروني للمصرف أو إلى التطبيق الخاص به على الهاتف الخلوي.', 'Open your bank’s website or mobile app.'),
    L('إدخال رقم الحساب أو اسم المستخدم بالإضافة إلى كلمة السر الخاصة بالحساب.', 'Sign in with your account number or username and password.'),
    L('اختيار خدمات الدفع الإلكتروني.', 'Choose electronic payment services.'),
    L('اختيار مزوّد الخدمة (السورية للاتصالات).', 'Choose the provider: Syrian Telecom.'),
    L('إدخال رقم الخدمة المستثمرة (رقم الهاتف أو اسم المستخدم لخدمة الإنترنت أو رمز الدارة المؤجرة).', 'Enter the service number: phone number, internet username or leased-circuit code.'),
    L('طلب الاستعلام عن المبلغ المستحق.', 'Ask for the amount due.'),
    L('طلب وتأكيد عملية الدفع.', 'Request and confirm the payment.'),
    L('في حال نجاح عملية الدفع ستصلكم رسالة نصية على الهاتف الخلوي إشعاراً بنجاح العملية.', 'When the payment succeeds, you’ll receive a text message confirming it.'),
  ],
  more: L('لمزيد من التفاصيل، يمكنكم مراجعة المصرف الخاص بحسابكم.', 'For more details, contact your bank.'),
};

/* ================================================================ Customer service */
export type Centre = { name: T; phone: string | null; email: string | null };
const C = (ar: string, en: string, phone: string | null, email: string | null): Centre => ({ name: L(`مركز خدمات زبائن ${ar}`, `${en} customer service centre`), phone, email });

/** Customer service centres in Damascus (المركز الهاتفي / هاتف العمل / البريد). */
export const centres: Centre[] = [
  C('الجلاء', 'Al-Jalaa', '3399991', 'dam-jlaa@syriantelecom.sy'),
  C('المهاجرين', 'Al-Muhajireen', '3799991', 'dam-mohagren@syriantelecom.sy'),
  C('النصر', 'Al-Nasr', '2399991', 'dam-nassr@syriantelecom.sy'),
  C('الميدان', 'Al-Midan', '8899991', 'dam-medan@syriantelecom.sy'),
  C('كفر سوسة', 'Kafr Sousa', '2199991', 'dam-kafersosah@syriantelecom.sy'),
  C('ركن الدين', 'Rukn al-Din', '2799991', 'dam-roknalden@syriantelecom.sy'),
  C('برزة والقابون', 'Barzeh and Qaboun', '5199991', 'dam-kabon@syriantelecom.sy'),
  C('المزة', 'Mazzeh', '6199991', 'dam-mazah@syriantelecom.sy'),
  C('دمر', 'Dummar', '3199991', 'dam-domar@syriantelecom.sy'),
  C('باب شرقي', 'Bab Sharqi', '5499991', 'dam-babsharky@syriantelecom.sy'),
  C('اليرموك', 'Yarmouk', '6306001', 'dam-jobar-yarmok@syriantelecom.sy'),
  C('بغداد', 'Baghdad Street', '4499991', 'dam-baghdad@syriantelecom.sy'),
  C('الدويلعة', 'Dwelaa', '4740060', 'dam-jobar-dwelaa@syriantelecom.sy'),
  C('جوبر', 'Jobar', null, null),
];
export const centresCity: T = L('دمشق', 'Damascus');
export const damascusAreaCode = '011';

/** Technical support line 100 (from the site's notices). */
export const supportLine = {
  number: '100',
  title: L('الرقم 100 وسيلتك الأسهل للتواصل معنا', 'Line 100: the easiest way to reach us'),
  lead: L(
    'إذا تعطّل خطك الأرضي أو ظهر عليه تشويش، أو انقطع الإنترنت وأصبح الراوتر يفصل كثيراً، فاتصل فوراً على الرقم 100: خدمة الدعم الفني من السورية للاتصالات.',
    'If your landline is dead or noisy, or your internet keeps dropping and the router disconnects, call 100 right away: Syrian Telecom technical support.',
  ),
  hours: L('خدماتنا على مدار الساعة… وطيلة أيام الأسبوع.', 'Around the clock, every day of the week.'),
  options: [
    { key: '1', label: L('أعطال الهاتف الثابت', 'Landline faults') },
    { key: '2', label: L('أعطال الإنترنت', 'Internet faults') },
  ],
  admin: L('أما الشكوى الإدارية فيمكن تقديمها عبر موقعنا الإلكتروني.', 'Administrative complaints can be made on our website.'),
};

/** Administrative complaints (لديك شكوى). */
export const complaintRules = {
  title: L('شكوى إدارية', 'Administrative complaint'),
  definition: L(
    'هذه الشكوى إدارية فقط، وتُستخدم في حال كانت المعاملة دون المستوى المطلوب أو لم تتم الاستجابة لشكواكم المسجلة على الرقم 100.',
    'This form is for administrative complaints only: when you were not served to the expected standard, or when a complaint you registered on 100 was not resolved.',
  ),
  technical: L('أما الشكوى الفنية، فيرجى تقديمها بالاتصال على الرقم 100.', 'For a technical fault, please call 100.'),
};

/* ================================================================ Announcements */
export const billIssue = {
  title: L('مواعيد إصدار الفواتير', 'Bill issue dates'),
  text: L(
    'صدرت الفواتير الهاتفية عن شهري تموز وآب. يرجى المبادرة للتسديد قبل 2026/10/30 تجنباً للقطع المالي لخدمتي الإنترنت والهاتف الأرضي، علماً أن عملية الإلغاء المالي ستتم في 2026/11/29.',
    'Phone bills for July and August have been issued. Please pay before 30/10/2026 to avoid your internet and landline being cut off for non-payment; financial cancellation takes place on 29/11/2026.',
  ),
  payBy: '2026-10-30',
  cancelOn: '2026-11-29',
};

export const financialCancellations: T = L('لا يوجد إلغاءات مالية حالياً.', 'There are no financial cancellations at the moment.');

export const adslNotice: T = L(
  'نظراً لتزايد الطلب على السرعات العالية من مزوّد خدمة إنترنت تراسل ADSL، وكون سرعة 512 كيلوبت/ثا لم تعد تلبّي احتياجات المشتركين، فقد تم إيقاف منح هذه السرعة للمشتركين الجدد أو التخفيض إليها للمشتركين الحاليين، وتصبح سرعة 1 ميغابت/ثا أقل سرعة يبدأ عندها الاشتراك الجديد.',
  'With demand rising for higher Tarassul ADSL speeds, and 512 kb/s no longer meeting subscribers’ needs, this speed is no longer offered to new subscribers or as a downgrade for existing ones. 1 Mb/s is now the lowest speed for a new subscription.',
);

/** Area-code changes (تعديل النداء القطري). */
export const areaCodeIntro: T = L(
  'ستقوم الشركة السورية للاتصالات بتعديل النداء القطري لبعض المحافظات وفقاً لما يلي:',
  'Syrian Telecom is changing the area code for some governorates, as follows:',
);
export const areaCodeChanges: { governorate: T; from: string; to: string; date: string }[] = [
  { governorate: L('دير الزور', 'Deir ez-Zor'), from: '051', to: '024', date: '2025-10-12' },
  { governorate: L('حمص', 'Homs'), from: '031', to: '012', date: '2025-10-22' },
  { governorate: L('حماة', 'Hama'), from: '033', to: '013', date: '2025-11-02' },
  { governorate: L('طرطوس', 'Tartus'), from: '043', to: '018', date: '2025-11-16' },
  { governorate: L('اللاذقية', 'Latakia'), from: '041', to: '017', date: '2025-11-26' },
];

export const tenders: { requester: T; published: string }[] = [{ requester: L('الإدارة المركزية', 'Central administration'), published: '2026-10-26' }];
