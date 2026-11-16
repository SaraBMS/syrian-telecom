import { useParams } from 'react-router-dom';
import { LLink, useLocale, useTr, type T } from '../i18n/locale';
import { PageHero, ButtonLink, MoreLink, CallLink } from '../components/ui';
import { Icon } from '../components/Icon';
import { fibernetTiers, formatSpeed, getTier } from '../content/catalog';
import { pendingValue } from './ProductParts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Products.css';

export default function TierPage() {
  const { tier: slug } = useParams();
  const tier = getTier(slug);
  const tr = useTr();
  const locale = useLocale();
  useDocumentTitle(tier ? { ar: `فايبر نت ${tier.name}`, en: `FiberNet ${tier.name}` } : { ar: 'باقة غير موجودة', en: 'Package not found' });

  if (!tier) {
    return (
      <PageHero
        crumbs={[
          { to: '/internet', label: { ar: 'الإنترنت', en: 'Internet' } },
          { to: '/internet/fibernet', label: { ar: 'فايبر نت', en: 'FiberNet' } },
        ]}
        title={tr({ ar: 'لا توجد باقة بهذا الاسم', en: 'There’s no package with that name' })}
        lede={tr({ ar: 'باقات فايبر نت هي Lite وVIP وVIP+ وPremium.', en: 'The FiberNet packages are Lite, VIP, VIP+ and Premium.' })}
      >
        <ButtonLink to="/internet/compare">{tr({ ar: 'قارن الباقات', en: 'Compare packages' })}</ButtonLink>
      </PageHero>
    );
  }

  const idx = fibernetTiers.indexOf(tier);
  const prev = fibernetTiers[idx - 1];
  const next = fibernetTiers[idx + 1];
  const speed = formatSpeed(tier, locale);

  const facts: { label: T; value: string | null }[] = [
    { label: { ar: 'السرعة', en: 'Speed' }, value: speed ? tr({ ar: `حتى ${speed}`, en: `Up to ${speed}` }) : null },
    {
      label: { ar: 'الاشتراك الشهري', en: 'Monthly price' },
      value: tier.monthlyPriceSyp != null ? `${tier.monthlyPriceSyp.toLocaleString(locale === 'ar' ? 'ar-SY' : 'en-GB')} ${tr({ ar: 'ل.س', en: 'SYP' })}` : null,
    },
    { label: { ar: 'التركيب', en: 'Installation' }, value: tier.installation ? tr(tier.installation) : null },
    { label: { ar: 'جهاز الراوتر', en: 'Router' }, value: tier.router ? tr(tier.router) : null },
    { label: { ar: 'مدة العقد وشروطه', en: 'Contract and conditions' }, value: tier.contract ? tr(tier.contract) : null },
    { label: { ar: 'التقنية', en: 'Technology' }, value: tier.technology ? tr(tier.technology) : null },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { to: '/internet', label: { ar: 'الإنترنت', en: 'Internet' } },
          { to: '/internet/fibernet', label: { ar: 'فايبر نت', en: 'FiberNet' } },
        ]}
        title={`${tr({ ar: 'فايبر نت', en: 'FiberNet' })} ${tier.name}`}
        lede={tr(tier.summary)}
      >
        <ButtonLink to="/availability" icon="signal">
          {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
        </ButtonLink>
        <ButtonLink to="/internet/compare" variant="on-dark">
          {tr({ ar: 'قارن مع الباقات الأخرى', en: 'Compare with other packages' })}
        </ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap tier-body">
          <div className="section-gap">
            <div>
              <h2 className="h-section">{tr({ ar: `الأنسب: ${tier.bestFor.ar}`, en: `Best for: ${tier.bestFor.en.toLowerCase()}` })}</h2>
              <ul role="list" className="tier-suits">
                {tier.suits.map((s) => (
                  <li key={s.en}>
                    <Icon name="check" size={20} />
                    {tr(s)}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="h-card">{tr({ ar: 'تفاصيل الباقة', en: 'Package details' })}</h2>
              <dl className="facts" style={{ marginBlockStart: 'var(--s-4)' }}>
                {facts.map((f) => (
                  <div key={f.label.en}>
                    <dt>{tr(f.label)}</dt>
                    <dd className={f.value ? '' : 'is-pending'}>{f.value ?? tr(pendingValue)}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <nav className="tier-nav" aria-label={tr({ ar: 'باقات فايبر نت الأخرى', en: 'Other FiberNet packages' })}>
              {prev && (
                <LLink to={`/internet/fibernet/${prev.slug}`}>
                  <span>{tr({ ar: 'الباقة الأدنى', en: 'Previous package' })}</span>
                  <strong>{prev.name}</strong>
                </LLink>
              )}
              {next && (
                <LLink to={`/internet/fibernet/${next.slug}`} className="tier-nav__next">
                  <span>{tr({ ar: 'الباقة الأعلى', en: 'Next package' })}</span>
                  <strong>{next.name}</strong>
                </LLink>
              )}
            </nav>
          </div>

          <aside className="tier-body__aside aside-help">
            <h2>{tr({ ar: 'هل تصل إلى بيتك؟', en: 'Does it reach your home?' })}</h2>
            <p>
              {tr({
                ar: 'توفر فايبر نت يعتمد على منطقتك. تحقق أولاً، ثم قدّم طلبك في مركز خدمة الزبائن أو عبر 199.',
                en: 'FiberNet availability depends on your area. Check first, then apply at a service centre or on 199.',
              })}
            </p>
            <div className="form-panel__actions">
              <ButtonLink to="/availability" variant="secondary" icon="signal">
                {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
              </ButtonLink>
            </div>
            <CallLink />
            <MoreLink to="/support/centers">{tr({ ar: 'مراكز خدمات الزبائن', en: 'Service centres' })}</MoreLink>
          </aside>
        </div>
      </section>
    </>
  );
}
