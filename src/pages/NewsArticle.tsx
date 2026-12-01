import type { ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { LLink, useLocale, useTr } from '../i18n/locale';
import { PageHero, ButtonLink } from '../components/ui';
import { Icon } from '../components/Icon';
import { news, newsKinds, newsHref, newsWithArticle, type NewsItem } from '../content/news';
import { newsImages } from '../content/newsImages';
import {
  adslNotice,
  areaCodeChanges,
  areaCodeIntro,
  billIssue,
  ePayment,
  fibernetGovernorates,
  fibernetHowTo,
  intlRates,
  pressReleases,
  supportLine,
} from '../content/official';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import NotFound from './NotFound';
import './pages.css';
import './NewsArticle.css';

const dmy = (iso: string) => iso.split('-').reverse().join('/');

/**
 * One news item, with its full text as published on syriantelecom.com.sy.
 * The announcement text and every fact (codes, dates, rates, banks, steps)
 * come from src/content/official; this page adds only headings and labels.
 * Items without a published body have no article (see newsWithArticle).
 */
export default function NewsArticle() {
  const { id } = useParams();
  const tr = useTr();
  const item = news.find((n) => n.id === id);
  useDocumentTitle(item && newsWithArticle.has(item.id) ? item.title : null);
  if (!item || !newsWithArticle.has(item.id)) return <NotFound />;

  const more = news.filter((n) => n.id !== item.id && newsWithArticle.has(n.id)).slice(0, 3);

  return (
    <>
      <PageHero
        title={tr(item.title)}
        crumbs={[{ to: '/news', label: { ar: 'جديدنا', en: 'News' } }]}
      >
        <p className="na-meta">
          <span className="na-meta__kind">{tr(newsKinds[item.kind])}</span>
          {item.date && (
            <time dateTime={item.date} className="num">
              {dmy(item.date)}
            </time>
          )}
        </p>
      </PageHero>

      <section className="section na">
        <div className="wrap na__grid">
          <article className="na__article">
            {item.image && (
              <figure className="na__figure">
                <img src={newsImages[item.image]} alt="" width={1376} height={768} decoding="async" />
              </figure>
            )}
            <div className="na__body">
              <ArticleBody item={item} />
            </div>
            <div className="na__act">
              <ButtonLink to={item.to} arrow>
                {tr(item.action)}
              </ButtonLink>
              <LLink to="/news" className="na__back">
                <Icon name="arrow" size={16} className="na__back-icon" />
                {tr({ ar: 'كل الأخبار', en: 'All news' })}
              </LLink>
            </div>
          </article>

          {more.length > 0 && (
            <aside className="na__more" aria-labelledby="na-more-title">
              <h2 id="na-more-title" className="na__more-title">
                {tr({ ar: 'أخبار أخرى', en: 'More news' })}
              </h2>
              <ul role="list">
                {more.map((n) => (
                  <li key={n.id}>
                    <LLink to={newsHref(n)} className={n.image ? 'na-mini' : 'na-mini na-mini--text'}>
                      {n.image && <img src={newsImages[n.image]} alt="" width={160} height={90} loading="lazy" decoding="async" />}
                      <span>
                        <span className="na-mini__kind">
                          <span>{tr(newsKinds[n.kind])}</span>
                          {n.date && (
                            <>
                              <span className="na-mini__dot" aria-hidden="true">·</span>
                              <time dateTime={n.date} className="num">{dmy(n.date)}</time>
                            </>
                          )}
                        </span>
                        <span className="na-mini__title">{tr(n.title)}</span>
                      </span>
                    </LLink>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>
    </>
  );
}

/** The official text of each item, from src/content/official. */
function ArticleBody({ item }: { item: NewsItem }) {
  const tr = useTr();
  const locale = useLocale();
  const P = ({ children }: { children: ReactNode }) => <p className="na__p">{children}</p>;

  switch (item.id) {
    case 'area-codes':
      return (
        <>
          <P>{tr(areaCodeIntro)}</P>
          <div className="na__table-wrap">
            <table className="na__table">
              <thead>
                <tr>
                  <th scope="col">{tr({ ar: 'المحافظة', en: 'Governorate' })}</th>
                  <th scope="col">{tr({ ar: 'الكود القديم', en: 'Old code' })}</th>
                  <th scope="col">{tr({ ar: 'الكود الجديد', en: 'New code' })}</th>
                  <th scope="col">{tr({ ar: 'تاريخ التعديل', en: 'Change date' })}</th>
                </tr>
              </thead>
              <tbody>
                {areaCodeChanges.map((c) => (
                  <tr key={c.to}>
                    <th scope="row">{tr(c.governorate)}</th>
                    <td><span className="num">{c.from}</span></td>
                    <td className="na__strong"><span className="num">{c.to}</span></td>
                    <td><span className="num">{dmy(c.date)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );

    case 'intl-call-rates':
      return (
        <>
          <P>
            {tr({ ar: 'أجور الدقيقة للمكالمات الهاتفية الدولية الصادرة، اعتباراً من', en: 'Per-minute rates for outgoing international calls, from' })}{' '}
            <time dateTime={intlRates.effective} className="num">
              {dmy(intlRates.effective)}
            </time>
            . {tr(intlRates.currency)}.
          </P>
          <div className="na__table-wrap">
            <table className="na__table">
              <thead>
                <tr>
                  <th scope="col">{tr({ ar: 'الفئة', en: 'Band' })}</th>
                  <th scope="col">{tr({ ar: 'أجر الدقيقة (ل.س)', en: 'Per minute (SYP)' })}</th>
                </tr>
              </thead>
              <tbody>
                {intlRates.tiers.map((t) => (
                  <tr key={t.price}>
                    <th scope="row">{tr(t.tier)}</th>
                    <td className="na__strong"><span className="num">{t.price}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>{tr({ ar: 'تجد قائمة الدول في كل فئة في صفحة أجور الدقائق.', en: 'The countries in each band are listed on the call-rates page.' })}</P>
        </>
      );

    case 'e-payment':
      return (
        <>
          <P>{tr(ePayment.intro)}</P>
          <ul role="list" className="na__chips">
            {ePayment.banks.map((b) => (
              <li key={b.ar}>{tr(b)}</li>
            ))}
          </ul>
          <h2 className="na__h">{tr({ ar: 'خطوات التسديد', en: 'How to pay' })}</h2>
          <ol className="na__steps">
            {ePayment.steps.map((s) => (
              <li key={s.ar}>{tr(s)}</li>
            ))}
          </ol>
          <P>{tr(ePayment.more)}</P>
        </>
      );

    case 'bill-dates':
      return (
        <>
          <P>{tr(billIssue.text)}</P>
          <dl className="na__facts">
            <div>
              <dt>{tr({ ar: 'آخر موعد للتسديد', en: 'Pay by' })}</dt>
              <dd><span className="num">{dmy(billIssue.payBy)}</span></dd>
            </div>
            <div>
              <dt>{tr({ ar: 'الإلغاء المالي', en: 'Financial cancellation' })}</dt>
              <dd><span className="num">{dmy(billIssue.cancelOn)}</span></dd>
            </div>
          </dl>
        </>
      );

    case 'fibernet-locations':
      return (
        <>
          <P>{tr({ ar: 'تتوفر خدمة الفايبر نت في المحافظات التالية:', en: 'FiberNet is available in these governorates:' })}</P>
          <ul role="list" className="na__chips">
            {fibernetGovernorates.map((g) => (
              <li key={g.ar}>{tr(g)}</li>
            ))}
          </ul>
          <P>{tr(fibernetHowTo)}</P>
        </>
      );

    case 'line-100':
      return (
        <>
          <P>{tr(supportLine.lead)}</P>
          <P>{tr(supportLine.hours)}</P>
          <dl className="na__facts">
            {supportLine.options.map((o) => (
              <div key={o.key}>
                <dt>{tr(o.label)}</dt>
                <dd>
                  <span className="num">{supportLine.number}</span> {tr({ ar: 'ثم', en: 'then' })} <span className="num">{o.key}</span>
                </dd>
              </div>
            ))}
          </dl>
          <P>{tr(supportLine.admin)}</P>
        </>
      );

    case 'adsl-options':
      return <P>{tr(adslNotice)}</P>;

    case 'press': {
      const release = pressReleases[0];
      return (
        <>
          {locale === 'en' && <p className="na__note">The statement was published in Arabic only.</p>}
          <p className="na__p" lang="ar" dir="rtl">
            {release.body}
          </p>
        </>
      );
    }

    default:
      return null;
  }
}
