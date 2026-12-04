'use client';

import { useId, type ReactNode, type ButtonHTMLAttributes, type ComponentProps } from 'react';
import { LLink, useTr, type T } from '../i18n/locale';
import { Icon, type IconName } from './Icon';
import { contact } from '../content/site';
import pageHeroImg from '../assets/slideimg3.jpg';
import './ui.css';

type Variant = 'primary' | 'secondary' | 'ghost' | 'on-dark';

/* ---------- Buttons ---------- */
export function Button({ variant = 'primary', icon, busy, children, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: IconName; busy?: boolean }) {
  return (
    <button className={`btn btn--${variant} ${className ?? ''}`} aria-busy={busy || undefined} disabled={busy || rest.disabled} {...rest}>
      {busy ? <span className="btn__spinner" aria-hidden="true" /> : icon ? <Icon name={icon} size={18} /> : null}
      <span>{children}</span>
    </button>
  );
}

export function ButtonLink({ to, variant = 'primary', icon, arrow, children, className }: { to: string; variant?: Variant; icon?: IconName; arrow?: boolean; children: ReactNode; className?: string }) {
  const external = /^(https?:|tel:|mailto:)/.test(to);
  const cls = `btn btn--${variant} ${className ?? ''}`;
  const inner = (
    <>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {arrow && <Icon name="arrow" size={16} className="btn__arrow" />}
    </>
  );
  if (external)
    return (
      <a className={cls} href={to} {...(to.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {inner}
      </a>
    );
  return (
    <LLink className={cls} to={to}>
      {inner}
    </LLink>
  );
}

/** Text link with a direction-aware chevron — used for "go deeper" actions. */
export function MoreLink({ to, children, tone }: { to: string; children: ReactNode; tone?: 'dark' }) {
  return (
    <LLink to={to} className={`more-link ${tone === 'dark' ? 'more-link--dark' : ''}`}>
      <span>{children}</span>
      <Icon name="chevron" size={16} />
    </LLink>
  );
}

export function CallLink({ tone }: { tone?: 'dark' }) {
  const tr = useTr();
  return (
    <a className={`call-link ${tone === 'dark' ? 'call-link--dark' : ''}`} href={`tel:${contact.hotline}`}>
      <Icon name="phone" size={18} />
      <span>
        {tr({ ar: 'اتصل بـ', en: 'Call' })} <span className="num">{contact.hotline}</span>
      </span>
    </a>
  );
}

/* ---------- Glass surface ---------- */
/**
 * Layered glass: backdrop blur + saturation, a specular top edge and an inner
 * refraction gradient. Falls back to a solid tinted surface where backdrop-filter
 * is unsupported or the user prefers reduced transparency.
 */
export function Glass({ children, className, as: Tag = 'div', tone = 'dark' }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'nav' | 'aside'; tone?: 'dark' | 'light' }) {
  return <Tag className={`glass glass--${tone} ${className ?? ''}`}>{children}</Tag>;
}

/* ---------- Page header for internal pages ---------- */
/**
 * Every inner page opens with this hero, and every hero shows the same
 * breadcrumb: Home › parent pages (`crumbs`) › this page (`here`, defaults to
 * the title; pass a short name when the title is a phrase or question).
 */
export function PageHero({
  title,
  here,
  lede,
  crumbs = [],
  children,
  tone = 'navy',
}: {
  title: string;
  here?: string;
  lede?: string;
  crumbs?: { to: string; label: T }[];
  children?: ReactNode;
  tone?: 'navy' | 'paper';
}) {
  const tr = useTr();
  return (
    <header className={`page-hero page-hero--${tone}`} data-header={tone === 'navy' ? 'dark' : undefined}>
      {tone === 'navy' && <img className="page-hero__photo" src={pageHeroImg.src} alt="" aria-hidden="true" width={1376} height={768} decoding="async" fetchPriority="high" />}
      <div className="page-hero__filament" aria-hidden="true" />
      <div className="wrap page-hero__inner">
        <nav aria-label={tr({ ar: 'مسار التصفح', en: 'Breadcrumb' })} className="crumbs">
          <ol role="list">
            <li>
              <LLink to="/">{tr({ ar: 'الرئيسية', en: 'Home' })}</LLink>
            </li>
            {crumbs.map((c) => (
              <li key={c.to}>
                <Icon name="chevron" size={14} />
                <LLink to={c.to}>{tr(c.label)}</LLink>
              </li>
            ))}
            <li>
              <Icon name="chevron" size={14} />
              <span aria-current="page">{here ?? title}</span>
            </li>
          </ol>
        </nav>
        <h1 className="page-hero__title">{title}</h1>
        {lede && <p className="page-hero__lede">{lede}</p>}
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
    </header>
  );
}

/* ---------- Form fields ---------- */
type FieldBase = { label: string; hint?: string; error?: string };

export function TextField({ label, hint, error, ...rest }: FieldBase & ComponentProps<'input'>) {
  const id = useId();
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {hint && <p id={`${id}-hint`} className="field__hint">{hint}</p>}
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={[hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined} {...rest} />
      {error && (
        <p id={`${id}-err`} className="field__error">
          <Icon name="alert" size={16} />
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({ label, hint, error, children, ...rest }: FieldBase & ComponentProps<'select'>) {
  const id = useId();
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {hint && <p id={`${id}-hint`} className="field__hint">{hint}</p>}
      <div className="field__select">
        <select id={id} aria-invalid={error ? true : undefined} aria-describedby={[hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined} {...rest}>
          {children}
        </select>
        <Icon name="chevron" size={16} className="field__select-icon" />
      </div>
      {error && (
        <p id={`${id}-err`} className="field__error">
          <Icon name="alert" size={16} />
          {error}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, hint, error, ...rest }: FieldBase & ComponentProps<'textarea'>) {
  const id = useId();
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {hint && <p id={`${id}-hint`} className="field__hint">{hint}</p>}
      <textarea id={id} aria-invalid={error ? true : undefined} aria-describedby={[hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined} {...rest} />
      {error && (
        <p id={`${id}-err`} className="field__error">
          <Icon name="alert" size={16} />
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Status messages ---------- */
export function Notice({ tone, title, children, icon }: { tone: 'info' | 'success' | 'error' | 'warn'; title: string; children?: ReactNode; icon?: IconName }) {
  const defaultIcon: IconName = tone === 'success' ? 'check' : tone === 'error' || tone === 'warn' ? 'alert' : 'info';
  return (
    <div className={`notice notice--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon name={icon ?? defaultIcon} size={22} />
      <div className="notice__body">
        <p className="notice__title">{title}</p>
        {children && <div className="notice__text">{children}</div>}
      </div>
    </div>
  );
}

/**
 * Shown when an online transaction has no backend connection. It names the
 * offline channel that does exist, so the customer can finish the task.
 */
export function NotConnected({ task }: { task: T }) {
  const tr = useTr();
  return (
    <Notice tone="warn" title={tr({ ar: `${task.ar} غير متاح عبر الإنترنت حالياً`, en: `${task.en} isn’t available online right now` })}>
      <p>
        {tr({
          ar: 'لم يتم إرسال أي طلب. يمكنك إتمام ذلك بالاتصال على 199 أو بزيارة أقرب مركز خدمة.',
          en: 'Nothing was submitted. You can finish this by calling 199 or visiting your nearest service centre.',
        })}
      </p>
      <div className="notice__actions">
        <CallLink />
        <MoreLink to="/support/centers">{tr({ ar: 'مراكز خدمات الزبائن', en: 'Service centres' })}</MoreLink>
      </div>
    </Notice>
  );
}

/* ---------- Journey line (signature motif) ---------- */
/**
 * A sequence rendered as a single fibre with a travelling light. Used only for
 * real sequences (a journey's steps), so the numbering carries meaning.
 */
export function JourneyLine({ steps, current, tone = 'light', layout = 'column' }: { steps: { title: T; body?: T; icon?: IconName }[]; current?: number; tone?: 'light' | 'dark'; layout?: 'column' | 'row' }) {
  const tr = useTr();
  return (
    <ol role="list" className={`journey journey--${tone} ${layout === 'row' ? 'journey--row' : ''}`} style={{ ['--count' as string]: steps.length }}>
      {steps.map((s, i) => {
        const state = current == null ? 'idle' : i < current ? 'done' : i === current ? 'current' : 'todo';
        return (
          <li key={i} className={`journey__step journey__step--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="journey__node" aria-hidden="true">
              {state === 'done' ? <Icon name="check" size={16} /> : <span className="num">{i + 1}</span>}
            </span>
            <div className="journey__text">
              <p className="journey__title">{tr(s.title)}</p>
              {s.body && <p className="journey__body">{tr(s.body)}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({ title, lede, align = 'start', id }: { title: string; lede?: string; align?: 'start' | 'center'; id?: string }) {
  return (
    <div className={`section-head section-head--${align}`}>
      <h2 className="h-section" id={id}>
        {title}
      </h2>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

/** A transaction that did not go through: retry + the 199 fallback. */
export function RetryNotice({ title, body, onRetry }: { title: string; body?: string; onRetry?: () => void }) {
  const tr = useTr();
  return (
    <Notice tone="error" title={title}>
      <p>{body ?? tr({ ar: 'لم تستجب الخدمة. حاول مرة أخرى بعد قليل، أو اتصل على 199.', en: 'The service didn’t respond. Try again shortly, or call 199.' })}</p>
      <div className="notice__actions">
        {onRetry && (
          <button type="button" className="btn btn--ghost" onClick={onRetry}>
            {tr({ ar: 'حاول مرة أخرى', en: 'Try again' })}
          </button>
        )}
        <CallLink />
      </div>
    </Notice>
  );
}
