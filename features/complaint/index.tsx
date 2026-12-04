'use client';

import { useEffect, useRef } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTr } from '@/i18n/locale';
import { PageHero, TextField, SelectField, TextArea, Button, Notice, NotConnected, ButtonLink, JourneyLine, RetryNotice } from '@/components/ui';
import { ResultPanel } from '@/components/ResultPanel';
import { lazyZodResolver } from '@/hooks/lazyZodResolver';
import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';
import { complaintRules, supportLine } from '@/content/official';
import { submitComplaint } from '@/app/actions/complaints';
import { useResultMutation } from '@/hooks/useResultMutation';
import { useFormErrors } from '@/hooks/useFormErrors';
import { isDemoResult, type Result } from '@/lib/result';
import { complaintServices, emptyComplaint, serviceLabels, type ComplaintForm, type ComplaintInput, type ComplaintReceipt } from './model';
import '@/views/pages.css';
import '@/views/Service.css';

const resolver = lazyZodResolver<ComplaintForm, unknown, ComplaintInput>(() => import('./schema').then((m) => m.complaintSchema));

export function ComplaintFeature() {
  const tr = useTr();
  const { register, handleSubmit, control, reset: resetForm, formState } = useForm<ComplaintForm, unknown, ComplaintInput>({
    resolver,
    defaultValues: emptyComplaint,
  });
  const fieldError = useFormErrors(formState.errors);
  const type = useWatch({ control, name: 'type' });
  const { run, reset, result, busy } = useResultMutation<ComplaintInput, ComplaintReceipt>(['complaints', 'submit'], submitComplaint);
  const resultRef = useRef<HTMLDivElement>(null);

  // Invalid submit: move focus to the first field in error.
  const submit = handleSubmit(run, () => requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()));

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const ok = result?.kind === 'ok';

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
                <ResultPanel demo={isDemoResult(result)} ref={resultRef} resultKey="receipt">
                  <Receipt
                    receipt={result.data}
                    onNew={() => {
                      reset();
                      resetForm(emptyComplaint);
                    }}
                  />
                </ResultPanel>
              ) : (
                <>
                  <form onSubmit={submit} onFocus={resolver.preload} noValidate>
                    <fieldset className="cmp-type">
                      <legend>{tr({ ar: 'ما نوع طلبك؟', en: 'What kind of request is this?' })}</legend>
                      <div className="cmp-type__opts">
                        <label className="cmp-opt">
                          <input type="radio" value="fault" {...register('type')} />
                          <span className="cmp-opt__box">
                            <Icon name="wrench" />
                            <span className="cmp-opt__title">{tr({ ar: 'عطل فني', en: 'Technical fault' })}</span>
                            <span className="cmp-opt__body">{tr({ ar: 'الخدمة لا تعمل أو تعمل بشكل سيئ.', en: 'The service isn’t working, or works badly.' })}</span>
                          </span>
                        </label>
                        <label className="cmp-opt">
                          <input type="radio" value="complaint" {...register('type')} />
                          <span className="cmp-opt__box">
                            <Icon name="chat" />
                            <span className="cmp-opt__title">{tr({ ar: 'شكوى', en: 'Complaint' })}</span>
                            <span className="cmp-opt__body">{tr({ ar: 'عن فاتورة أو تعامل أو طلب سابق.', en: 'About a bill, how you were treated or an earlier request.' })}</span>
                          </span>
                        </label>
                      </div>
                    </fieldset>

                    <div className="svc-form-grid svc-form-grid--2">
                      <SelectField label={tr({ ar: 'الخدمة', en: 'Service' })} {...register('service')} error={fieldError('service')}>
                        <option value="">{tr({ ar: 'اختر', en: 'Choose' })}</option>
                        {complaintServices.map((id) => (
                          <option key={id} value={id}>
                            {tr(serviceLabels[id])}
                          </option>
                        ))}
                      </SelectField>
                      <TextField
                        label={tr({ ar: 'رقم الهاتف الثابت المعني', en: 'Landline number concerned' })}
                        inputMode="tel"
                        placeholder="011 1234567"
                        {...register('phone')}
                        error={fieldError('phone')}
                      />
                      <TextField label={tr({ ar: 'الاسم', en: 'Your name' })} autoComplete="name" {...register('name')} error={fieldError('name')} />
                      <TextField
                        label={tr({ ar: 'رقم للتواصل معك', en: 'Number to reach you on' })}
                        hint={tr({ ar: 'رقم خلوي أو خط ثابت آخر يعمل.', en: 'A mobile or another working line.' })}
                        inputMode="tel"
                        autoComplete="tel"
                        {...register('contact')}
                        error={fieldError('contact')}
                      />
                    </div>

                    <TextArea
                      label={tr({ ar: 'ماذا حدث؟', en: 'What happened?' })}
                      hint={tr({ ar: 'متى بدأت المشكلة، وماذا جرّبت حتى الآن.', en: 'When it started, and what you’ve tried so far.' })}
                      maxLength={1500}
                      {...register('details')}
                      error={fieldError('details')}
                    />

                    <div className="form-panel__actions">
                      <Button type="submit" busy={busy}>
                        {busy
                          ? tr({ ar: 'جارٍ الإرسال', en: 'Sending' })
                          : type === 'fault'
                            ? tr({ ar: 'أرسل البلاغ', en: 'Send report' })
                            : tr({ ar: 'أرسل الشكوى', en: 'Send complaint' })}
                      </Button>
                    </div>
                  </form>
                  <ResultPanel demo={isDemoResult(result)} ref={resultRef} resultKey={result?.kind}>
                    {result && <Failure result={result} onRetry={() => void submit()} />}
                  </ResultPanel>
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
  const toast = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(receipt.reference);
      toast(tr({ ar: 'نُسخ الرقم المرجعي', en: 'Reference number copied' }), { tone: 'success' });
    } catch {
      toast(tr({ ar: 'تعذّر النسخ، اكتب الرقم يدوياً', en: 'Couldn’t copy — please note the number down' }), { tone: 'error' });
    }
  };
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
        <button type="button" className="btn btn--ghost" onClick={copy}>
          {tr({ ar: 'انسخ الرقم', en: 'Copy number' })}
        </button>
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
    case 'unauthorized':
    case 'error':
      return (
        <RetryNotice
          title={tr({ ar: 'لم يُرسل الطلب', en: 'Your request wasn’t sent' })}
          body={tr({ ar: 'لم تستجب الخدمة. ما كتبته ما يزال في النموذج، حاول مرة أخرى أو اتصل على 199.', en: 'The service didn’t respond. What you wrote is still in the form. Try again, or call 199.' })}
          onRetry={onRetry}
        />
      );
    case 'ok':
      return null;
  }
}
