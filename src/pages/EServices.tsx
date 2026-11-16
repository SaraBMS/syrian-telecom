import { LLink, useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Section, Pills, Steps, Notice, ItemGrid } from '../components/kit';
import { ePayment, servicesApp } from '../content/official';
import { Icon } from '../components/Icon';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';


export default function EServices() {
  const tr = useTr();
  useDocumentTitle({ ar: 'الخدمات الإلكترونية', en: 'E-services' });


  return (
    <>
      <PageHero
        title={tr({ ar: 'أنجزها من مكانك', en: 'Do it from where you are' })}
        lede={tr({
          ar: 'الخدمات الإلكترونية للسورية للاتصالات في مكان واحد: فاتورتك وبوابات تراسل والخدمة الذاتية.',
          en: 'Syrian Telecom’s online services in one place: your bill, Tarassul ports and self-service.',
        })}
      />

      <section className="section">
        <div className="wrap">
          <div className="es-primary">
            <LLink to="/e-services/bill" className="es-feature es-feature--navy">
              <Icon name="bill" size={36} className="es-feature__icon" />
              <span className="es-feature__title">{tr({ ar: 'الاستعلام عن الفاتورة', en: 'Check your bill' })}</span>
              <span className="es-feature__body">
                {tr({ ar: 'أدخل رقم هاتفك الثابت لمعرفة قيمة فاتورتك وحالتها.', en: 'Enter your landline number to see what you owe and whether it’s paid.' })}
              </span>
              <span className="es-feature__go">
                {tr({ ar: 'استعلم الآن', en: 'Check now' })}
                <Icon name="chevron" size={16} />
              </span>
            </LLink>
            <LLink to="/e-services/tarassul-ports" className="es-feature es-feature--paper">
              <Icon name="router" size={36} className="es-feature__icon" />
              <span className="es-feature__title">{tr({ ar: 'توفر بوابات تراسل', en: 'Tarassul port availability' })}</span>
              <span className="es-feature__body">
                {tr({ ar: 'اعرف إن كانت هناك بوابة ADSL شاغرة على مقسم خطك قبل أن تقدّم طلب الاشتراك.', en: 'Find out whether a free ADSL port exists on your line’s exchange before you apply.' })}
              </span>
              <span className="es-feature__go">
                {tr({ ar: 'تحقق من خطك', en: 'Check your line' })}
                <Icon name="chevron" size={16} />
              </span>
            </LLink>
          </div>
        </div>
      </section>

      <Section
        id="pay"
        tone="paper"
        icon="card"
        eyebrow={tr({ ar: 'تسديد الفاتورة', en: 'Pay your bill' })}
        title={tr(ePayment.title)}
        lede={tr(ePayment.intro)}
      >
        <div className="kx-two">
          <div className="kx-card">
            <h3>{tr({ ar: 'المصارف المرتبطة', en: 'Linked banks' })}</h3>
            <Pills items={ePayment.banks} icon="building" />
          </div>
          <div className="kx-card">
            <h3>{tr({ ar: 'خطوات الدفع', en: 'How to pay' })}</h3>
            <Steps items={ePayment.steps} />
            <p className="es-more-note">{tr(ePayment.more)}</p>
          </div>
        </div>
      </Section>

      <Section
        id="self-service"
        icon="user"
        eyebrow={tr({ ar: 'الخدمة الذاتية لتراسل', en: 'Tarassul self-service' })}
        title={tr({ ar: 'أدر اشتراك تراسل بنفسك', en: 'Manage your Tarassul subscription yourself' })}
        lede={tr({ ar: 'سجّل الدخول باسم المستخدم وكلمة السر الخاصة باشتراكك.', en: 'Sign in with your subscription’s username and password.' })}
      >
        <Notice icon="info">
          {tr({
            ar: 'بوابة الخدمة الذاتية متاحة على موقع السورية للاتصالات. لمعرفة بيانات الدخول، اسأل في مركز خدمة الزبائن.',
            en: 'The self-service portal is on Syrian Telecom’s website. For your sign-in details, ask at a customer service centre.',
          })}
        </Notice>
      </Section>

      <Section id="app" tone="navy" icon="download" eyebrow={tr({ ar: 'تحميل تطبيق الخدمات', en: 'Download the services app' })} title={tr(servicesApp.title)}>
        <div className="kx-two">
          <ItemGrid items={servicesApp.features} icon="check" cols={2} />
          <div className="kx-stack">
            <Pills items={servicesApp.stores} icon="download" />
          </div>
        </div>
      </Section>

      <section className="section">
        <div className="wrap split">
          <div className="split__intro">
            <h2 className="h-section">{tr({ ar: 'لديك مشكلة في الخدمة؟', en: 'Something not working?' })}</h2>
            <p className="lede">
              {tr({ ar: 'بلّغ عن عطل أو قدّم شكوى، ثم تابع طلبك برقمه.', en: 'Report a fault or make a complaint, then follow it up with its number.' })}
            </p>
          </div>
          <div className="tiles">
            <LLink to="/support/complaint" className="tile">
              <Icon name="wrench" className="tile__icon" />
              <span className="tile__title">{tr({ ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' })}</span>
            </LLink>
            <LLink to="/support/track" className="tile">
              <Icon name="track" className="tile__icon" />
              <span className="tile__title">{tr({ ar: 'تابع طلبك', en: 'Track a request' })}</span>
            </LLink>
          </div>
        </div>
      </section>
    </>
  );
}
