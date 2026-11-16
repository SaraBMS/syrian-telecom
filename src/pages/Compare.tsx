import { useState, type ReactNode } from 'react';
import { LLink, useLocale, useTr, type T } from '../i18n/locale';
import { PageHero, ButtonLink, MoreLink, SectionHead } from '../components/ui';
import { Icon } from '../components/Icon';
import { fibernetTiers, formatSpeed, needs, householdSizes, recommendTier, type Tier } from '../content/catalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Products.css';

const pending: T = { ar: 'يُؤكَّد عند التحقق', en: 'Confirmed on checking' };

export default function Compare() {
  const tr = useTr();
  const locale = useLocale();
  useDocumentTitle({ ar: 'قارن باقات فايبر نت', en: 'Compare FiberNet packages' });

  const rows: { label: T; cell: (t: Tier) => ReactNode }[] = [
    {
      label: { ar: 'السرعة', en: 'Speed' },
      cell: (t) => {
        const s = formatSpeed(t, locale);
        return s ? <bdi>{s}</bdi> : <span className="pending">{tr(pending)}</span>;
      },
    },
    {
      label: { ar: 'الاشتراك الشهري', en: 'Monthly price' },
      cell: (t) => (t.monthlyPriceSyp != null ? <span className="num">{t.monthlyPriceSyp.toLocaleString()}</span> : <span className="pending">{tr(pending)}</span>),
    },
    { label: { ar: 'الأنسب', en: 'Best for' }, cell: (t) => tr(t.bestFor) },
    {
      label: { ar: 'مثالية لـ', en: 'Good for' },
      cell: (t) => (
        <ul role="list" style={{ display: 'grid', gap: '0.25rem' }}>
          {t.suits.map((s) => (
            <li key={s.en}>{tr(s)}</li>
          ))}
        </ul>
      ),
    },
    {
      label: { ar: 'التوفر', en: 'Availability' },
      cell: () => <MoreLink to="/availability">{tr({ ar: 'تحقق', en: 'Check' })}</MoreLink>,
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { to: '/internet', label: { ar: 'الإنترنت', en: 'Internet' } },
          { to: '/internet/fibernet', label: { ar: 'فايبر نت', en: 'FiberNet' } },
        ]}
        title={tr({ ar: 'قارن باقات فايبر نت', en: 'Compare FiberNet packages' })}
        lede={tr({
          ar: 'الباقات الأربع بالمعايير نفسها، لتعرف الفرق قبل أن تختار.',
          en: 'All four packages against the same criteria, so you know the difference before you choose.',
        })}
      />

      <section className="section">
        <div className="wrap">
          <div className="compare-scroll" tabIndex={0} role="region" aria-label={tr({ ar: 'جدول المقارنة، يمكن تمريره أفقياً', en: 'Comparison table, scrolls sideways' })}>
            <table className="compare">
              <caption>{tr({ ar: 'باقات فايبر نت', en: 'FiberNet packages' })}</caption>
              <thead>
                <tr>
                  <td />
                  {fibernetTiers.map((t) => (
                    <th key={t.slug} scope="col" className={t.rank === 4 ? 'is-top' : ''}>
                      <div className="compare__tier">
                        <strong>{t.name}</strong>
                        <LLink to={`/internet/fibernet/${t.slug}`}>{tr({ ar: 'التفاصيل', en: 'Details' })}</LLink>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label.en}>
                    <th scope="row">{tr(r.label)}</th>
                    {fibernetTiers.map((t) => (
                      <td key={t.slug} className={t.rank === 4 ? 'is-top' : ''}>
                        {r.cell(t)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="compare-note">
            {tr({
              ar: 'السرعات والأسعار غير المذكورة هنا تُؤكَّد لك عند التحقق من التوفر أو في مركز خدمة الزبائن.',
              en: 'Speeds and prices not shown here are confirmed when you check availability or at a service centre.',
            })}
          </p>
        </div>
      </section>

      <Recommender />
    </>
  );
}

function Recommender() {
  const tr = useTr();
  const [picked, setPicked] = useState<string[]>([]);
  const [household, setHousehold] = useState<string | null>(null);
  const ready = picked.length > 0 || household !== null;
  const tier = recommendTier(picked, household);

  return (
    <section className="section section--paper" id="choose" aria-labelledby="choose-title">
      <div className="wrap">
        <SectionHead
          id="choose-title"
          title={tr({ ar: 'ساعدني في الاختيار', en: 'Help me choose' })}
          lede={tr({ ar: 'سؤالان، واقتراح فوري.', en: 'Two questions, and an instant suggestion.' })}
        />
        <div className="recommender">
          <div className="recommender__form form-panel">
            <fieldset className="chips">
              <legend>{tr({ ar: 'كيف تستخدمون الإنترنت في البيت؟ اختر كل ما ينطبق.', en: 'How does your household use the internet? Pick all that apply.' })}</legend>
              {needs.map((n) => (
                <label key={n.id} className="chip">
                  <input
                    type="checkbox"
                    checked={picked.includes(n.id)}
                    onChange={(e) => setPicked((p) => (e.target.checked ? [...p, n.id] : p.filter((x) => x !== n.id)))}
                  />
                  <span>{tr(n.label)}</span>
                </label>
              ))}
            </fieldset>
            <fieldset className="chips">
              <legend>{tr({ ar: 'كم شخصاً يستخدم الإنترنت في البيت؟', en: 'How many people use the internet at home?' })}</legend>
              {householdSizes.map((h) => (
                <label key={h.id} className="chip">
                  <input type="radio" name="household" checked={household === h.id} onChange={() => setHousehold(h.id)} />
                  <span>{tr(h.label)}</span>
                </label>
              ))}
            </fieldset>
          </div>

          <div className="recommender__result" aria-live="polite">
            {ready ? (
              <>
                <h3>{tr({ ar: 'نقترح عليك', en: 'We suggest' })}</h3>
                <p className="recommender__tier">{tier.name}</p>
                <p>{tr(tier.summary)}</p>
                <div className="band__actions">
                  <ButtonLink to={`/internet/fibernet/${tier.slug}`}>{tr({ ar: `تفاصيل ${tier.name}`, en: `See ${tier.name}` })}</ButtonLink>
                  <MoreLink to="/availability" tone="dark">
                    {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
                  </MoreLink>
                </div>
                <p className="recommender__fine">
                  {tr({
                    ar: 'هذا اقتراح مبني على إجاباتك فقط. يمكن لموظف خدمة الزبائن مساعدتك في التأكد من الباقة الأنسب.',
                    en: 'This is a suggestion based only on your answers. Customer service can help you confirm the best fit.',
                  })}
                </p>
              </>
            ) : (
              <>
                <Icon name="router" size={32} />
                <p>{tr({ ar: 'أجب عن السؤالين لنقترح عليك باقة.', en: 'Answer the two questions and we’ll suggest a package.' })}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
