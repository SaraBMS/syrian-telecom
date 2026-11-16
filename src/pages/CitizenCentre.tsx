import { useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Section, ItemGrid, NumberCard } from '../components/kit';
import { contact } from '../content/site';
import { citizenCentre } from '../content/sitemap';
import { supportLine } from '../content/official';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';

/** مركز خدمة المواطن: every way to reach Syrian Telecom, in one place. */
export default function CitizenCentre() {
  const tr = useTr();
  useDocumentTitle(citizenCentre.label);
  return (
    <>
      <PageHero
        title={tr(citizenCentre.label)}
        lede={tr({ ar: 'مراكز خدمات الزبائن، والأرقام التي تهمك، والشكاوى.', en: 'Customer service centres, important numbers and complaints.' })}
      />
      <Section id="lines" icon="phone" eyebrow={tr({ ar: 'على مدار الساعة', en: 'Around the clock' })} title={tr(supportLine.title)} lede={tr(supportLine.lead)}>
        <div className="kx-two">
          <NumberCard number={supportLine.number} icon="wrench" tone="navy" title={tr({ ar: 'الدعم الفني', en: 'Technical support' })} body={tr(supportLine.hours)} />
          <NumberCard number={contact.hotline} icon="headset" title={tr({ ar: 'خدمة الزبائن', en: 'Customer service' })} />
        </div>
      </Section>
      <Section id="help" tone="paper" icon="question" eyebrow={tr({ ar: 'الدعم والمساعدة', en: 'Support & help' })} title={tr({ ar: 'كيف نساعدك؟', en: 'How can we help?' })}>
        <ItemGrid items={citizenCentre.items} icon="headset" cols={4} />
      </Section>
    </>
  );
}
