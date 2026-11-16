import { useLocation } from 'react-router-dom';
import { LLink, useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Icon } from '../components/Icon';
import { pendingPages } from '../content/sitemap';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import NotFound from './NotFound';
import './pages.css';
import './Service.css';

/**
 * A page that exists in the official site's structure but whose content has
 * not been provided yet (IT services, citizen service centre, important
 * numbers). It keeps its place in the navigation and points to the other
 * items of its section; no content is invented here.
 */
export default function SectionPage() {
  const tr = useTr();
  const { pathname } = useLocation();
  const path = pathname.split('/').slice(2).join('/');
  const entry = pendingPages.find((p) => p.path === path);
  useDocumentTitle(entry?.label ?? { ar: 'السورية للاتصالات', en: 'Syrian Telecom' });
  if (!entry) return <NotFound />;
  const siblings = entry.section.items.filter((it) => it.to.replace(/^\//, '') !== path);
  const crumbs = entry.section.to === `/${path}` ? [] : [{ to: entry.section.to, label: entry.section.label }];

  return (
    <>
      <PageHero
        title={tr(entry.label)}
        crumbs={[...crumbs, { to: `/${path}`, label: entry.label }]}
        lede={tr({ ar: 'محتوى هذه الصفحة قيد التحديث.', en: 'This page’s content is being updated.' })}
      />
      {siblings.length > 0 && (
        <section className="section" aria-labelledby="sec-more">
          <div className="wrap stack" style={{ ['--stack' as string]: 'var(--s-5)' }}>
            <h2 id="sec-more">{tr(entry.section.label)}</h2>
            <div className="tiles">
              {siblings.map((s) => (
                <LLink key={s.to + tr(s.label)} to={s.to} className="tile">
                  <span className="tile__title">{tr(s.label)}</span>
                  <Icon name="chevron" size={16} />
                </LLink>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
