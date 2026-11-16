import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTr } from '../i18n/locale';
import { PageHero, TextField, Button, Notice, NotConnected, CallLink, MoreLink, ButtonLink, JourneyLine } from '../components/ui';
import { Icon } from '../components/Icon';
import { checkTarassulPort, isValidLandline, type PortResult, type Result } from '../services/integrations';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { Notice as KitNotice } from '../components/kit';
import { portsStatus } from '../content/official';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

export default function TarassulPorts() {
  const tr = useTr();
  useDocumentTitle({ ar: 'توفر بوابات تراسل', en: 'Tarassul port availability' });
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string>();
  const { state, run } = useAsyncAction(checkTarassulPort);
  const resultRef = useRef<HTMLDivElement>(null);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!isValidLandline(phone)) {
      setError(tr({ ar: 'أدخل رقم الهاتف الثابت مع رمز المحافظة، مثل 011 1234567.', en: 'Enter your landline number with the area code, e.g. 011 1234567.' }));
      return;
    }
    setError(undefined);
    run(phone);
  };

  useEffect(() => {
    if (state.status === 'done') resultRef.current?.focus();
  }, [state.status]);

  const found = state.status === 'done' && state.result.kind === 'ok';

  return (
    <>
      <PageHero
        crumbs={[{ to: '/e-services', label: { ar: 'الخدمات الإلكترونية', en: 'E-services' } }]}
        title={tr({ ar: 'هل توجد بوابة تراسل لخطك؟', en: 'Is there a Tarassul port for your line?' })}
        lede={tr({
          ar: 'تراسل ADSL يعمل عبر خط هاتفك الثابت، ويحتاج إلى بوابة شاغرة في المقسم الذي يخدم خطك.',
          en: 'Tarassul ADSL runs over your landline and needs a free port at the exchange that serves your line.',
        })}
      />

      <div className="wrap tp-status">
        <KitNotice icon="alert" tone="warn" title={tr({ ar: 'حالة الخدمة', en: 'Service status' })}>
          {tr(portsStatus)}
        </KitNotice>
      </div>

      <section className="section">
        <div className="wrap split svc-split">
          <div>
            <div className="form-panel overlap">
              <form onSubmit={submit} noValidate>
                <TextField
                  label={tr({ ar: 'رقم الهاتف الثابت', en: 'Landline number' })}
                  hint={tr({ ar: 'الخط الذي تريد تفعيل ADSL عليه، مع رمز المحافظة.', en: 'The line you want ADSL on, with its area code.' })}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="011 1234567"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError(undefined);
                  }}
                  error={error}
                />
                <div className="form-panel__actions">
                  <Button type="submit" busy={state.status === 'busy'} icon="search">
                    {state.status === 'busy' ? tr({ ar: 'جارٍ التحقق', en: 'Checking' }) : tr({ ar: 'تحقق من البوابة', en: 'Check for a port' })}
                  </Button>
                </div>
              </form>
              <div ref={resultRef} tabIndex={-1} className="svc-result" aria-live="polite">
                {state.status === 'done' && <PortView result={state.result} onRetry={() => submit()} />}
              </div>
            </div>
          </div>

          <aside className="split__intro">
            <h2 className="h-card">{tr({ ar: 'من البوابة إلى الاتصال', en: 'From port to connected' })}</h2>
            <JourneyLine
              current={found ? 1 : 0}
              steps={[
                { title: { ar: 'تحقق من البوابة', en: 'Check for a port' }, body: { ar: 'برقم خطك الثابت.', en: 'With your landline number.' } },
                { title: { ar: 'قدّم طلب الاشتراك', en: 'Apply' }, body: { ar: 'في مركز خدمة الزبائن أو عبر 199.', en: 'At a service centre or on 199.' } },
                { title: { ar: 'التفعيل', en: 'Activation' }, body: { ar: 'احتفظ برقم طلبك لمتابعته.', en: 'Keep your request number to follow it up.' } },
              ]}
            />
            <div className="aside-help">
              <h2>{tr({ ar: 'تفضّل الألياف؟', en: 'Prefer fibre?' })}</h2>
              <p>{tr({ ar: 'تحقق إن كانت فايبر نت متاحة لخطك أيضاً.', en: 'See whether FiberNet is available on your line too.' })}</p>
              <MoreLink to="/availability">{tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}</MoreLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function PortView({ result, onRetry }: { result: Result<PortResult>; onRetry: () => void }) {
  const tr = useTr();
  switch (result.kind) {
    case 'not-connected':
      return <NotConnected task={{ ar: 'التحقق من بوابات تراسل', en: 'Checking Tarassul ports' }} />;
    case 'not-found':
      return (
        <Notice tone="info" title={tr({ ar: 'لم نجد هذا الرقم', en: 'We couldn’t find that number' })}>
          <p>{tr({ ar: 'تأكد من الرقم ورمز المحافظة وحاول مرة أخرى.', en: 'Check the number and area code, then try again.' })}</p>
        </Notice>
      );
    case 'invalid':
      return <Notice tone="error" title={result.message ?? tr({ ar: 'تحقق من الرقم المدخل.', en: 'Check the number you entered.' })} />;
    case 'error':
      return (
        <Notice tone="error" title={tr({ ar: 'تعذّر التحقق الآن', en: 'The check didn’t go through' })}>
          <p>{tr({ ar: 'لم تستجب الخدمة. حاول مرة أخرى بعد قليل، أو اتصل على 199.', en: 'The service didn’t respond. Try again shortly, or call 199.' })}</p>
          <div className="notice__actions">
            <button type="button" className="btn btn--ghost" onClick={onRetry}>
              {tr({ ar: 'حاول مرة أخرى', en: 'Try again' })}
            </button>
            <CallLink />
          </div>
        </Notice>
      );
    case 'ok':
      return result.data.available ? (
        <div className="result">
          <p className="result__big">
            <Icon name="check" size={28} /> {tr({ ar: 'توجد بوابة شاغرة', en: 'A port is free' })}
          </p>
          <p>
            {tr({ ar: 'المقسم: ', en: 'Exchange: ' })}
            <strong>{result.data.exchange}</strong>
          </p>
          <p>{tr({ ar: 'قدّم طلب اشتراك تراسل ADSL في مركز خدمة الزبائن أو عبر 199.', en: 'Apply for Tarassul ADSL at a service centre or on 199.' })}</p>
          <div className="form-panel__actions">
            <ButtonLink to="/support/centers" icon="pin">
              {tr({ ar: 'أقرب مركز خدمة', en: 'Find a centre' })}
            </ButtonLink>
            <CallLink />
          </div>
        </div>
      ) : (
        <div className="result">
          <p className="result__big">{tr({ ar: 'لا توجد بوابة شاغرة حالياً', en: 'No port is free right now' })}</p>
          <p>
            {tr({ ar: 'المقسم: ', en: 'Exchange: ' })}
            <strong>{result.data.exchange}</strong>
          </p>
          <p>{tr({ ar: 'تُعلن البوابات الشاغرة ضمن إعلانات الشركة. يمكنك أيضاً التحقق من توفر فايبر نت.', en: 'Vacant ports are published in the company’s announcements. You can also check whether FiberNet is available.' })}</p>
          <div className="form-panel__actions">
            <ButtonLink to="/availability" variant="secondary">
              {tr({ ar: 'تحقق من فايبر نت', en: 'Check FiberNet' })}
            </ButtonLink>
            <MoreLink to="/news">{tr({ ar: 'الإعلانات', en: 'Announcements' })}</MoreLink>
          </div>
        </div>
      );
  }
}
