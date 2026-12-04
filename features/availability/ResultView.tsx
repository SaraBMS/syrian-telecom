'use client';

import { useTr, type T } from '@/i18n/locale';
import { Notice, NotConnected, MoreLink, ButtonLink, CallLink, RetryNotice } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { fibernetTiers } from '@/content/catalog';
import type { Result } from '@/lib/result';
import type { Availability, InternetService } from './types';

const serviceName: Record<InternetService, T> = {
  fibernet: { ar: 'فايبر نت (ألياف ضوئية)', en: 'FiberNet (fibre)' },
  adsl: { ar: 'تراسل ADSL', en: 'Tarassul ADSL' },
};
const serviceLink: Record<InternetService, string> = { fibernet: '/internet/compare', adsl: '/internet/adsl' };

export function AvailabilityResult({
  result,
  by,
  onSwitchToArea,
  onRetry,
}: {
  result: Result<Availability>;
  by: 'phone' | 'area';
  onSwitchToArea: () => void;
  onRetry: () => void;
}) {
  const tr = useTr();
  switch (result.kind) {
    case 'not-connected':
      return <NotConnected task={{ ar: 'التحقق من التوفر', en: 'Checking availability' }} />;
    case 'not-found':
      return (
        <Notice tone="info" title={tr({ ar: 'لم نجد هذا الرقم', en: 'We couldn’t find that number' })}>
          <p>{tr({ ar: 'تأكد من الرقم ورمز المحافظة، أو تحقق حسب منطقتك بدلاً من ذلك.', en: 'Check the number and area code, or check by your area instead.' })}</p>
          {by === 'phone' && (
            <div className="notice__actions">
              <button type="button" className="btn btn--ghost" onClick={onSwitchToArea}>
                {tr({ ar: 'تحقق حسب المنطقة', en: 'Check by area' })}
              </button>
            </div>
          )}
        </Notice>
      );
    case 'invalid':
      return <Notice tone="error" title={result.message ?? tr({ ar: 'تحقق من المعلومات المدخلة.', en: 'Check the details you entered.' })} />;
    case 'unauthorized':
    case 'error':
      return (
        <RetryNotice
          title={tr({ ar: 'تعذّر التحقق الآن', en: 'The check didn’t go through' })}
          body={tr({ ar: 'لم يكتمل الاتصال بالخدمة. حاول مرة أخرى بعد قليل، أو اتصل على 199.', en: 'The service didn’t respond. Try again shortly, or call 199.' })}
          onRetry={onRetry}
        />
      );
    case 'ok': {
      const available = result.data.services.filter((s) => s.available);
      if (available.length === 0) {
        const alt = result.data.alternative;
        return (
          <div className="result">
            <p className="result__big">{tr({ ar: 'لا تتوفر خدمة إنترنت هنا حالياً', en: 'No internet service is available here yet' })}</p>
            {alt ? (
              <p>
                {tr({ ar: 'أقرب بديل متاح لك: ', en: 'The closest alternative for you: ' })}
                <MoreLink to={serviceLink[alt.id]}>{tr(serviceName[alt.id])}</MoreLink>
              </p>
            ) : (
              <p>{tr({ ar: 'تتوسع الشبكة باستمرار. اسأل في مركز خدمة الزبائن عن موعد وصول الخدمة إلى منطقتك.', en: 'The network keeps expanding. Ask at a service centre when service will reach your area.' })}</p>
            )}
            <CallLink />
          </div>
        );
      }
      return (
        <div className="result">
          <p className="result__big">{tr({ ar: 'خبر سار! هذا ما يمكنك الحصول عليه:', en: 'Good news! Here’s what you can get:' })}</p>
          <ul role="list" className="avail__services">
            {result.data.services.map((s, i) => (
              <li key={s.id} className={`${s.available ? 'is-on' : 'is-off'} animate-row-in`} style={{ animationDelay: `${i * 60}ms` }}>
                <Icon name={s.available ? 'check' : 'close'} size={20} />
                <span className="avail__svc">{tr(serviceName[s.id])}</span>
                {s.available && s.id === 'fibernet' && s.tiers.length > 0 && (
                  <span className="avail__tiers">
                    {fibernetTiers
                      .filter((t) => s.tiers.includes(t.slug))
                      .map((t) => t.name)
                      .join(' · ')}
                  </span>
                )}
                {!s.available && <span className="avail__tiers">{tr({ ar: 'غير متاح هنا', en: 'Not available here' })}</span>}
              </li>
            ))}
          </ul>
          <div className="form-panel__actions">
            {available.some((s) => s.id === 'fibernet') ? (
              <ButtonLink to="/internet/compare">{tr({ ar: 'قارن باقات فايبر نت', en: 'Compare FiberNet packages' })}</ButtonLink>
            ) : (
              <ButtonLink to="/internet/adsl">{tr({ ar: 'عن تراسل ADSL', en: 'About Tarassul ADSL' })}</ButtonLink>
            )}
            <MoreLink to="/support/centers">{tr({ ar: 'قدّم طلبك في مركز خدمة', en: 'Apply at a service centre' })}</MoreLink>
          </div>
        </div>
      );
    }
  }
}
