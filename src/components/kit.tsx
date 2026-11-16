import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { LLink, useLocale, useTr, type T } from '../i18n/locale';
import { Icon, type IconName } from './Icon';
import logoMark from '../assets/web/logo-mark.webp';
import './kit.css';

/**
 * Presentation kit for the official content (content/official): one calm,
 * consistent way to show lists, tables, people, timelines and posts.
 */

/* ---------- section ---------- */
export function Section({
  id,
  eyebrow,
  title,
  lede,
  icon,
  tone,
  aside,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lede?: ReactNode;
  icon?: IconName;
  tone?: 'paper' | 'navy';
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`kx-sec ${tone ? `kx-sec--${tone}` : ''}`} aria-labelledby={id ? `${id}-t` : undefined}>
      <div className="wrap">
        <header className="kx-sec__head">
          <div className="kx-sec__titles">
            {eyebrow && (
              <p className="kx-eyebrow">
                {icon && <Icon name={icon} size={16} />}
                {eyebrow}
              </p>
            )}
            <h2 id={id ? `${id}-t` : undefined} className="kx-sec__title">
              {title}
            </h2>
            {lede && <div className="kx-sec__lede">{lede}</div>}
          </div>
          {aside && <div className="kx-sec__aside">{aside}</div>}
        </header>
        {children}
      </div>
    </section>
  );
}

/* ---------- sticky in-page navigation with scroll-spy ---------- */
export function PageNav({ items }: { items: { id: string; label: T }[] }) {
  const tr = useTr();
  const [active, setActive] = useState(items[0]?.id);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  // keep the active chip in view on small screens
  useEffect(() => {
    const chip = bar.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    chip?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [active]);
  return (
    <nav className="kx-pagenav" aria-label={tr({ ar: 'أقسام الصفحة', en: 'On this page' })}>
      <div ref={bar} className="wrap kx-pagenav__bar">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} data-id={i.id} className="kx-chip" aria-current={active === i.id ? 'true' : undefined}>
            {tr(i.label)}
          </a>
        ))}
      </div>
    </nav>
  );
}

