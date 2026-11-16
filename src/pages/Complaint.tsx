import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTr, type T } from '../i18n/locale';
import { PageHero, TextField, SelectField, TextArea, Button, Notice, NotConnected, CallLink, ButtonLink, JourneyLine } from '../components/ui';
import { Icon } from '../components/Icon';
import { submitComplaint, isValidLandline, type ComplaintInput, type ComplaintReceipt, type Result } from '../services/integrations';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { complaintRules, supportLine } from '../content/official';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

const services: { id: ComplaintInput['service']; label: T }[] = [
  { id: 'landline', label: { ar: 'الهاتف الثابت', en: 'Landline' } },
  { id: 'adsl', label: { ar: 'تراسل ADSL', en: 'Tarassul ADSL' } },
  { id: 'fibernet', label: { ar: 'فايبر نت', en: 'FiberNet' } },
  { id: 'billing', label: { ar: 'الفاتورة', en: 'Billing' } },
  { id: 'other', label: { ar: 'أخرى', en: 'Something else' } },
];

type Form = Omit<ComplaintInput, 'service'> & { service: ComplaintInput['service'] | '' };

export default function Complaint() {
  const tr = useTr();
  useDocumentTitle({ ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' });
  const [f, setF] = useState<Form>({ type: 'fault', service: '', phone: '', name: '', contact: '', details: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const { state, run, reset } = useAsyncAction(submitComplaint);
  const resultRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const er: typeof errors = {};
    if (!f.service) er.service = tr({ ar: 'اختر الخدمة المعنية.', en: 'Choose the service this is about.' });
    if (!isValidLandline(f.phone)) er.phone = tr({ ar: 'أدخل رقم الهاتف الثابت مع رمز المحافظة.', en: 'Enter the landline number with its area code.' });
    if (f.name.trim().length < 2) er.name = tr({ ar: 'اكتب اسمك.', en: 'Enter your name.' });
    if (f.contact.trim().length < 6) er.contact = tr({ ar: 'أضف رقماً نتواصل معك عليه.', en: 'Add a number we can reach you on.' });
    if (f.details.trim().length < 10) er.details = tr({ ar: 'صف المشكلة في جملة على الأقل.', en: 'Describe the problem in at least a sentence.' });
    setErrors(er);
    if (Object.keys(er).length) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    run({ ...f, service: f.service as ComplaintInput['service'], name: f.name.trim(), contact: f.contact.trim(), details: f.details.trim() });
  };

  useEffect(() => {
    if (state.status === 'done') resultRef.current?.focus();
  }, [state.status]);

  const ok = state.status === 'done' && state.result.kind === 'ok';

  return (
    <>
      <PageHero
        crumbs={[{ to: '/citizen-centre', label: { ar: 'مركز خدمة المواطن', en: 'Citizen service centre' } }]}
        title={tr({ ar: 'لديك شكوى', en: 'Make a complaint' })}
        lede={tr(complaintRules.definition)}
      />

      <div className="wrap cp-rules">
        <a href={`tel:${supportLine.number}`} className="cp-rule cp-rule--tech">
          <span className="cp-rule__icon" aria-hidden="true">
            <Icon name="wrench" size={22} />
          </span>
          <span className="cp-rule__text">
            <span className="cp-rule__title">{tr({ ar: 'عطل فني؟', en: 'A technical fault?' })}</span>
            <span>{tr(complaintRules.technical)}</span>
            <span className="cp-rule__opts">
              {supportLine.options.map((o) => (
                <span key={o.key}>
                  <bdi className="num">100 → {o.key}</bdi> {tr(o.label)}
                </span>
              ))}
            </span>
          </span>
          <span className="cp-rule__num num">100</span>
        </a>
        <div className="cp-rule">
          <span className="cp-rule__icon" aria-hidden="true">
            <Icon name="bill" size={22} />
          </span>
          <span className="cp-rule__text">
            <span className="cp-rule__title">{tr(complaintRules.title)}</span>
            <span>{tr(supportLine.admin)}</span>
          </span>
        </div>
      </div>

      <section className="section">
        <div className="wrap split svc-split">
          <div>
            <div className="form-panel overlap">
              {ok ? (
                <div ref={resultRef} tabIndex={-1} className="svc-result" aria-live="polite">
                  <Receipt receipt={(state.result as { kind: 'ok'; data: ComplaintReceipt }).data} onNew={() => { reset(); setF({ type: 'fault', service: '', phone: '', name: '', contact: '', details: '' }); }} />
                </div>
              ) : (
                <>
                  <form onSubmit={submit} noValidate>
                    <fieldset className="cmp-type">
                      <legend>{tr({ ar: 'ما نوع طلبك؟', en: 'What kind of request is this?' })}</legend>
                      <div className="cmp-type__opts">
                        <label className="cmp-opt">
                          <input type="radio" name="type" checked={f.type === 'fault'} onChange={() => set('type', 'fault')} />
                          <span className="cmp-opt__box">
                            <Icon name="wrench" />
                            <span className="cmp-opt__title">{tr({ ar: 'عطل فني', en: 'Technical fault' })}</span>
                            <span className="cmp-opt__body">{tr({ ar: 'الخدمة لا تعمل أو تعمل بشكل سيئ.', en: 'The service isn’t working, or works badly.' })}</span>
                          </span>
                        </label>
                        <label className="cmp-opt">
                          <input type="radio" name="type" checked={f.type === 'complaint'} onChange={() => set('type', 'complaint')} />
                          <span className="cmp-opt__box">
                            <Icon name="chat" />
                            <span className="cmp-opt__title">{tr({ ar: 'شكوى', en: 'Complaint' })}</span>
                            <span className="cmp-opt__body">{tr({ ar: 'عن فاتورة أو تعامل أو طلب سابق.', en: 'About a bill, how you were treated or an earlier request.' })}</span>
                          </span>
                        </label>
                      </div>
                    </fieldset>

                    <div className="svc-form-grid svc-form-grid--2">
                      <SelectField label={tr({ ar: 'الخدمة', en: 'Service' })} value={f.service} onChange={(e) => set('service', e.target.value as Form['service'])} error={errors.service}>
                        <option value="">{tr({ ar: 'اختر', en: 'Choose' })}</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {tr(s.label)}
                          </option>
                        ))}
                      </SelectField>
                      <TextField
                        label={tr({ ar: 'رقم الهاتف الثابت المعني', en: 'Landline number concerned' })}
                        inputMode="tel"
                        placeholder="011 1234567"
                        value={f.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        error={errors.phone}
                      />
                      <TextField label={tr({ ar: 'الاسم', en: 'Your name' })} autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
                      <TextField
                        label={tr({ ar: 'رقم للتواصل معك', en: 'Number to reach you on' })}
                        hint={tr({ ar: 'رقم خلوي أو خط ثابت آخر يعمل.', en: 'A mobile or another working line.' })}
                        inputMode="tel"
                        autoComplete="tel"
                        value={f.contact}
                        onChange={(e) => set('contact', e.target.value)}
                        error={errors.contact}
                      />
                    </div>

                    <TextArea
                      label={tr({ ar: 'ماذا حدث؟', en: 'What happened?' })}
                      hint={tr({ ar: 'متى بدأت المشكلة، وماذا جرّبت حتى الآن.', en: 'When it started, and what you’ve tried so far.' })}
                      value={f.details}
                      onChange={(e) => set('details', e.target.value)}
                      error={errors.details}
                      maxLength={1500}
                    />

                    <div className="form-panel__actions">
                      <Button type="submit" busy={state.status === 'busy'}>
                        {state.status === 'busy' ? tr({ ar: 'جارٍ الإرسال', en: 'Sending' }) : f.type === 'fault' ? tr({ ar: 'أرسل البلاغ', en: 'Send report' }) : tr({ ar: 'أرسل الشكوى', en: 'Send complaint' })}
                      </Button>
                    </div>
                  </form>
                  <div ref={resultRef} tabIndex={-1} className="svc-result" aria-live="polite">
                    {state.status === 'done' && <Failure result={state.result} onRetry={() => submit()} />}
                  </div>
                </>
              )}
            </div>
          </div>

          <aside className="split__intro">
            <h2 className="h-card">{tr({ ar: 'ما الذي يحدث بعد الإرسال', en: 'What happens after you send it' })}</h2>
            <JourneyLine
              current={ok ? 1 : 0}
              steps={[
                { title: { ar: 'ترسل طلبك', en: 'You send your request' }, body: { ar: 'تحصل على رقم مرجعي فوراً.', en: 'You get a reference number straight away.' } },
                { title: { ar: 'نستلمه ونحيله', en: 'We receive and assign it' }, body: { ar: 'إلى الفريق المختص بخدمتك.', en: 'To the team responsible for your service.' } },
                { title: { ar: 'نعالجه', en: 'We work on it' }, body: { ar: 'وقد نتواصل معك على الرقم الذي أعطيتنا إياه.', en: 'We may contact you on the number you gave us.' } },
                { title: { ar: 'يُغلق الطلب', en: 'It’s resolved' }, body: { ar: 'تابع الحالة في أي وقت برقمك المرجعي.', en: 'Check the status any time with your reference.' } },
              ]}
            />
          </aside>
        </div>
      </section>
    </>
  );
}

function Receipt({ receipt, onNew }: { receipt: ComplaintReceipt; onNew: () => void }) {
  const tr = useTr();
  return (
    <div className="result">
      <Notice tone="success" title={tr({ ar: 'استلمنا طلبك', en: 'We’ve received your request' })}>
        <p>{tr({ ar: 'احتفظ بالرقم المرجعي لمتابعة الطلب.', en: 'Keep your reference number to follow it up.' })}</p>
      </Notice>
      <div className="svc-reference">
        <span>{tr({ ar: 'الرقم المرجعي', en: 'Reference number' })}</span>
        <span className="num">{receipt.reference}</span>
      </div>
      <div className="form-panel__actions">
        <ButtonLink to={`/support/track?ref=${encodeURIComponent(receipt.reference)}`} icon="track">
          {tr({ ar: 'تابع الطلب', en: 'Track this request' })}
        </ButtonLink>
        <button type="button" className="btn btn--ghost" onClick={onNew}>
          {tr({ ar: 'طلب جديد', en: 'New request' })}
        </button>
      </div>
    </div>
  );
}

function Failure({ result, onRetry }: { result: Result<ComplaintReceipt>; onRetry: () => void }) {
  const tr = useTr();
  switch (result.kind) {
    case 'not-connected':
      return <NotConnected task={{ ar: 'تقديم البلاغات والشكاوى', en: 'Sending reports and complaints' }} />;
    case 'invalid':
      return <Notice tone="error" title={result.message ?? tr({ ar: 'لم يُرسل الطلب. تحقق من المعلومات المدخلة.', en: 'Nothing was sent. Check the details you entered.' })} />;
    case 'not-found':
    case 'error':
      return (
        <Notice tone="error" title={tr({ ar: 'لم يُرسل الطلب', en: 'Your request wasn’t sent' })}>
          <p>{tr({ ar: 'لم تستجب الخدمة. ما كتبته ما يزال في النموذج، حاول مرة أخرى أو اتصل على 199.', en: 'The service didn’t respond. What you wrote is still in the form. Try again, or call 199.' })}</p>
          <div className="notice__actions">
            <button type="button" className="btn btn--ghost" onClick={onRetry}>
              {tr({ ar: 'حاول مرة أخرى', en: 'Try again' })}
            </button>
            <CallLink />
          </div>
        </Notice>
      );
    case 'ok':
      return null;
  }
}
