'use client';

import { LLink, useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Icon } from '../components/Icon';
import { Section, NumberCard } from '../components/kit';
import { pendingPages } from '../content/sitemap';
import { contact } from '../content/site';
import NotFound from './NotFound';
import './pages.css';
import './Service.css';

/**
 * A page that exists in the official site's structure but whose detailed
 * content has not been published yet (e.g. IT services). No content is
 * invented: the page tells visitors how to ask about the service right now
 * (call 199 or visit a centre) and links to the rest of its section, so it
 * never reads as an empty "under construction" page.
 */
/** `path` is the page path without locale, e.g. "it-services". */
export default function SectionPage({ path }: { path: string }) {
  const tr = useTr();
  const entry = pendingPages.find((p) => p.path === path);
  if (!entry) return <NotFound />;
  const siblings = entry.section.items.filter((it) => it.to.replace(/^\//, '') !== path);
  const crumbs = entry.section.to === `/${path}` ? [] : [{ to: entry.section.to, label: entry.section.label }];

  return (
    <>
      <PageHero
        title={tr(entry.label)}
        crumbs={crumbs}
        lede={tr({
          ar: 'لمعرفة تفاصيل الخدمة وشروط الاشتراك، تواصل معنا أو زر أقرب مركز خدمة زبائن.',
          en: 'For service details and how to subscribe, contact us or visit your nearest service centre.',
        })}
      />
      <Section id="ask" icon="headset" eyebrow={tr({ ar: 'نحن هنا للمساعدة', en: 'We’re here to help' })} title={tr({ ar: 'اسألنا عن الخدمة', en: 'Ask us about this service' })}>
        <div className="kx-two">
          <NumberCard
            number={contact.hotline}
            icon="headset"
            tone="navy"
            title={tr({ ar: 'خدمة الزبائن', en: 'Customer service' })}
            body={tr({ ar: 'اتصل بنا واسأل عن تفاصيل الخدمة.', en: 'Call us for the service details.' })}
          />
          <LLink to="/support/centers" className="kx-number">
            <span className="kx-number__icon" aria-hidden="true">
              <Icon name="pin" size={22} />
            </span>
            <span className="kx-number__title">{tr({ ar: 'مراكز خدمات الزبائن', en: 'Service centres' })}</span>
            <span className="kx-number__body">{tr({ ar: 'اعثر على أقرب مركز إليك وقدّم طلبك مباشرة.', en: 'Find the centre nearest you and apply in person.' })}</span>
          </LLink>
        </div>
      </Section>
      {siblings.length > 0 && (
        <Section id="more" tone="paper" eyebrow={tr({ ar: 'خدمات أخرى', en: 'More services' })} title={tr(entry.section.label)}>
          <div className="tiles">
            {siblings.map((s) => (
              <LLink key={s.to + tr(s.label)} to={s.to} className="tile">
                <span className="tile__title">{tr(s.label)}</span>
                <Icon name="chevron" size={16} />
              </LLink>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
