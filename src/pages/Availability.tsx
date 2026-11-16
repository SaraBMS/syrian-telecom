import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTr, type T } from '../i18n/locale';
import { PageHero, TextField, SelectField, Button, Notice, NotConnected, JourneyLine, MoreLink, ButtonLink, CallLink } from '../components/ui';
import { Icon } from '../components/Icon';
import { governorates } from '../content/site';
import { fibernetTiers } from '../content/catalog';
import { checkAvailability, isValidLandline, type AvailabilityQuery, type AvailabilityResult } from '../services/integrations';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Availability.css';

const serviceName: Record<'fibernet' | 'adsl', T> = {
  fibernet: { ar: 'فايبر نت (ألياف ضوئية)', en: 'FiberNet (fibre)' },
  adsl: { ar: 'تراسل ADSL', en: 'Tarassul ADSL' },
};
const serviceLink: Record<'fibernet' | 'adsl', string> = { fibernet: '/internet/compare', adsl: '/internet/adsl' };

export default function Availability() {
  const tr = useTr();
  useDocumentTitle({ ar: 'تحقق من التوفر', en: 'Check availability' });
  const [params] = useSearchParams();
  const [by, setBy] = useState<'phone' | 'area'>(params.get('by') === 'area' ? 'area' : 'phone');
  const [phone, setPhone] = useState(params.get('phone') ?? '');
  const [gov, setGov] = useState('');
  const [area, setArea] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { state, run, reset } = useAsyncAction(checkAvailability);
  const resultRef = useRef<HTMLDivElement>(null);
  const autoRan = useRef(false);

  const validate = (): AvailabilityQuery | null => {
    const e: Record<string, string> = {};
    if (by === 'phone') {
      if (!isValidLandline(phone)) e.phone = tr({ ar: 'أدخل رقم الهاتف الثابت مع رمز المحافظة، مثل 011 1234567.', en: 'Enter your landline number with the area code, e.g. 011 1234567.' });
    } else {
      if (!gov) e.gov = tr({ ar: 'اختر المحافظة.', en: 'Choose a governorate.' });
      if (area.trim().length < 2) e.area = tr({ ar: 'اكتب اسم المنطقة أو الحي.', en: 'Enter your area or neighbourhood.' });
    }
    setErrors(e);
    if (Object.keys(e).length) return null;
    return by === 'phone' ? { by, phone } : { by, governorate: gov, area: area.trim() };
  };

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const q = validate();
    if (q) run(q);
  };

  // Arriving from the homepage with ?phone= — run the check straight away.
  useEffect(() => {
    if (!autoRan.current && params.get('phone')) {
      autoRan.current = true;
      submit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state.status === 'done') resultRef.current?.focus();
  }, [state.status]);

  return (
    <>
      <PageHero
        crumbs={[{ to: '/internet', label: { ar: 'الإنترنت', en: 'Internet' } }]}
        title={tr({ ar: 'ما الذي يصل إلى بيتك؟', en: 'What reaches your home?' })}
        lede={tr({
          ar: 'تحقق من توفر فايبر نت وتراسل ADSL على خطك أو في منطقتك قبل أن تختار باقتك.',
          en: 'Check whether FiberNet and Tarassul ADSL are available on your line or in your area before you choose a package.',
        })}
      />

      <section className="section avail">
        <div className="wrap split">
          <div className="avail__main">
            <div className="form-panel overlap">
              <div className="segmented" role="group" aria-label={tr({ ar: 'طريقة التحقق', en: 'How to check' })}>
                <button type="button" aria-pressed={by === 'phone'} onClick={() => { setBy('phone'); setErrors({}); reset(); }}>
                  {tr({ ar: 'برقم الهاتف الثابت', en: 'By landline number' })}
                </button>
                <button type="button" aria-pressed={by === 'area'} onClick={() => { setBy('area'); setErrors({}); reset(); }}>
                  {tr({ ar: 'حسب المنطقة', en: 'By area' })}
                </button>
              </div>

              <form onSubmit={submit} noValidate>
                {by === 'phone' ? (
                  <TextField
                    label={tr({ ar: 'رقم الهاتف الثابت', en: 'Landline number' })}
                    hint={tr({ ar: 'مع رمز المحافظة. هذا أدق طريقة لأن التوفر يعتمد على المقسم.', en: 'Include the area code. This is the most accurate way, as availability depends on your exchange.' })}
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="011 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    error={errors.phone}
                  />
                ) : (
                  <div className="avail__area">
                    <SelectField label={tr({ ar: 'المحافظة', en: 'Governorate' })} value={gov} onChange={(e) => setGov(e.target.value)} error={errors.gov}>
                      <option value="">{tr({ ar: 'اختر', en: 'Choose' })}</option>
                      {governorates.map((g) => (
                        <option key={g.en} value={g.en}>
                          {tr(g)}
                        </option>
                      ))}
                    </SelectField>
                    <TextField
                      label={tr({ ar: 'المنطقة أو الحي', en: 'Area or neighbourhood' })}
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      error={errors.area}
                      autoComplete="address-level3"
                    />
                  </div>
                )}
                <div className="form-panel__actions">
                  <Button type="submit" busy={state.status === 'busy'} icon="search">
                    {state.status === 'busy' ? tr({ ar: 'جارٍ التحقق', en: 'Checking' }) : tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
                  </Button>
                </div>
              </form>

              <div ref={resultRef} tabIndex={-1} className="avail__result" aria-live="polite">
                {state.status === 'done' && <ResultView result={state.result} by={by} onSwitchToArea={() => { setBy('area'); reset(); }} onRetry={() => submit()} />}
              </div>
            </div>
          </div>

          <aside className="split__intro avail__aside">
            <h2 className="h-card">{tr({ ar: 'ما الذي يحدث بعد التحقق', en: 'What happens after you check' })}</h2>
            <JourneyLine
              current={state.status === 'done' && state.result.kind === 'ok' ? 1 : 0}
              steps={[
                { title: { ar: 'تحقق من التوفر', en: 'Check availability' }, body: { ar: 'نعرض لك الخدمات والباقات المتاحة.', en: 'We show the services and packages you can get.' } },
                { title: { ar: 'اختر باقتك', en: 'Choose a package' }, body: { ar: 'قارن الباقات أو دعنا نقترح عليك.', en: 'Compare packages or let us suggest one.' } },
                { title: { ar: 'قدّم طلبك', en: 'Apply' }, body: { ar: 'في أقرب مركز خدمة زبائن أو عبر 199.', en: 'At your nearest service centre or on 199.' } },
                { title: { ar: 'التركيب والتفعيل', en: 'Installation and activation' }, body: { ar: 'احتفظ برقم طلبك لمتابعته.', en: 'Keep your request number to follow it up.' } },
              ]}
            />
          </aside>
        </div>
      </section>
    </>
  );
}

