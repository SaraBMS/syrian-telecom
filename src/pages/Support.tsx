import { LLink, useTr, type T } from '../i18n/locale';
import { PageHero, CallLink, MoreLink } from '../components/ui';
import { Icon, type IconName } from '../components/Icon';
import { contact } from '../content/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

const tasks: { to: string; icon: IconName; title: T; body: T }[] = [
  {
    to: '/support/complaint',
    icon: 'wrench',
    title: { ar: 'بلّغ عن عطل أو قدّم شكوى', en: 'Report a fault or make a complaint' },
    body: { ar: 'انقطاع الخط أو بطء الإنترنت أو مشكلة في الفاتورة.', en: 'A dead line, slow internet or a problem with your bill.' },
  },
  {
    to: '/support/track',
    icon: 'track',
    title: { ar: 'تابع طلبك', en: 'Track a request' },
    body: { ar: 'اعرف إلى أين وصل طلبك أو شكواك برقمها.', en: 'See where your request or complaint is, using its number.' },
  },
  {
    to: '/support/centers',
    icon: 'pin',
    title: { ar: 'مراكز خدمات الزبائن', en: 'Service centres' },
    body: { ar: 'للاشتراك والتسديد والطلبات التي تحتاج حضورك.', en: 'For applying, paying and requests that need you in person.' },
  },
  {
    to: '/support/faq',
    icon: 'question',
    title: { ar: 'أسئلة شائعة', en: 'Common questions' },
    body: { ar: 'إجابات سريعة عن الخدمات والفواتير والطلبات.', en: 'Quick answers about services, bills and requests.' },
  },
];

export default function Support() {
  const tr = useTr();
  useDocumentTitle({ ar: 'الدعم', en: 'Support' });
  return (
    <>
      <PageHero
        title={tr({ ar: 'كيف نساعدك؟', en: 'How can we help?' })}
        lede={tr({ ar: 'ابدأ بما تحتاجه الآن. كل طلب له رقم تتابعه به.', en: 'Start with what you need now. Every request has a number you can follow it up with.' })}
      />
      <section className="section">
        <div className="wrap sup-grid">
          <ul role="list" className="sup-tasks">
            {tasks.map((t) => (
              <li key={t.to}>
                <LLink to={t.to} className="sup-task">
                  <span className="sup-task__icon">
                    <Icon name={t.icon} size={24} />
                  </span>
                  <span className="sup-task__text">
                    <span className="sup-task__title">{tr(t.title)}</span>
                    <span className="sup-task__body">{tr(t.body)}</span>
                  </span>
                  <Icon name="chevron" size={20} />
                </LLink>
              </li>
            ))}
          </ul>

          <div className="stack" style={{ ['--stack' as string]: 'var(--s-5)' }}>
            <div className="sup-call">
              <h2>{tr({ ar: 'تفضّل التحدث إلينا؟', en: 'Rather talk to someone?' })}</h2>
              <a className="sup-call__num" href={`tel:${contact.hotline}`} aria-label={tr({ ar: 'اتصل بالرقم 199', en: 'Call 199' })}>
                <span className="num">{contact.hotline}</span>
              </a>
              <p>{tr({ ar: 'خدمة الزبائن للأسئلة والأعطال والفواتير.', en: 'Customer service for questions, faults and bills.' })}</p>
            </div>

            <section className="sup-campaign" aria-labelledby="sup-campaign-title">
              <Icon name="shield" size={32} />
              <div className="stack" style={{ ['--stack' as string]: 'var(--s-2)' }}>
                <h2 id="sup-campaign-title">{tr({ ar: 'معاً نحميها', en: 'Together we protect it' })}</h2>
                <p>
                  {tr({
                    ar: 'إن لاحظت تعدياً على شبكة الاتصالات أو محاولة احتيال باسم السورية للاتصالات، أبلغنا.',
                    en: 'If you notice tampering with the telecom network, or fraud using Syrian Telecom’s name, tell us.',
                  })}
                </p>
              </div>
              <CallLink />
            </section>

            <div className="aside-help">
              <h2>{tr({ ar: 'تبحث عن خدمة إلكترونية؟', en: 'Looking for an online service?' })}</h2>
              <p>{tr({ ar: 'الاستعلام عن الفاتورة وبوابات تراسل والخدمة الذاتية.', en: 'Bill inquiry, Tarassul ports and self-service.' })}</p>
              <MoreLink to="/e-services">{tr({ ar: 'الخدمات الإلكترونية', en: 'E-services' })}</MoreLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
