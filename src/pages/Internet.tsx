import { LLink, useTr } from '../i18n/locale';
import { PageHero, ButtonLink, MoreLink, SectionHead } from '../components/ui';
import { Section, ItemGrid, Pills } from '../components/kit';
import { internetServices, fibernetGovernorates, fibernetHowTo } from '../content/official';
import { Icon } from '../components/Icon';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Products.css';

export default function Internet() {
  const tr = useTr();
  useDocumentTitle({ ar: 'الإنترنت', en: 'Internet' });
  return (
    <>
      <PageHero
        title={tr({ ar: 'إنترنت لبيتك', en: 'Internet for your home' })}
        lede={tr({
          ar: 'طريقتان للاتصال: الألياف الضوئية مع فايبر نت، أو خط هاتفك الثابت مع تراسل ADSL. ما يصل إليك يعتمد على منطقتك وخطك.',
          en: 'Two ways to connect: fibre with FiberNet, or your landline with Tarassul ADSL. What you can get depends on your area and your line.',
        })}
      >
        <ButtonLink to="/availability" icon="signal">
          {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
        </ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap paths">
          <LLink to="/internet/fibernet" className="path path--fibre">
            <svg className="path__lines" viewBox="0 0 400 300" fill="none" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} d={`M0 ${300 - i * 6} C 160 ${260 - i * 14}, 260 ${150 - i * 18}, 400 ${20 - i * 22}`} stroke={i === 4 ? '#F7A93F' : '#9EBDFF'} strokeOpacity={i === 4 ? 0.9 : 0.35} strokeWidth={i === 4 ? 2 : 1} />
              ))}
            </svg>
            <div>
              <h2 className="path__title">{tr({ ar: 'فايبر نت', en: 'FiberNet' })}</h2>
              <p className="path__body">
                {tr({
                  ar: 'إنترنت عبر الألياف الضوئية بأربع باقات: Lite وVIP وVIP+ وPremium، بسرعات تصل إلى 100 ميغابت/ثا.',
                  en: 'Fibre internet in four packages, Lite, VIP, VIP+ and Premium, with speeds up to 100 Mbps.',
                })}
              </p>
            </div>
            <span className="path__go">
              <span>{tr({ ar: 'اكتشف فايبر نت', en: 'Explore FiberNet' })}</span>
              <Icon name="arrow" size={20} />
            </span>
          </LLink>

          <LLink to="/internet/adsl" className="path path--adsl">
            <div>
              <h2 className="path__title">{tr({ ar: 'تراسل ADSL', en: 'Tarassul ADSL' })}</h2>
              <p className="path__body">
                {tr({
                  ar: 'إنترنت عبر خط هاتفك الثابت، حيث تتوفر بوابة شاغرة على المقسم الذي يخدم خطك.',
                  en: 'Internet over your landline, wherever a free port is available at the exchange that serves your line.',
                })}
              </p>
            </div>
            <span className="path__go">
              <span>{tr({ ar: 'عن تراسل ADSL', en: 'About Tarassul ADSL' })}</span>
              <Icon name="arrow" size={20} />
            </span>
          </LLink>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <SectionHead
            title={tr({ ar: 'لست متأكداً من أين تبدأ؟', en: 'Not sure where to start?' })}
            lede={tr({ ar: 'ثلاث طرق سريعة للوصول إلى القرار الصحيح.', en: 'Three quick ways to the right decision.' })}
          />
          <ul role="list" className="rows">
            <li>
              <span className="rows__title">{tr({ ar: 'ما المتاح لي؟', en: 'What can I get?' })}</span>
              <span className="rows__body">{tr({ ar: 'أدخل رقم هاتفك الثابت أو منطقتك لترى الخدمات المتاحة.', en: 'Enter your landline number or area to see which services are available.' })}</span>
              <MoreLink to="/availability">{tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}</MoreLink>
            </li>
            <li>
              <span className="rows__title">{tr({ ar: 'ما الفرق بين الباقات؟', en: 'How do packages differ?' })}</span>
              <span className="rows__body">{tr({ ar: 'باقات فايبر نت الأربع جنباً إلى جنب.', en: 'The four FiberNet packages side by side.' })}</span>
              <MoreLink to="/internet/compare">{tr({ ar: 'قارن الباقات', en: 'Compare packages' })}</MoreLink>
            </li>
            <li>
              <span className="rows__title">{tr({ ar: 'أيها يناسبني؟', en: 'Which one suits me?' })}</span>
              <span className="rows__body">{tr({ ar: 'أخبرنا كيف تستخدم الإنترنت ونقترح باقة.', en: 'Tell us how you use the internet and we’ll suggest a package.' })}</span>
              <MoreLink to="/internet/compare#choose">{tr({ ar: 'ساعدني في الاختيار', en: 'Help me choose' })}</MoreLink>
            </li>
          </ul>
        </div>
      </section>

      <Section
        id="services"
        icon="wifi"
        eyebrow={tr({ ar: 'خدمة الإنترنت', en: 'Internet service' })}
        title={tr({ ar: 'خدمات الإنترنت من السورية للاتصالات', en: 'Internet services from Syrian Telecom' })}
      >
        <ItemGrid items={internetServices} icon="wifi" />
      </Section>

      <Section
        id="fibernet-locations"
        tone="paper"
        icon="pin"
        eyebrow={tr({ ar: 'فايبر نت', en: 'FiberNet' })}
        title={tr({ ar: 'أماكن توفر خدمة الفايبر نت', en: 'Where FiberNet is available' })}
        lede={tr(fibernetHowTo)}
      >
        <Pills items={fibernetGovernorates} icon="pin" />
      </Section>

      <section className="section">
        <div className="wrap">
          <div className="band">
            <div>
              <h2>{tr({ ar: 'مشترك في الإنترنت لدينا؟', en: 'Already have internet with us?' })}</h2>
              <p>
                {tr({
                  ar: 'استعلم عن فاتورتك، أو أدر اشتراك تراسل من الخدمة الذاتية، أو بلّغ عن عطل في الاتصال.',
                  en: 'Check your bill, manage your Tarassul subscription through self-service, or report a connection fault.',
                })}
              </p>
            </div>
            <div className="band__actions">
              <ButtonLink to="/support/complaint" variant="secondary" icon="wrench">
                {tr({ ar: 'بلّغ عن عطل', en: 'Report a fault' })}
              </ButtonLink>
              <MoreLink to="/e-services">{tr({ ar: 'الخدمات الإلكترونية', en: 'E-services' })}</MoreLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
