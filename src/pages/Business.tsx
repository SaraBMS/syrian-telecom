import { useTr } from '../i18n/locale';
import { PageHero, ButtonLink } from '../components/ui';
import { Section, PageNav, ItemGrid, Pills, Notice } from '../components/kit';
import { businessFeatures, premiumNumbers, internetServices, leasedCircuits, otherBusinessServices } from '../content/official';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';

const nav = [
  { id: 'features', label: { ar: 'ميزات الأعمال', en: 'Business features' } },
  { id: 'internet', label: { ar: 'خدمة الإنترنت', en: 'Internet' } },
  { id: 'leased', label: { ar: 'الدارات المؤجرة', en: 'Leased circuits' } },
  { id: 'other', label: { ar: 'خدمات أخرى', en: 'Other services' } },
];

export default function Business() {
  const tr = useTr();
  useDocumentTitle({ ar: 'أعمال', en: 'Business' });
  return (
    <>
      <PageHero
        title={tr({ ar: 'أعمال', en: 'Business' })}
        lede={tr({
          ar: 'ميزات الهاتف للمؤسسات، والإنترنت، والدارات المؤجرة، وخدمات البنى التحتية.',
          en: 'Phone features for organisations, internet, leased circuits and infrastructure services.',
        })}
      >
        <ButtonLink to="/support/centers" icon="building">
          {tr({ ar: 'مراكز خدمات الزبائن', en: 'Service centres' })}
        </ButtonLink>
      </PageHero>
      <PageNav items={nav} />

      <Section id="features" icon="building" eyebrow={tr({ ar: 'ميزات الأعمال', en: 'Business features' })} title={tr({ ar: 'ميزات هاتفية لمؤسستك', en: 'Phone features for your organisation' })}>
        <ItemGrid items={businessFeatures} icon="check" cols={4} />
        <h3 className="kx-sub">{tr({ ar: 'باقات الميزات: الأرقام المميزة', en: 'Feature packages: premium numbers' })}</h3>
        <Pills items={premiumNumbers} icon="check" />
      </Section>

      <Section id="internet" tone="navy" icon="globe" eyebrow={tr({ ar: 'خدمة الإنترنت', en: 'Internet service' })} title={tr({ ar: 'الوصل المباشر إلى الإنترنت عن طريق الـ POP', en: 'Direct internet access via POP' })} lede={tr({ ar: 'النفاذ المباشر إلى شبكة الإنترنت بسرعات عالية.', en: 'Direct access to the internet at high speeds.' })}>
        <ItemGrid items={internetServices} icon="wifi" />
      </Section>

      <Section id="leased" icon="leased" eyebrow={tr({ ar: 'الدارات المؤجرة', en: 'Leased circuits' })} title={tr({ ar: 'دارات بكل السعات', en: 'Circuits at every capacity' })} lede={tr({ ar: 'من الدارات النحاسية إلى STM64 ومنافذ Ethernet حتى 10 Gb/s.', en: 'From copper circuits to STM64 and Ethernet ports up to 10 Gb/s.' })}>
        <ItemGrid items={leasedCircuits} icon="leased" />
      </Section>

      <Section id="other" tone="paper" icon="globe" eyebrow={tr({ ar: 'خدمات أخرى', en: 'Other services' })} title={tr({ ar: 'الفاكس والبرق والبنى التحتية', en: 'Fax, telegraph and infrastructure' })}>
        <ItemGrid items={otherBusinessServices} icon="check" />
        <div style={{ marginBlockStart: '1.25rem' }}>
          <Notice icon="pin">{tr({ ar: 'للاشتراك بأي من خدمات الأعمال، راجع مركز خدمات الزبائن.', en: 'To subscribe to any business service, visit a customer service centre.' })}</Notice>
        </div>
      </Section>
    </>
  );
}