/* ---------- grid of named items (services, features, circuits…) ---------- */
export type GridItem = { label: T; to?: string };
export function ItemGrid({ items, icon = 'check', cols }: { items: (T | GridItem)[]; icon?: IconName; cols?: 2 | 3 | 4 }) {
  const tr = useTr();
  const norm: GridItem[] = items.map((i) => ('label' in i ? (i as GridItem) : { label: i as T }));
  return (
    <ul role="list" className="kx-grid" style={cols ? { ['--cols' as string]: cols } : undefined}>
      {norm.map((it, k) => (
        <li key={k} style={{ ['--k' as string]: k }}>
          {it.to ? (
            <LLink to={it.to} className="kx-item kx-item--link">
              <span className="kx-item__icon" aria-hidden="true">
                <Icon name={icon} size={18} />
              </span>
              <span className="kx-item__label">{tr(it.label)}</span>
              <Icon name="chevron" size={16} className="kx-item__go" />
            </LLink>
          ) : (
            <div className="kx-item">
              <span className="kx-item__icon" aria-hidden="true">
                <Icon name={icon} size={18} />
              </span>
              <span className="kx-item__label">{tr(it.label)}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ---------- small pills (values, governorates, banks…) ---------- */
export function Pills({ items, icon }: { items: T[]; icon?: IconName }) {
  const tr = useTr();
  return (
    <ul role="list" className="kx-pills">
      {items.map((p, k) => (
        <li key={k} className="kx-pill">
          {icon && <Icon name={icon} size={15} />}
          {tr(p)}
        </li>
      ))}
    </ul>
  );
}

/* ---------- pagination: numbered pages, animated swap ---------- */
export function usePages<R>(items: R[], perPage: number) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const safe = Math.min(page, pages - 1);
  useEffect(() => setPage(0), [items.length, perPage]);
  return { page: safe, pages, setPage, slice: items.slice(safe * perPage, safe * perPage + perPage) };
}

/** first, last, and the pages around the current one; -1 marks a gap */
function pageWindow(page: number, pages: number): number[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i);
  const set = new Set([0, pages - 1, page - 1, page, page + 1].filter((i) => i >= 0 && i < pages));
  const sorted = [...set].sort((a, b) => a - b);
  const out: number[] = [];
  sorted.forEach((i, k) => {
    if (k > 0 && i - sorted[k - 1] > 1) out.push(-1);
    out.push(i);
  });
  return out;
}

export function Pager({ page, pages, onPage, anchor }: { page: number; pages: number; onPage: (p: number) => void; anchor?: React.RefObject<HTMLElement | null> }) {
  const tr = useTr();
  if (pages <= 1) return null;
  const go = (p: number) => {
    onPage(p);
    const el = anchor?.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  return (
    <nav className="kx-pager" aria-label={tr({ ar: 'الصفحات', en: 'Pages' })}>
      <button type="button" className="kx-pager__step" disabled={page === 0} onClick={() => go(page - 1)} aria-label={tr({ ar: 'الصفحة السابقة', en: 'Previous page' })}>
        <Icon name="chevron" size={16} className="kx-flip" />
      </button>
      <ol role="list" className="kx-pager__pages">
        {pageWindow(page, pages).map((i, k) =>
          i < 0 ? (
            <li key={`gap${k}`} className="kx-pager__gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={i}>
              <button type="button" className="kx-pager__num num" aria-current={i === page ? 'page' : undefined} onClick={() => go(i)}>
                {i + 1}
              </button>
            </li>
          ),
        )}
      </ol>
      <button type="button" className="kx-pager__step" disabled={page === pages - 1} onClick={() => go(page + 1)} aria-label={tr({ ar: 'الصفحة التالية', en: 'Next page' })}>
        <Icon name="chevron" size={16} />
      </button>
      <span className="kx-pager__of" aria-live="polite">
        {tr({ ar: `${page + 1} من ${pages}`, en: `${page + 1} of ${pages}` })}
      </span>
    </nav>
  );
}

/* ---------- data table: searchable, becomes cards on phones ---------- */
export type Column<R> = { key: string; label: T; render: (r: R) => ReactNode; align?: 'end'; primary?: boolean; nowrap?: boolean };
export function DataTable<R>({
  caption,
  columns,
  rows,
  search,
  pageSize,
  empty,
}: {
  caption: T;
  columns: Column<R>[];
  rows: R[];
  search?: { placeholder: T; match: (r: R, q: string) => boolean };
  pageSize?: number;
  empty?: T;
}) {
  const tr = useTr();
  const [q, setQ] = useState('');
  const top = useRef<HTMLDivElement>(null);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return needle && search ? rows.filter((r) => search.match(r, needle)) : rows;
  }, [q, rows, search]);
  const { page, pages, setPage, slice: visible } = usePages(shown, pageSize ?? Math.max(shown.length, 1));
  return (
    <div className="kx-table" ref={top}>
      {search && (
        <label className="kx-search">
          <Icon name="search" size={18} />
          <span className="visually-hidden">{tr(search.placeholder)}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr(search.placeholder)} />
          {q && (
            <span className="kx-search__count num" aria-live="polite">
              {shown.length}
            </span>
          )}
        </label>
      )}
      <div className="kx-table__scroll">
        <table>
          <caption className="visually-hidden">{tr(caption)}</caption>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" data-align={c.align}>
                  {tr(c.label)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody key={page} className="kx-swap">
            {visible.map((r, k) => (
              <tr key={k}>
                {columns.map((c) => (
                  <td key={c.key} data-label={tr(c.label)} data-align={c.align} data-primary={c.primary || undefined} data-nowrap={c.nowrap || undefined}>
                    {c.render(r)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p className="kx-table__empty">{tr(empty ?? { ar: 'لا توجد نتائج.', en: 'No results.' })}</p>}
      </div>
      <Pager page={page} pages={pages} onPage={setPage} anchor={top} />
    </div>
  );
}

/* ---------- people ---------- */
export type PersonItem = { name: T; role: T };
const initial = (name: string) => {
  const words = name.replace(/^(الدكتورة?|المهندسة?|Dr\.|Eng\.)\s+/u, '').split(/\s+/);
  return (words[0]?.[0] ?? '') + (words.length > 1 ? words[words.length - 1].replace(/^ال/u, '')[0] ?? '' : '');
};
export function PeopleGrid({ people, lead = 1 }: { people: PersonItem[]; lead?: number }) {
  const tr = useTr();
  return (
    <ul role="list" className="kx-people">
      {people.map((p, k) => (
        <li key={k} className={`kx-person ${k < lead ? 'kx-person--lead' : ''}`}>
          <span className="kx-person__avatar" aria-hidden="true">
            {initial(tr(p.name))}
          </span>
          <span className="kx-person__text">
            <span className="kx-person__name">{tr(p.name)}</span>
            <span className="kx-person__role">{tr(p.role)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- timeline ---------- */
export function Timeline({ items, initial: first = 8 }: { items: { year: number; text: T }[]; initial?: number }) {
  const tr = useTr();
  const top = useRef<HTMLDivElement>(null);
  const { page, pages, setPage, slice: list } = usePages(items, first);
  return (
    <div className="kx-timeline" ref={top}>
      <ol role="list" key={page} className="kx-swap">
        {list.map((it) => (
          <li key={it.year + it.text.en}>
            <span className="kx-timeline__year num">{it.year}</span>
            <p>{tr(it.text)}</p>
          </li>
        ))}
      </ol>
      <Pager page={page} pages={pages} onPage={setPage} anchor={top} />
    </div>
  );
}

/* ---------- posts (activities, CSR, press) ---------- */
export type PostItem = { date?: string; title: T; body?: string[]; image?: string };
export function formatDate(iso: string, locale: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-SY-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(Date.UTC(y, m - 1, d)));
}

/* Local copies of official photos (src/assets/official/posts/<same file
   name>) are used first; otherwise the photo loads from Syrian Telecom's own
   image server. */
const localPhotos = import.meta.glob('../assets/official/posts/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const photoUrl = (src?: string) => {
  if (!src) return undefined;
  const name = src.split('/').pop()!;
  return Object.entries(localPhotos).find(([k]) => k.endsWith('/' + name))?.[1] ?? src;
};

/** A post photo; falls back to a branded backdrop if it can't be loaded. */
function PostImage({ src: raw, className }: { src?: string; className: string }) {
  const src = photoUrl(raw);
  const [failed, setFailed] = useState(false);
  return (
    <span className={`${className} ${!src || failed ? 'is-fallback' : ''}`} aria-hidden="true">
      {src && !failed ? <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} /> : <img className="kx-mark" src={logoMark} alt="" />}
    </span>
  );
}

/**
 * Media cards (photo, date, title, two-line excerpt). "Read more" opens the
 * whole post in a glass reader window with previous / next, instead of
 * stretching the card.
 */
export function PostList({ posts, initial: first = 6 }: { posts: PostItem[]; initial?: number }) {
  const tr = useTr();
  const locale = useLocale();
  const [open, setOpen] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const sorted = useMemo(() => [...posts].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')), [posts]);
  const { page, pages, setPage, slice: list } = usePages(sorted, first);
  return (
    <div ref={top}>
      <ul role="list" className="kx-posts kx-swap" key={page}>
        {list.map((p, k) => {
          const body = p.body?.filter(Boolean) ?? [];
          const hasMore = body.length > 0;
          return (
            <li key={k} className={`kx-post ${k === 0 && page === 0 && p.image ? 'kx-post--lead' : ''} ${p.image ? '' : 'kx-post--text'}`} style={{ ['--k' as string]: k }}>
              {p.image && <PostImage src={p.image} className="kx-post__media" />}
              {p.date && (
                <time className="kx-post__date" dateTime={p.date}>
                  {formatDate(p.date, locale)}
                </time>
              )}
              <div className="kx-post__text">
                <h3 className="kx-post__title">{tr(p.title)}</h3>
                {hasMore && (
                  <p className="kx-post__excerpt" lang="ar" dir="rtl">
                    {body[0]}
                  </p>
                )}
                {hasMore && (
                  <button type="button" className="kx-post__open" onClick={() => setOpen(k)} aria-haspopup="dialog">
                    {tr({ ar: 'اقرأ المزيد', en: 'Read more' })}
                    <Icon name="arrow" size={15} />
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <Pager page={page} pages={pages} onPage={setPage} anchor={top} />
      {open !== null && <PostReader posts={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}

function PostReader({ posts, index, onIndex, onClose }: { posts: PostItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const tr = useTr();
  const locale = useLocale();
  const ref = useRef<HTMLDialogElement>(null);
  const p = posts[index];
  const readable = posts.map((x, i) => (x.body?.some(Boolean) ? i : -1)).filter((i) => i >= 0);
  const pos = readable.indexOf(index);
  const prev = pos > 0 ? readable[pos - 1] : null;
  const next = pos < readable.length - 1 ? readable[pos + 1] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    d.showModal();
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = before;
    };
  }, []);
  useEffect(() => {
    ref.current?.querySelector('.kx-reader__scroll')?.scrollTo({ top: 0 });
  }, [index]);

  return (
    <dialog
      ref={ref}
      className="kx-reader"
      aria-labelledby="kx-reader-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close(); // click on the backdrop
      }}
    >
      <article className="kx-reader__panel" key={index}>
        <button type="button" className="kx-reader__close" onClick={() => ref.current?.close()} aria-label={tr({ ar: 'إغلاق', en: 'Close' })}>
          <Icon name="close" size={20} />
        </button>
        <div className="kx-reader__scroll">
          {p.image && <PostImage src={p.image} className="kx-reader__media" />}
          <div className="kx-reader__content">
            {p.date && (
              <time className="kx-reader__date" dateTime={p.date}>
                <Icon name="clock" size={14} />
                {formatDate(p.date, locale)}
              </time>
            )}
            <h2 id="kx-reader-title" className="kx-reader__title">
              {tr(p.title)}
            </h2>
            {locale === 'en' && <p className="kx-reader__note">Published in Arabic</p>}
            <div className="kx-reader__body" lang="ar" dir="rtl">
              {p.body?.filter(Boolean).map((para, i) => <p key={i}>{para}</p>)}
            </div>
          </div>
        </div>
        <footer className="kx-reader__nav">
          <button type="button" className="kx-reader__step" disabled={prev === null} onClick={() => prev !== null && onIndex(prev)}>
            <Icon name="arrow" size={16} className="kx-flip" />
            {tr({ ar: 'السابق', en: 'Previous' })}
          </button>
          <span className="kx-reader__count num">
            {pos + 1} / {readable.length}
          </span>
          <button type="button" className="kx-reader__step" disabled={next === null} onClick={() => next !== null && onIndex(next)}>
            {tr({ ar: 'التالي', en: 'Next' })}
            <Icon name="arrow" size={16} />
          </button>
        </footer>
      </article>
    </dialog>
  );
}

/* ---------- notice / callout ---------- */
export function Notice({ icon = 'info', title, tone = 'info', children, date }: { icon?: IconName; title?: string; tone?: 'info' | 'warn' | 'brand'; children: ReactNode; date?: string }) {
  const locale = useLocale();
  return (
    <div className={`kx-notice kx-notice--${tone}`}>
      <span className="kx-notice__icon" aria-hidden="true">
        <Icon name={icon} size={20} />
      </span>
      <div className="kx-notice__body">
        {date && (
          <time className="kx-notice__date" dateTime={date}>
            {formatDate(date, locale)}
          </time>
        )}
        {title && <p className="kx-notice__title">{title}</p>}
        {children}
      </div>
    </div>
  );
}

/* ---------- numbered steps ---------- */
export function Steps({ items }: { items: T[] }) {
  const tr = useTr();
  return (
    <ol role="list" className="kx-steps">
      {items.map((s, k) => (
        <li key={k}>
          <span className="kx-steps__n num" aria-hidden="true">
            {k + 1}
          </span>
          <span>{tr(s)}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- big contact number card ---------- */
export function NumberCard({ number, title, body, icon = 'phone', tone }: { number: string; title: string; body?: ReactNode; icon?: IconName; tone?: 'navy' }) {
  return (
    <a href={`tel:${number}`} className={`kx-number ${tone ? 'kx-number--navy' : ''}`}>
      <span className="kx-number__icon" aria-hidden="true">
        <Icon name={icon} size={22} />
      </span>
      <span className="kx-number__digits num">{number}</span>
      <span className="kx-number__title">{title}</span>
      {body && <span className="kx-number__body">{body}</span>}
    </a>
  );
}
