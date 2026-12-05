'use client';

import { Children, isValidElement, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { LLink, useLocale, useTr, type T } from '../i18n/locale';
import { Icon, type IconName } from './Icon';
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

/* ---------- page tabs: one section on screen at a time ---------- */
export type TabItem = { id: string; label: T; icon?: IconName };

/**
 * Wrap a page's <Section id="…"> children: only the selected one is shown.
 * Desktop gets a tab bar; phones get a single "section picker" button that
 * opens the full list. The URL hash follows the tab, so /about#history and
 * in-page links to #history keep working. Hidden sections stay in the HTML.
 */
export function PageTabs({ items, children }: { items: TabItem[]; children: ReactNode }) {
  const tr = useTr();
  const ids = useMemo(() => items.map((i) => i.id), [items]);
  const [active, setActive] = useState(ids[0]);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLDivElement>(null);
  const wantScroll = useRef(false);

  const index = Math.max(0, ids.indexOf(active));
  const prev = items[index - 1];
  const next = items[index + 1];

  // a new tab opens like a new screen: from the top of the page, no scrolling animation
  const scrollToTop = () => {
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const select = (id: string, scroll = true) => {
    setActive(id);
    setOpen(false);
    if (window.location.hash !== `#${id}`) window.history.replaceState(window.history.state, '', `#${id}`);
    wantScroll.current = scroll;
  };

  // hash → tab: on load, on back/forward, and for any link to #id on this page
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (ids.includes(h)) {
        setActive(h);
        wantScroll.current = true;
      }
    };
    fromHash();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      const h = decodeURIComponent(url.hash.slice(1));
      if (url.pathname === window.location.pathname && ids.includes(h)) {
        e.preventDefault();
        setActive(h);
        setOpen(false);
        window.history.replaceState(window.history.state, '', `#${h}`);
        wantScroll.current = true;
      }
    };
    window.addEventListener('hashchange', fromHash);
    window.addEventListener('popstate', fromHash);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('hashchange', fromHash);
      window.removeEventListener('popstate', fromHash);
      document.removeEventListener('click', onClick, true);
    };
  }, [ids]);

  // after a change: scroll up to the new section, keep its tab in view
  useEffect(() => {
    if (wantScroll.current) {
      wantScroll.current = false;
      scrollToTop();
    }
    const b = bar.current;
    const tab = b?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (b && tab && b.scrollWidth > b.clientWidth) {
      const r = tab.getBoundingClientRect();
      const box = b.getBoundingClientRect();
      b.scrollBy({ left: r.left + r.width / 2 - (box.left + box.width / 2), behavior: 'smooth' });
    }
  }, [active]);

  // close the phone picker on outside tap / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!picker.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        picker.current?.querySelector<HTMLElement>('.kx-picker__btn')?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    picker.current?.querySelector<HTMLElement>('[aria-current="true"]')?.focus();
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // arrow keys move between tabs (mirrored in RTL)
  const onTabKey = (e: React.KeyboardEvent) => {
    const rtl = document.documentElement.dir === 'rtl';
    const step = ({ ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 } as Record<string, number>)[e.key];
    let to = -1;
    if (step) to = (index + step + ids.length) % ids.length;
    if (e.key === 'Home') to = 0;
    if (e.key === 'End') to = ids.length - 1;
    if (to < 0) return;
    e.preventDefault();
    select(ids[to], false);
    bar.current?.querySelector<HTMLElement>(`[data-id="${ids[to]}"]`)?.focus();
  };

  const sections = Children.toArray(children).filter(isValidElement) as React.ReactElement<{ id?: string }>[];
  const current = items[index];
  const navLabel = tr({ ar: 'أقسام الصفحة', en: 'Page sections' });

  return (
    <div className="kx-tabs">
      <nav className="kx-tabs__nav" aria-label={navLabel}>
        {/* tablet & desktop: tab bar */}
        <div ref={bar} className="wrap kx-tabs__bar" role="tablist" aria-label={navLabel}>
          {items.map((i, k) => (
            <button
              key={i.id}
              type="button"
              role="tab"
              id={`${i.id}-tab`}
              data-id={i.id}
              aria-selected={k === index}
              aria-controls={`${i.id}-panel`}
              tabIndex={k === index ? 0 : -1}
              className="kx-tab"
              onClick={() => select(i.id)}
              onKeyDown={onTabKey}
            >
              {i.icon && <Icon name={i.icon} size={16} />}
              {tr(i.label)}
            </button>
          ))}
        </div>

        {/* phones: one button that opens the list */}
        <div ref={picker} className="kx-picker">
          <button type="button" className="kx-picker__btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span className="kx-picker__count num" aria-hidden="true">
              {index + 1}/{items.length}
            </span>
            <span className="kx-picker__label">
              <span className="visually-hidden">{navLabel}: </span>
              {tr(current.label)}
            </span>
            <svg className="kx-picker__caret" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {open && (
            <ul role="list" className="kx-picker__menu">
              {items.map((i, k) => (
                <li key={i.id}>
                  <button type="button" className="kx-picker__opt" aria-current={k === index ? 'true' : undefined} onClick={() => select(i.id)}>
                    <span className="kx-picker__n num" aria-hidden="true">
                      {String(k + 1).padStart(2, '0')}
                    </span>
                    <span>{tr(i.label)}</span>
                    {k === index && <Icon name="check" size={18} className="kx-picker__tick" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>

      {sections.map((s, k) => {
        const id = s.props.id ?? `s${k}`;
        return (
          <div key={id} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab`} hidden={id !== active} className="kx-tabs__panel">
            {s}
          </div>
        );
      })}

      {/* previous / next: move through the page without the menu */}
      {(prev || next) && (
        <div className="wrap kx-tabs__steps">
          {prev ? (
            <button type="button" className="kx-tabs__step" onClick={() => select(prev.id)}>
              <Icon name="arrow" size={16} className="kx-flip" />
              <span>
                <small>{tr({ ar: 'السابق', en: 'Previous' })}</small>
                {tr(prev.label)}
              </span>
            </button>
          ) : (
            <span />
          )}
          {next && (
            <button type="button" className="kx-tabs__step kx-tabs__step--next" onClick={() => select(next.id)}>
              <span>
                <small>{tr({ ar: 'التالي', en: 'Next' })}</small>
                {tr(next.label)}
              </span>
              <Icon name="arrow" size={16} />
            </button>
          )}
        </div>
      )}
    </div>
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
  // back to page 1 when the list changes (adjusting state during render, not in an effect)
  const key = `${items.length}:${perPage}`;
  const [seen, setSeen] = useState(key);
  if (seen !== key) {
    setSeen(key);
    setPage(0);
  }
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const safe = seen !== key ? 0 : Math.min(page, pages - 1);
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
/**
 * One continuous rail. Phones: rail on the start edge, year above each card.
 * Desktop: rail in the middle, cards alternate sides with the year opposite.
 * Shows the first few milestones, then "Show the full history".
 */
export function Timeline({ items, initial: first = 6 }: { items: { year: number; text: T }[]; initial?: number }) {
  const tr = useTr();
  const top = useRef<HTMLDivElement>(null);
  const [all, setAll] = useState(false);
  const sorted = useMemo(() => [...items].sort((a, b) => a.year - b.year), [items]);
  const list = all ? sorted : sorted.slice(0, first);
  const more = sorted.length - first;
  return (
    <div className="kx-tl" ref={top}>
      {sorted.length > 1 && (
        <p className="kx-tl__span num">
          {sorted[0].year} – {sorted[sorted.length - 1].year}
        </p>
      )}
      <ol role="list" className={`kx-tl__list ${!all && more > 0 ? 'is-clipped' : ''}`}>
        {list.map((it, k) => (
          <li key={it.year + it.text.en} className="kx-tl__item" style={{ ['--k' as string]: Math.max(0, k - first) }}>
            <span className="kx-tl__dot" aria-hidden="true" />
            <span className="kx-tl__year num">{it.year}</span>
            <p className="kx-tl__card">{tr(it.text)}</p>
          </li>
        ))}
      </ol>
      {more > 0 && (
        <button
          type="button"
          className="kx-more kx-tl__toggle"
          aria-expanded={all}
          onClick={() => {
            if (all) {
              const el = top.current;
              if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
            }
            setAll(!all);
          }}
        >
          {all ? tr({ ar: 'عرض أقل', en: 'Show less' }) : tr({ ar: `عرض التاريخ كاملاً (${more} محطة أخرى)`, en: `Show the full history (${more} more)` })}
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style={{ rotate: all ? '180deg' : undefined }}>
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}

/* ---------- posts (activities, CSR, press) ---------- */
export type PostItem = { date?: string; title: T; body?: string[]; image?: string };
export function formatDate(iso: string, locale: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-SY-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(Date.UTC(y, m - 1, d)));
}

/* Local copies of official photos: put the file in public/official/posts/
   (same file name as on the CDN) and list it here. Anything not listed loads
   from Syrian Telecom's own image server (allowed in next.config.ts). */
const LOCAL_PHOTOS = new Set<string>([]);
const photoUrl = (src?: string) => {
  if (!src) return undefined;
  const name = src.split('/').pop()!;
  return LOCAL_PHOTOS.has(name) ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/official/posts/${name}` : src;
};

/**
 * Loads a post photo off-screen. The official image server is often
 * unreachable from outside Syria and then hangs instead of failing, so a photo
 * that hasn't arrived after a few seconds counts as missing. A missing photo
 * never leaves an empty box or a logo placeholder: the slot shows the date.
 */
const PHOTO_TIMEOUT_MS = 5000;
function usePhoto(raw?: string) {
  const src = photoUrl(raw);
  const [state, setState] = useState<'loading' | 'ok' | 'failed'>(src ? 'loading' : 'failed');
  useEffect(() => {
    if (!src) return;
    const img = new Image();
    const timer = window.setTimeout(() => setState((s) => (s === 'loading' ? 'failed' : s)), PHOTO_TIMEOUT_MS);
    img.onload = () => {
      window.clearTimeout(timer);
      setState('ok');
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      setState('failed');
    };
    img.src = src;
    return () => {
      window.clearTimeout(timer);
      img.onload = img.onerror = null;
    };
  }, [src]);
  return { src, state };
}

/** Start column of a post row: the photo with a date tag, or a large date block. */
function PostMedia({ post }: { post: PostItem }) {
  const locale = useLocale();
  const { src, state } = usePhoto(post.image);
  const photo = state === 'ok' && src;
  const intl = locale === 'ar' ? 'ar-SY-u-nu-latn' : 'en-GB';
  const when = post.date ? new Date(`${post.date}T00:00:00Z`) : null;
  const part = (o: Intl.DateTimeFormatOptions) => (when ? new Intl.DateTimeFormat(intl, { ...o, timeZone: 'UTC' }).format(when) : '');
  return (
    <div className={`kx-post__media ${photo ? 'has-photo' : ''}`}>
      {photo && <img src={src} alt="" decoding="async" />}
      {post.date &&
        (photo ? (
          <time className="kx-post__chip" dateTime={post.date}>
            {formatDate(post.date, locale)}
          </time>
        ) : (
          <time className="kx-post__day" dateTime={post.date}>
            <b className="num">{part({ day: 'numeric' })}</b>
            <span>{part({ month: 'long' })}</span>
            <span className="num">{part({ year: 'numeric' })}</span>
          </time>
        ))}
    </div>
  );
}

/** Photo at the top of the reader window, only once it has actually loaded. */
function ReaderPhoto({ src: raw }: { src?: string }) {
  const { src, state } = usePhoto(raw);
  if (state === 'failed' || !src) return null;
  return <span className="kx-reader__media" aria-hidden="true">{state === 'ok' && <img src={src} alt="" decoding="async" />}</span>;
}

/**
 * News rows (date or photo, title, two-line excerpt), one per line so any
 * number of posts reads as a tidy list: no half-empty grid rows, no cards
 * stretched to a neighbour's height. "Read more" opens the whole post in a
 * glass reader window with previous / next.
 */
export function PostList({ posts, initial: first = 6 }: { posts: PostItem[]; initial?: number }) {
  const tr = useTr();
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
            <li key={`${p.date}-${k}`} className={`kx-post ${p.date || p.image ? '' : 'kx-post--bare'}`} style={{ ['--k' as string]: k }}>
              {(p.date || p.image) && <PostMedia post={p} />}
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

  // close with an exit animation (slide down on phones, fade/sink on desktop)
  const [closing, setClosing] = useState(false);
  const requestClose = () => {
    const d = ref.current;
    if (!d || closing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return d.close();
    setClosing(true);
    window.setTimeout(() => d.close(), 320);
  };

  return (
    <dialog
      ref={ref}
      className={`kx-reader ${closing ? 'is-closing' : ''}`}
      aria-labelledby="kx-reader-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault(); // Escape: animate out instead of vanishing
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) requestClose(); // click on the backdrop
      }}
    >
      <article className="kx-reader__panel" key={index}>
        <button type="button" className="kx-reader__close" onClick={requestClose} aria-label={tr({ ar: 'إغلاق', en: 'Close' })}>
          <Icon name="close" size={20} />
        </button>
        <div className="kx-reader__scroll">
          {p.image && <ReaderPhoto src={p.image} />}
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
