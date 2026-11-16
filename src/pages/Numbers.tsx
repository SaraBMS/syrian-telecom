import { useLocale, useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Section, DataTable, NumberCard } from '../components/kit';
import { contact } from '../content/site';
import { supportLine } from '../content/official';
import { dialCodes } from '../content/official/dialCodes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';

/** أرقام تهمك: service numbers and international dialling codes. */
export default function Numbers() {
  const tr = useTr();
  const locale = useLocale();
  useDocumentTitle({ ar: 'أرقام تهمك', en: 'Important numbers' });
  return (
    <>
      <PageHero
        crumbs={[{ to: '/citizen-centre', label: { ar: 'مركز خدمة المواطن', en: 'Citizen service centre' } }]}
        title={tr({ ar: 'أرقام تهمك', en: 'Important numbers' })}
        lede={tr({ ar: 'الأرقام الخدمية ورموز النداء الدولي.', en: 'Service numbers and international dialling codes.' })}
      />

      <Section id="service" icon="phone" eyebrow={tr({ ar: 'الأرقام الخدمية', en: 'Service numbers' })} title={tr({ ar: 'اتصل بنا', en: 'Call us' })}>
        <div className="kx-two">
          <NumberCard
            number={supportLine.number}
            icon="wrench"
            tone="navy"
            title={tr({ ar: 'الدعم الفني', en: 'Technical support' })}
            body={
              <>
                {supportLine.options.map((o) => (
                  <span key={o.key} style={{ display: 'block' }}>
                    <bdi className="num">100 → {o.key}</bdi> {tr(o.label)}
                  </span>
                ))}
                {tr(supportLine.hours)}
              </>
            }
          />
          <NumberCard number={contact.hotline} icon="headset" title={tr({ ar: 'خدمة الزبائن', en: 'Customer service' })} />
        </div>
      </Section>

      <Section
        id="codes"
        tone="paper"
        icon="globe"
        eyebrow={tr({ ar: 'رموز النداء', en: 'Dialling codes' })}
        title={tr({ ar: 'رموز النداء الدولي', en: 'International dialling codes' })}
        lede={tr({ ar: 'ابحث باسم البلد أو برمز النداء.', en: 'Search by country or by code.' })}
      >
        <DataTable
          caption={{ ar: 'رموز النداء الدولي', en: 'International dialling codes' }}
          rows={dialCodes}
          pageSize={24}
          search={{
            placeholder: { ar: 'ابحث عن بلد أو رمز…', en: 'Search a country or code…' },
            match: (r, q) => r.ar.includes(q) || r.en.toLowerCase().includes(q) || r.capital.includes(q) || r.code.includes(q),
          }}
          columns={[
            { key: 'c', label: { ar: 'البلد', en: 'Country' }, render: (r) => tr({ ar: r.ar, en: r.en }), primary: true },
            // capitals are published in Arabic only
            ...(locale === 'ar' ? [{ key: 'cap', label: { ar: 'العاصمة', en: 'Capital' }, render: (r: (typeof dialCodes)[number]) => r.capital }] : []),
            { key: 'code', label: { ar: 'النداء', en: 'Code' }, render: (r) => <bdi className="num">{r.code}</bdi>, nowrap: true },
          ]}
        />
      </Section>
    </>
  );
}