function ResultView({ result, by, onSwitchToArea, onRetry }: { result: import('../services/integrations').Result<AvailabilityResult>; by: 'phone' | 'area'; onSwitchToArea: () => void; onRetry: () => void }) {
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
    case 'error':
      return (
        <Notice tone="error" title={tr({ ar: 'تعذّر التحقق الآن', en: 'The check didn’t go through' })}>
          <p>{tr({ ar: 'لم يكتمل الاتصال بالخدمة. حاول مرة أخرى بعد قليل، أو اتصل على 199.', en: 'The service didn’t respond. Try again shortly, or call 199.' })}</p>
          <div className="notice__actions">
            <button type="button" className="btn btn--ghost" onClick={onRetry}>
              {tr({ ar: 'حاول مرة أخرى', en: 'Try again' })}
            </button>
            <CallLink />
          </div>
        </Notice>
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
            {result.data.services.map((s) => (
              <li key={s.id} className={s.available ? 'is-on' : 'is-off'}>
                <Icon name={s.available ? 'check' : 'close'} size={20} />
                <span className="avail__svc">{tr(serviceName[s.id])}</span>
                {s.available && s.id === 'fibernet' && s.tiers && s.tiers.length > 0 && (
                  <span className="avail__tiers">
                    {fibernetTiers
                      .filter((t) => s.tiers!.includes(t.slug))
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
