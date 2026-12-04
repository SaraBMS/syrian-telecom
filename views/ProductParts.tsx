'use client';

import { LLink, useLocale, useTr, type T } from '../i18n/locale';
import { Icon, type IconName } from '../components/Icon';
import { formatSpeed, type Tier } from '../content/catalog';

/** Copy shown wherever a product value has not been published by ST yet. */
export const pendingValue: T = {
  ar: 'يُؤكَّد عند التحقق من التوفر أو في مركز الخدمة',
  en: 'Confirmed when you check availability or at a service centre',
};

/** Compact, reusable tier card: what it is, who it suits, how fast (if known), next step. */
export function TierCard({ tier, highlight }: { tier: Tier; highlight?: boolean }) {
  const tr = useTr();
  const locale = useLocale();
  const speed = formatSpeed(tier, locale);
  return (
    <article className={`tier-card ${highlight ? 'tier-card--top' : ''}`} style={{ ['--rank' as string]: tier.rank }}>
      <div className="tier-card__meter" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={n <= tier.rank ? 'is-on' : ''} />
        ))}
      </div>
      <h3 className="tier-card__name">{tier.name}</h3>
      <p className="tier-card__for">{tr(tier.bestFor)}</p>
      <p className="tier-card__summary">{tr(tier.summary)}</p>
      <p className="tier-card__speed">
        {speed ? (
          <>
            {tr({ ar: 'حتى', en: 'Up to' })} <bdi>{speed}</bdi>
          </>
        ) : (
          <span className="tier-card__pending">{tr({ ar: 'السرعة تُؤكَّد عند التحقق من التوفر', en: 'Speed confirmed when you check availability' })}</span>
        )}
      </p>
      <ul role="list" className="tier-card__suits">
        {tier.suits.map((s) => (
          <li key={s.en}>
            <Icon name="check" size={16} />
            {tr(s)}
          </li>
        ))}
      </ul>
      <LLink to={`/internet/fibernet/${tier.slug}`} className="tier-card__link">
        <span>{tr({ ar: `تفاصيل ${tier.name}`, en: `${tier.name} details` })}</span>
        <Icon name="chevron" size={16} />
      </LLink>
    </article>
  );
}

/** One cell of a `.tiles` mosaic that links somewhere. */
export function LinkTile({ to, icon, title, body }: { to: string; icon: IconName; title: T; body: T }) {
  const tr = useTr();
  return (
    <LLink to={to} className="tile">
      <Icon name={icon} size={26} className="tile__icon" />
      <span className="tile__title">{tr(title)}</span>
      <span className="tile__body">{tr(body)}</span>
    </LLink>
  );
}
