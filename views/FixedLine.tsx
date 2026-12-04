'use client';

import { useState } from 'react';
import { useLocale, useTr } from '../i18n/locale';
import { PageHero, ButtonLink } from '../components/ui';
import { Icon } from '../components/Icon';
import { Section, PageTabs, ItemGrid, Pills, DataTable, formatDate } from '../components/kit';
import { fixedServices, fixedFeatures, premiumNumbers, rateTypes, intlRates, areaCodeChanges, supportLine } from '../content/official';
import './pages.css';
import './FixedLine.css';

const nav = [
  { id: 'services', label: { ar: 'الخدمات', en: 'Services' } },
  { id: 'rates', label: { ar: 'أجور الدقائق', en: 'Call rates' } },
  { id: 'features', label: { ar: 'الميزات', en: 'Features' } },
  { id: 'codes', label: { ar: 'تعديل النداء القطري', en: 'Area codes' } },
];

export default function FixedLine() {
  const tr = useTr();
  const locale = useLocale();
  const [band, setBand] = useState(0);
  const current = intlRates.tiers[band];

  return (
    <>
      <PageHero
        title={tr({ ar: 'الهاتف الثابت', en: 'Landline' })}
        lede={tr({
          ar: 'خدمات الهاتف الثابت وميزاته وأجور مكالماته، كما تنشرها السورية للاتصالات.',
          en: 'Landline services, features and call rates, as published by Syrian Telecom.',
        })}
      >
        <ButtonLink to="/e-services/bill" icon="bill">
          {tr({ ar: 'استعلم عن فاتورتك', en: 'Check your bill' })}
        </ButtonLink>
        <ButtonLink to={`tel:${supportLine.number}`} variant="on-dark" icon="wrench">
          {tr({ ar: 'عطل في الخط؟ اتصل على 100', en: 'Line fault? Call 100' })}
        </ButtonLink>
      </PageHero>

      <PageTabs items={nav}>
        <Section
          id="services"
          icon="phone"
          eyebrow={tr({ ar: 'خدمات الهاتف الثابت', en: 'Landline services' })}
          title={tr({ ar: 'كل ما يخص خطك', en: 'Everything for your line' })}
          lede={tr({ ar: 'تُطلب هذه الخدمات في مركز خدمات الزبائن.', en: 'Request these services at a customer service centre.' })}
          aside={
            <ButtonLink to="/support/centers" variant="secondary" icon="pin">
              {tr({ ar: 'مراكز خدمات الزبائن', en: 'Service centres' })}
            </ButtonLink>
          }
        >
          <ItemGrid items={fixedServices} icon="phone" />
        </Section>

        <Section
          id="rates"
          tone="paper"
          icon="clock"
          eyebrow={tr({ ar: 'أجور دقائق الهاتف الثابت', en: 'Landline call rates' })}
          title={tr({ ar: 'أجور المكالمات الدولية', en: 'International call rates' })}
          lede={
            <>
              {tr(intlRates.currency)} · {tr({ ar: 'اعتباراً من', en: 'from' })} <time dateTime={intlRates.effective}>{formatDate(intlRates.effective, locale)}</time>
            </>
          }
        >
          <div className="fl-rates">
            <div className="fl-bands" role="tablist" aria-label={tr({ ar: 'فئات الدول', en: 'Country bands' })}>
              {intlRates.tiers.map((t, k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={band === k}
                  aria-controls="fl-band-panel"
                  className="fl-band"
                  onClick={() => setBand(k)}
                >
                  <span className="fl-band__name">{tr(t.tier)}</span>
                  <span className="fl-band__price num">{t.price}</span>
                  <span className="fl-band__unit">{tr({ ar: 'ل.س / دقيقة', en: 'SYP / min' })}</span>
                </button>
              ))}
            </div>
            <div id="fl-band-panel" role="tabpanel" className="fl-panel" aria-live="polite">
              <div className="fl-panel__head">
                <p className="fl-panel__title">
                  {tr({ ar: 'الفئة', en: '' })} {tr(current.tier)}
                </p>
                <p className="fl-panel__price">
                  <span className="num">{current.price}</span> {tr({ ar: 'ل.س للدقيقة', en: 'SYP per minute' })}
                </p>
              </div>
              <p className="fl-panel__countries" lang="ar" dir="rtl">
                {current.countries}
              </p>
              {locale === 'en' && <p className="fl-panel__note">Country names as published, in Arabic.</p>}
            </div>
          </div>

          <h3 className="kx-sub">{tr({ ar: 'أنواع الأجور', en: 'Rate types' })}</h3>
          <ItemGrid items={rateTypes} icon="clock" cols={4} />
          <p className="fl-ask">
            <Icon name="info" size={18} />
            {tr({
              ar: 'لأجور المكالمات المحلية والقطرية ومن الثابت إلى الخلوي، اسأل في مركز خدمة الزبائن.',
              en: 'For local, national and landline-to-mobile rates, ask at a customer service centre.',
            })}
          </p>
        </Section>

        <Section
          id="features"
          icon="signal"
          eyebrow={tr({ ar: 'ميزات الهاتف الثابت', en: 'Landline features' })}
          title={tr({ ar: 'ميزات تجعل خطك أذكى', en: 'Features that make your line smarter' })}
        >
          <ItemGrid items={fixedFeatures} icon="check" cols={4} />
          <h3 className="kx-sub">{tr({ ar: 'باقات الميزات الهاتفية: الأرقام المميزة', en: 'Feature packages: premium numbers' })}</h3>
          <Pills items={premiumNumbers} icon="check" />
        </Section>

        <Section
          id="codes"
          tone="paper"
          icon="info"
          eyebrow={tr({ ar: 'إعلان', en: 'Announcement' })}
          title={tr({ ar: 'تعديل النداء القطري', en: 'Area code changes' })}
          lede={tr({ ar: 'تعدّل السورية للاتصالات النداء القطري لبعض المحافظات وفق الجدول التالي:', en: 'Syrian Telecom is changing the area codes of some governorates as follows:' })}
        >
          <DataTable
            caption={{ ar: 'تعديل النداء القطري', en: 'Area code changes' }}
            rows={areaCodeChanges}
            columns={[
              { key: 'g', label: { ar: 'المحافظة', en: 'Governorate' }, render: (r) => tr(r.governorate), primary: true },
              { key: 'from', label: { ar: 'الكود القديم', en: 'Old code' }, render: (r) => <s className="num">{r.from}</s> },
              { key: 'to', label: { ar: 'الكود الجديد', en: 'New code' }, render: (r) => <strong className="num fl-new">{r.to}</strong> },
              { key: 'd', label: { ar: 'تاريخ التعديل', en: 'From' }, render: (r) => <time dateTime={r.date}>{formatDate(r.date, locale)}</time>, nowrap: true },
            ]}
          />
        </Section>
      </PageTabs>
    </>
  );
}
