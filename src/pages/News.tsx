import { useState } from 'react';
import { LLink, useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Icon } from '../components/Icon';
import { news, newsKinds, newsHref, type NewsItem } from '../content/news';
import { Section, Notice } from '../components/kit';
import { billIssue, financialCancellations, adslNotice } from '../content/official';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

type Filter = 'all' | NewsItem['kind'];

/** Arabic number agreement: عنصر واحد، عنصران، 3–10 عناصر، 11+ عنصراً */
const arCount = (n: number) => (n === 1 ? 'عنصر واحد' : n === 2 ? 'عنصران' : n >= 3 && n <= 10 ? `${n} عناصر` : `${n} عنصراً`);

export default function News() {
  const tr = useTr();
  useDocumentTitle({ ar: 'جديدنا', en: 'News' });
  const [filter, setFilter] = useState<Filter>('all');
  const items = filter === 'all' ? news : news.filter((n) => n.kind === filter);
  const filters: { id: Filter; label: { ar: string; en: string } }[] = [
    { id: 'all', label: { ar: 'الكل', en: 'All' } },
    { id: 'news', label: { ar: 'أخبار', en: 'News' } },
    { id: 'announcement', label: { ar: 'إعلانات', en: 'Announcements' } },
    { id: 'media', label: { ar: 'المركز الإعلامي', en: 'Media centre' } },
  ];

  return (
    <>
      <PageHero
        title={tr({ ar: 'جديدنا', en: 'News and announcements' })}
        lede={tr({ ar: 'أخبار الخدمات والتعرفات، ومواعيد الفواتير، والمناقصات، وبيانات الشركة.', en: 'Service and tariff news, bill dates, tenders and company statements.' })}
      />
      <Section
        id="announcements"
        icon="alert"
        eyebrow={tr({ ar: 'الإعلانات', en: 'Announcements' })}
        title={tr({ ar: 'إعلانات مهمة', en: 'Important announcements' })}
      >
        <div className="kx-two">
          <Notice icon="bill" tone="brand" title={tr(billIssue.title)}>
            <p>{tr(billIssue.text)}</p>
          </Notice>
          <div className="kx-stack">
            <Notice icon="check" title={tr({ ar: 'الإلغاءات المالية', en: 'Financial cancellations' })}>
              <p>{tr(financialCancellations)}</p>
            </Notice>
            <Notice icon="router" tone="warn" title={tr({ ar: 'تنويه: سرعات تراسل ADSL', en: 'Notice: Tarassul ADSL speeds' })}>
              <p>{tr(adslNotice)}</p>
            </Notice>
          </div>
        </div>
        <div className="news-links">
          <LLink to="/fixed-line#codes" className="news-link">
            <Icon name="phone" size={18} />
            {tr({ ar: 'تعديل النداء القطري لبعض المحافظات', en: 'Area code changes for some governorates' })}
            <Icon name="chevron" size={16} />
          </LLink>
          <LLink to="/e-services#pay" className="news-link">
            <Icon name="card" size={18} />
            {tr({ ar: 'عودة خدمة الدفع الإلكتروني للفواتير', en: 'Electronic bill payment is back' })}
            <Icon name="chevron" size={16} />
          </LLink>
          <LLink to="/support/numbers" className="news-link">
            <Icon name="wrench" size={18} />
            {tr({ ar: 'الرقم 100 للدعم الفني', en: 'Line 100 for technical support' })}
            <Icon name="chevron" size={16} />
          </LLink>
        </div>
      </Section>

      <section className="section">
        <div className="wrap">
          <h2 className="kx-sub" style={{ marginBlockStart: 0 }}>{tr({ ar: 'جديدنا', en: 'News' })}</h2>
          <div className="news-head">
            <div className="segmented" role="group" aria-label={tr({ ar: 'تصفية', en: 'Filter' })}>
              {filters.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {tr(f.label)}
                </button>
              ))}
            </div>
            <p className="news-count" aria-live="polite">
              {tr({ ar: arCount(items.length), en: `${items.length} ${items.length === 1 ? 'item' : 'items'}` })}
            </p>
          </div>
          <ul role="list" className="news-list">
            {items.map((n) => (
              <li key={n.id}>
                <LLink to={newsHref(n)} className="news-item">
                  <span className="news-item__meta">
                    <span className="news-item__kind">{tr(newsKinds[n.kind])}</span>
                    {n.date && (
                      <time dateTime={n.date}>
                        <span className="num">{n.date.split('-').reverse().join('/')}</span>
                      </time>
                    )}
                  </span>
                  <span className="news-item__title">{tr(n.title)}</span>
                  <span className="news-item__action">
                    {tr(n.action)}
                    <Icon name="chevron" size={16} />
                  </span>
                </LLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
