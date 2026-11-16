import { LLink, useTr, type T } from '../i18n/locale';
import { PageHero, ButtonLink } from '../components/ui';
import { Icon, type IconName } from '../components/Icon';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

const shortcuts: { to: string; icon: IconName; label: T }[] = [
  { to: '/availability', icon: 'signal', label: { ar: 'تحقق من توفر الإنترنت', en: 'Check internet availability' } },
  { to: '/internet/compare', icon: 'fiber', label: { ar: 'قارن باقات فايبر نت', en: 'Compare FiberNet packages' } },
  { to: '/e-services/bill', icon: 'bill', label: { ar: 'استعلم عن فاتورتك', en: 'Check your bill' } },
  { to: '/support/complaint', icon: 'wrench', label: { ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' } },
  { to: '/support/centers', icon: 'pin', label: { ar: 'مراكز خدمات الزبائن', en: 'Service centres' } },
  { to: '/news', icon: 'info', label: { ar: 'جديدنا', en: 'News' } },
];

export default function NotFound() {
  const tr = useTr();
  useDocumentTitle({ ar: 'الصفحة غير موجودة', en: 'Page not found' });
  return (
    <>
      <PageHero
        title={tr({ ar: 'لم نجد هذه الصفحة', en: 'We couldn’t find that page' })}
        lede={tr({
          ar: 'ربما تغيّر عنوانها بعد تحديث الموقع. اختر ما كنت تبحث عنه من هنا.',
          en: 'Its address may have changed when the site was rebuilt. Pick what you were looking for below.',
        })}
      >
        <ButtonLink to="/" variant="on-dark">
          {tr({ ar: 'الصفحة الرئيسية', en: 'Home page' })}
        </ButtonLink>
      </PageHero>
      <section className="section">
        <div className="wrap stack" style={{ ['--stack' as string]: 'var(--s-6)' }}>
          <p className="nf-code num" aria-hidden="true">
            404
          </p>
          <div className="tiles">
            {shortcuts.map((s) => (
              <LLink key={s.to} to={s.to} className="tile">
                <Icon name={s.icon} className="tile__icon" />
                <span className="tile__title">{tr(s.label)}</span>
              </LLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
