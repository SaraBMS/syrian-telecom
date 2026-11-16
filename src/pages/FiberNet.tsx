import { useTr } from '../i18n/locale';
import { PageHero, ButtonLink, MoreLink, SectionHead, JourneyLine } from '../components/ui';
import { Icon, type IconName } from '../components/Icon';
import { fibernetTiers } from '../content/catalog';
import { TierCard } from './ProductParts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Products.css';

export default function FiberNet() {
  const tr = useTr();
  useDocumentTitle({ ar: 'فايبر نت', en: 'FiberNet' });
  const points: { icon: IconName; title: { ar: string; en: string }; body: { ar: string; en: string } }[] = [
    {
      icon: 'fiber',
      title: { ar: 'الضوء بدل النحاس', en: 'Light instead of copper' },
      body: { ar: 'تنتقل البيانات نبضات ضوئية عبر الألياف، لا إشارات كهربائية عبر خط الهاتف.', en: 'Data travels as pulses of light through glass fibre, not as electrical signals over a phone line.' },
    },
    {
      icon: 'signal',
      title: { ar: 'سرعة تصل إلى 100 ميغابت/ثا', en: 'Speeds up to 100 Mbps' },
      body: { ar: 'في باقة Premium، أعلى باقات فايبر نت.', en: 'On Premium, the top FiberNet package.' },
    },
    {
      icon: 'router',
      title: { ar: 'باقة لكل طريقة استخدام', en: 'A package for every kind of use' },
      body: { ar: 'من التصفح اليومي إلى بيت مليء بالأجهزة المتصلة.', en: 'From everyday browsing to a house full of connected devices.' },
    },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ to: '/internet', label: { ar: 'الإنترنت', en: 'Internet' } }]}
        title={tr({ ar: 'فايبر نت', en: 'FiberNet' })}
        lede={tr({
          ar: 'إنترنت الألياف الضوئية من السورية للاتصالات، بأربع باقات وسرعات تصل إلى 100 ميغابت/ثا.',
          en: 'Fibre internet from Syrian Telecom, in four packages with speeds up to 100 Mbps.',
        })}
      >
        <ButtonLink to="/availability" icon="signal">
          {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
        </ButtonLink>
        <ButtonLink to="/internet/compare" variant="on-dark">
          {tr({ ar: 'قارن الباقات', en: 'Compare packages' })}
        </ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap explain">
          <div>
            <h2 className="h-section">{tr({ ar: 'ما الذي يجعل الألياف مختلفة', en: 'What makes fibre different' })}</h2>
            <ul role="list" className="explain__points">
              {points.map((p) => (
                <li key={p.icon}>
                  <Icon name={p.icon} size={26} />
                  <div>
                    <strong>{tr(p.title)}</strong>
                    <span>{tr(p.body)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="explain__art" aria-hidden="true">
            <svg viewBox="0 0 500 400" fill="none">
              {Array.from({ length: 14 }, (_, i) => {
                const s = i - 7;
                return (
                  <path
                    key={i}
                    d={`M-20 ${330 + s * 3} C 160 ${300 + s * 8}, 300 ${200 + s * 16}, 520 ${60 + s * 24}`}
                    stroke={i === 6 || i === 10 ? '#F7A93F' : '#9EBDFF'}
                    strokeOpacity={i === 6 || i === 10 ? 0.9 : 0.3}
                    strokeWidth={i === 6 || i === 10 ? 2 : 1}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <SectionHead
            title={tr({ ar: 'الباقات الأربع', en: 'The four packages' })}
            lede={tr({
              ar: 'كل باقة خطوة أعلى من سابقتها. الأسعار وتفاصيل التركيب تُؤكَّد عند التحقق من التوفر في منطقتك.',
              en: 'Each package is a step up from the last. Prices and installation details are confirmed when you check availability in your area.',
            })}
          />
          <div className="tier-grid">
            {fibernetTiers.map((t) => (
              <TierCard key={t.slug} tier={t} highlight={t.rank === 4} />
            ))}
          </div>
          <p className="compare-note">
            <MoreLink to="/internet/compare">{tr({ ar: 'قارنها جنباً إلى جنب', en: 'Compare them side by side' })}</MoreLink>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split__intro">
            <h2 className="h-section">{tr({ ar: 'كيف تحصل على فايبر نت', en: 'How to get FiberNet' })}</h2>
            <p className="lede">
              {tr({
                ar: 'أربع خطوات من التحقق إلى الاتصال. ابدأ بالأولى الآن.',
                en: 'Four steps from checking to connected. Start the first one now.',
              })}
            </p>
            <div>
              <ButtonLink to="/availability" icon="signal">
                {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
              </ButtonLink>
            </div>
          </div>
          <JourneyLine
            steps={[
              { title: { ar: 'تحقق من التوفر', en: 'Check availability' }, body: { ar: 'برقم هاتفك الثابت أو بمنطقتك.', en: 'With your landline number or your area.' } },
              { title: { ar: 'اختر باقتك', en: 'Choose a package' }, body: { ar: 'قارن الباقات أو دعنا نقترح عليك.', en: 'Compare packages or let us suggest one.' } },
              { title: { ar: 'قدّم طلبك', en: 'Apply' }, body: { ar: 'في أقرب مركز خدمة زبائن أو عبر 199.', en: 'At your nearest service centre or on 199.' } },
              { title: { ar: 'التركيب والتفعيل', en: 'Installation and activation' }, body: { ar: 'احتفظ برقم طلبك لمتابعته.', en: 'Keep your request number to follow it up.' } },
            ]}
          />
        </div>
      </section>
    </>
  );
}
