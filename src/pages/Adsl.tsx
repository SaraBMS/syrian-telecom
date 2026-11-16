import { useTr } from '../i18n/locale';
import { PageHero, ButtonLink, MoreLink, JourneyLine, Notice } from '../components/ui';
import { LinkTile } from './ProductParts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Products.css';

export default function Adsl() {
  const tr = useTr();
  useDocumentTitle({ ar: 'تراسل ADSL', en: 'Tarassul ADSL' });
  return (
    <>
      <PageHero
        crumbs={[{ to: '/internet', label: { ar: 'الإنترنت', en: 'Internet' } }]}
        title={tr({ ar: 'تراسل ADSL', en: 'Tarassul ADSL' })}
        lede={tr({
          ar: 'إنترنت عبر خط هاتفك الثابت. كل ما تحتاجه خط ثابت وبوابة شاغرة على المقسم الذي يخدمه.',
          en: 'Internet over your landline. All you need is a landline and a free port at the exchange that serves it.',
        })}
      >
        <ButtonLink to="/e-services/tarassul-ports" icon="router">
          {tr({ ar: 'تحقق من توفر بوابة', en: 'Check for a free port' })}
        </ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div className="split__intro">
            <h2 className="h-section">{tr({ ar: 'كيف تشترك', en: 'How to subscribe' })}</h2>
            <p className="lede">
              {tr({
                ar: 'الخطوة الأولى أن تعرف إن كانت هناك بوابة ADSL شاغرة لخطك.',
                en: 'The first step is finding out whether there’s a free ADSL port for your line.',
              })}
            </p>
          </div>
          <JourneyLine
            steps={[
              { title: { ar: 'تحقق من توفر بوابة', en: 'Check for a free port' }, body: { ar: 'برقم هاتفك الثابت.', en: 'With your landline number.' } },
              { title: { ar: 'قدّم طلبك', en: 'Apply' }, body: { ar: 'في أقرب مركز خدمة زبائن أو عبر 199.', en: 'At your nearest service centre or on 199.' } },
              { title: { ar: 'التفعيل', en: 'Activation' }, body: { ar: 'احتفظ برقم طلبك لمتابعته.', en: 'Keep your request number to follow it up.' } },
              { title: { ar: 'أدر اشتراكك', en: 'Manage your subscription' }, body: { ar: 'من الخدمة الذاتية لتراسل.', en: 'Through Tarassul self-service.' } },
            ]}
          />
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <div className="tiles">
            <LinkTile to="/e-services/tarassul-ports" icon="router" title={{ ar: 'توفر بوابات تراسل', en: 'Tarassul port availability' }} body={{ ar: 'هل توجد بوابة شاغرة على المقسم الذي يخدم خطك.', en: 'Whether a port is free at the exchange that serves your line.' }} />
            <LinkTile to="/e-services#self-service" icon="user" title={{ ar: 'الخدمة الذاتية لتراسل', en: 'Tarassul self-service' }} body={{ ar: 'إدارة اشتراك ADSL الخاص بك.', en: 'Manage your ADSL subscription.' }} />
            <LinkTile to="/e-services/bill" icon="bill" title={{ ar: 'الاستعلام عن الفاتورة', en: 'Check your bill' }} body={{ ar: 'قيمة فاتورة خطك الثابت.', en: 'The amount due on your landline.' }} />
            <LinkTile to="/support/complaint" icon="wrench" title={{ ar: 'بلّغ عن عطل', en: 'Report a fault' }} body={{ ar: 'انقطاع أو بطء في الاتصال.', en: 'A dropped or slow connection.' }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxInlineSize: '56rem' }}>
          <Notice tone="info" title={tr({ ar: 'خيارات جديدة لبوابة إنترنت تراسل ADSL', en: 'New options for Tarassul ADSL internet' })}>
            <p>
              {tr({
                ar: 'للاطلاع على التعرفة المطبقة على خطك، اتصل على 199 أو اسأل في أقرب مركز خدمة زبائن.',
                en: 'For the tariff that applies to your line, call 199 or ask at your nearest service centre.',
              })}
            </p>
            <div className="notice__actions">
              <MoreLink to="/news">{tr({ ar: 'كل الأخبار', en: 'All news' })}</MoreLink>
              <MoreLink to="/support/centers">{tr({ ar: 'مراكز خدمات الزبائن', en: 'Service centres' })}</MoreLink>
            </div>
          </Notice>
        </div>
      </section>
    </>
  );
}
