'use client';

import { LLink, useTr } from '../i18n/locale';
import { PageHero } from '../components/ui';
import { Icon } from '../components/Icon';
import { pendingPages } from '../content/sitemap';
import NotFound from './NotFound';
import './pages.css';
import './Service.css';

/**
 * A page that exists in the official site's structure but whose content has
 * not been provided yet (IT services, citizen service centre, important
 * numbers). It keeps its place in the navigation and points to the other
 * items of its section; no content is invented here.
 */
/** `path` is the page path without locale, e.g. "it-services". */
export default function SectionPage({ path }: { path: string }) {
  const tr = useTr();
  const entry = pendingPages.find((p) => p.path === path);
  if (!entry) return <NotFound />;
  const siblings = entry.section.items.filter((it) => it.to.replace(/^\//, '') !== path);
  const crumbs = entry.section.to === `/${path}` ? [] : [{ to: entry.section.to, label: entry.section.label }];

  return (
    <>
      <PageHero
        title={tr(entry.label)}
        crumbs={crumbs}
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
