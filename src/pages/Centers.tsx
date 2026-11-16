import { useTr } from '../i18n/locale';
import { PageHero, ButtonLink } from '../components/ui';
import { Section, DataTable, NumberCard } from '../components/kit';
import { contact } from '../content/site';
import { centres, centresCity, damascusAreaCode, supportLine } from '../content/official';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';

export default function Centers() {
  const tr = useTr();
  useDocumentTitle({ ar: 'مراكز خدمات الزبائن', en: 'Customer service centres' });
  const mapQuery = encodeURIComponent('Fayez Mansour St, Mazzeh, Damascus');
  return (
    <>
      <PageHero
        crumbs={[{ to: '/citizen-centre', label: { ar: 'مركز خدمة المواطن', en: 'Citizen service centre' } }]}
        title={tr({ ar: 'مراكز خدمات الزبائن', en: 'Customer service centres' })}
        lede={tr({
          ar: 'هاتف وبريد كل مركز، لتتواصل مع مركزك مباشرة.',
          en: 'Every centre’s phone and email, so you can reach yours directly.',
        })}
      >
        <ButtonLink to={`https://www.openstreetmap.org/search?query=${mapQuery}`} variant="on-dark" icon="pin">
          {tr(contact.address)}
        </ButtonLink>
      </PageHero>

      <Section
        id="damascus"
        icon="building"
        eyebrow={tr(centresCity)}
        title={tr({ ar: 'مراكز خدمات الزبائن في دمشق', en: 'Customer service centres in Damascus' })}
        lede={tr({ ar: `الأرقام ضمن دمشق؛ من خارجها أضف الرمز ${damascusAreaCode}.`, en: `Numbers are local to Damascus; from elsewhere, add ${damascusAreaCode}.` })}
      >
        <DataTable
          caption={{ ar: 'مراكز خدمات الزبائن في دمشق', en: 'Customer service centres in Damascus' }}
          rows={centres}
          search={{
            placeholder: { ar: 'ابحث عن مركز…', en: 'Find a centre…' },
            match: (r, q) => (r.name.ar + ' ' + r.name.en).toLowerCase().includes(q),
          }}
          columns={[
            { key: 'n', label: { ar: 'المركز', en: 'Centre' }, render: (r) => tr(r.name), primary: true },
            {
              key: 'p',
              label: { ar: 'هاتف العمل', en: 'Phone' },
              nowrap: true,
              render: (r) => (r.phone ? <a className="num" href={`tel:${damascusAreaCode}${r.phone}`}>{r.phone}</a> : '—'),
            },
            {
              key: 'e',
              label: { ar: 'البريد الإلكتروني', en: 'Email' },
              render: (r) => (r.email ? <a href={`mailto:${r.email}`} dir="ltr">{r.email}</a> : '—'),
            },
          ]}
        />
      </Section>

      <Section tone="paper" icon="phone" eyebrow={tr({ ar: 'بالهاتف', en: 'By phone' })} title={tr({ ar: 'نحن على الخط', en: 'We’re on the line' })}>
        <div className="kx-two">
          <NumberCard number={supportLine.number} icon="wrench" tone="navy" title={tr({ ar: 'الدعم الفني', en: 'Technical support' })} body={tr(supportLine.hours)} />
          <NumberCard number={contact.hotline} icon="headset" title={tr({ ar: 'خدمة الزبائن', en: 'Customer service' })} />
        </div>
      </Section>
    </>
  );
}
