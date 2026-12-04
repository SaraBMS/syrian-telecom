'use client';

import { LLink, useTr, type T } from '@/i18n/locale';
import { Icon, type IconName } from '@/components/Icon';
import { useScrollProgress, useReveal } from '@/motion/hooks';
import { contact } from '@/content/site';
import mobileImg from '@/assets/mobile.jpg';

export function CustomerService() {
  const tr = useTr();
  const reveal = useReveal<HTMLDivElement>(0.15);
  const art = useScrollProgress<HTMLDivElement>('view', undefined, true);
  const tasks: { to: string; icon: IconName; label: T }[] = [
    { to: '/e-services#pay', icon: 'card', label: { ar: 'تسديد الفاتورة', en: 'Pay your bill' } },
    { to: '/e-services/bill', icon: 'bill', label: { ar: 'الاستعلام عن الفاتورة', en: 'Check your bill' } },
    { to: '/support/track', icon: 'track', label: { ar: 'تابع طلبك', en: 'Track your request' } },
    { to: '/support/complaint', icon: 'wrench', label: { ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' } },
    { to: '/support/centers', icon: 'pin', label: { ar: 'مراكز خدمات الزبائن', en: 'Service centres' } },
    { to: '/support/faq', icon: 'question', label: { ar: 'أسئلة شائعة', en: 'FAQs' } },
  ];
  return (
    <section className="cs" data-tone="dark" aria-labelledby="cs-title">
      <div className="wrap">
        <div className="cs__card">
          {/* the phone photograph, fading into the navy card on the end side */}
          <div ref={art} className="cs__photo" aria-hidden="true">
            <img src={mobileImg.src} alt="" width={1645} height={640} loading="lazy" decoding="async" />
          </div>
          {/* glass rim along the card's curved edge */}
          <svg className="cs__rim" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="cs-rim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="0.55" stopColor="#DCE7FF" stopOpacity="0.55" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path d="M 0 96 C 30 94, 62 91, 92 86 Q 100 84.5 100 77 V 6" fill="none" stroke="url(#cs-rim)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>

          <div ref={reveal} className="cs__content">
            <p className="eyebrow cs__eyebrow reveal-up">{tr({ ar: 'خدمة الزبائن', en: 'Customer service' })}</p>
            <h2 id="cs-title" className="cs__title reveal-up" style={{ ['--i' as string]: 1 }}>
              {tr({ ar: 'وصول سريع إلى خدماتك', en: 'Quick access to your services' })}
            </h2>
            <p className="cs__lede reveal-up" style={{ ['--i' as string]: 2 }}>
              {tr({ ar: 'تابع فاتورتك وطلباتك واحصل على المساعدة بسهولة.', en: 'Follow your bill and requests, and get help with ease.' })}
            </p>
            <ul role="list" className="cs__tasks">
              {tasks.map((t, k) => (
                <li key={t.to} className="reveal-up" style={{ ['--i' as string]: k + 3 }}>
                  <LLink to={t.to} className="cs-task">
                    <span className="cs-task__icon" aria-hidden="true">
                      <Icon name={t.icon} size={23} />
                    </span>
                    <span className="cs-task__label">{tr(t.label)}</span>
                  </LLink>
                </li>
              ))}
            </ul>
            <div className="cs__actions reveal-up" style={{ ['--i' as string]: 9 }}>
              <LLink to="/citizen-centre" className="cs__go">
                <span>{tr({ ar: 'اذهب إلى الخدمات', en: 'Go to services' })}</span>
                <span className="cs__go-icon" aria-hidden="true">
                  <Icon name="arrow" size={20} />
                </span>
              </LLink>
              <a className="cs__call" href={`tel:${contact.hotline}`}>
                <Icon name="phone" size={20} />
                <span className="num">{contact.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 7. News + campaign */
