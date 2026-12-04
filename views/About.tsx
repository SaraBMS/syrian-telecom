'use client';

import { useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Icon } from '../components/Icon';
import { Section, PageTabs, PeopleGrid, Timeline, PostList, Pills, DataTable, formatDate } from '../components/kit';
import { vision, mission, values, board, management, hr, history, pressReleases, tenders } from '../content/official';
import { activities, csrPosts } from '../content/official/posts';
import { useLocale } from '../i18n/locale';
import './pages.css';
import './About.css';

/** السورية للاتصالات: the company section, with the official site's content. */
const nav = [
  { id: 'vision', label: { ar: 'الرؤية والرسالة', en: 'Vision & mission' } },
  { id: 'leadership', label: { ar: 'الإدارة', en: 'Leadership' } },
  { id: 'history', label: { ar: 'تاريخنا', en: 'Our history' } },
  { id: 'activities', label: { ar: 'نشاطات الشركة', en: 'Activities' } },
  { id: 'csr', label: { ar: 'المسؤولية الاجتماعية', en: 'Social responsibility' } },
  { id: 'careers', label: { ar: 'الموارد البشرية', en: 'HR' } },
  { id: 'media', label: { ar: 'المركز الإعلامي', en: 'Media' } },
  { id: 'tenders', label: { ar: 'المناقصات', en: 'Tenders' } },
];

export default function About() {
  const tr = useTr();
  const locale = useLocale();
  return (
    <>
      <PageHero
        title={tr({ ar: 'السورية للاتصالات', en: 'Syrian Telecom' })}
        lede={tr({
          ar: 'نسعى لنكون شركة رائدة في تقديم خدمات الاتصالات والمعلومات، نكسب ولاء الزبون وثقة المجتمع.',
          en: 'We aim to be a leading provider of telecom and information services, earning our customers’ loyalty and society’s trust.',
        })}
      />

      <PageTabs items={nav}>
        {/* ---- vision, mission, values ---- */}
        <Section id="vision" eyebrow={tr({ ar: 'من نحن', en: 'Who we are' })} title={tr({ ar: 'رؤيتنا ورسالتنا', en: 'Our vision and mission' })}>
          <div className="ab-vm">
            <figure className="ab-vision">
              <span className="ab-vision__label">
                <Icon name="globe" size={18} />
                {tr({ ar: 'رؤيتنا', en: 'Our vision' })}
              </span>
              <blockquote>{tr(vision)}</blockquote>
            </figure>
            <div className="ab-mission">
              <span className="ab-mission__label">{tr({ ar: 'رسالتنا', en: 'Our mission' })}</span>
              <p>{tr(mission.intro)}:</p>
              <ol role="list">
                {mission.points.map((p, k) => (
                  <li key={k}>
                    <span className="num">{String(k + 1).padStart(2, '0')}</span>
                    <span>{tr(p)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="ab-values">
            <span className="ab-values__label">{tr({ ar: 'قيمنا', en: 'Our values' })}</span>
            <Pills items={values} icon="check" />
          </div>
        </Section>

        {/* ---- leadership ---- */}
        <Section id="leadership" tone="paper" eyebrow={tr({ ar: 'الإدارة', en: 'Leadership' })} title={tr({ ar: 'مجلس الإدارة', en: 'Board of directors' })}>
          <PeopleGrid people={board} lead={1} />
          <h3 className="kx-sub">{tr({ ar: 'الإدارة التنفيذية', en: 'Management team' })}</h3>
          <PeopleGrid people={management} lead={1} />
        </Section>

        {/* ---- history ---- */}
        <Section
          id="history"
          eyebrow={tr({ ar: 'تاريخنا', en: 'Our history' })}
          title={tr({ ar: 'أكثر من قرن من الاتصالات في سورية', en: 'More than a century of telecommunications in Syria' })}
        >
          <Timeline items={history} />
        </Section>

        {/* ---- activities ---- */}
        <Section id="activities" tone="paper" eyebrow={tr({ ar: 'معارض وفعاليات', en: 'Exhibitions and events' })} title={tr({ ar: 'نشاطات الشركة', en: 'Company activities' })}>
          <PostList posts={activities} />
        </Section>

        {/* ---- CSR ---- */}
        <Section id="csr" eyebrow={tr({ ar: 'تجاه موظفينا ومجتمعنا', en: 'For our people and community' })} title={tr({ ar: 'المسؤولية الاجتماعية', en: 'Social responsibility' })}>
          <PostList posts={csrPosts} />
        </Section>

        {/* ---- HR ---- */}
        <Section id="careers" tone="paper" eyebrow={tr({ ar: 'الموارد البشرية', en: 'Human resources' })} title={tr(hr.title)}>
          <div className="ab-hr">
            <div className="ab-hr__text">
              {hr.paragraphs.map((p, k) => (
                <p key={k}>{tr(p)}</p>
              ))}
            </div>
            <ul role="list" className="ab-hr__links">
              {hr.links.map((l, k) => (
                <li key={k}>
                  <Icon name={k === 0 ? 'bill' : 'user'} size={20} />
                  <span>{tr(l)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* ---- media ---- */}
        <Section id="media" eyebrow={tr({ ar: 'المركز الإعلامي', en: 'Media centre' })} title={tr({ ar: 'بيانات وتصريحات صحفية', en: 'Press releases' })}>
          <PostList posts={pressReleases.map((p) => ({ title: p.title, date: p.date, body: p.body ? [p.body] : undefined }))} />
        </Section>

        {/* ---- tenders ---- */}
        <Section id="tenders" tone="paper" eyebrow={tr({ ar: 'الإعلانات', en: 'Announcements' })} title={tr({ ar: 'المناقصات وطلبات العروض', en: 'Tenders and requests for proposals' })}>
          <DataTable
            caption={{ ar: 'المناقصات وطلبات العروض', en: 'Tenders and RFPs' }}
            rows={tenders}
            columns={[
              { key: 'who', label: { ar: 'الجهة الطالبة', en: 'Requested by' }, render: (r) => tr(r.requester), primary: true },
              { key: 'pub', label: { ar: 'تاريخ النشر', en: 'Published' }, render: (r) => <time dateTime={r.published}>{formatDate(r.published, locale)}</time>, nowrap: true },
            ]}
          />
        </Section>
      </PageTabs>
    </>
  );
}
