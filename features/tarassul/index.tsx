'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useTr } from '@/i18n/locale';
import { PageHero, TextField, Button, Notice, NotConnected, CallLink, MoreLink, ButtonLink, JourneyLine, RetryNotice } from '@/components/ui';
import { ResultPanel } from '@/components/ResultPanel';
import { Icon } from '@/components/Icon';
import { Notice as KitNotice } from '@/components/kit';
import { portsStatus } from '@/content/official';
import { checkTarassulPort } from '@/app/actions/tarassul';
import { useResultMutation } from '@/hooks/useResultMutation';
import { useFormErrors } from '@/hooks/useFormErrors';
import { isDemoResult, type Result } from '@/lib/result';
import type { PortAvailability } from './model';
import type { PortForm, PortQuery } from './schema';
import { lazyZodResolver } from '@/hooks/lazyZodResolver';
import '@/views/pages.css';
import '@/views/Service.css';

const resolver = lazyZodResolver<PortForm, unknown, PortQuery>(() => import('./schema').then((m) => m.portSchema));

export function TarassulFeature() {
  const tr = useTr();
  const { register, handleSubmit, formState } = useForm<PortForm, unknown, PortQuery>({ resolver, defaultValues: { phone: '' } });
  const fieldError = useFormErrors(formState.errors);
  const { run, result, busy } = useResultMutation<PortQuery, PortAvailability>(['tarassul', 'ports'], checkTarassulPort);
  const resultRef = useRef<HTMLDivElement>(null);
  const submit = handleSubmit(run);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const found = result?.kind === 'ok';

  return (
    <>
      <PageHero
        crumbs={[{ to: '/e-services', label: { ar: 'الخدمات الإلكترونية', en: 'E-services' } }]}
        title={tr({ ar: 'هل توجد بوابة تراسل لخطك؟', en: 'Is there a Tarassul port for your line?' })}
        here={tr({ ar: 'بوابات تراسل', en: 'Tarassul ports' })}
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
              <form onSubmit={submit} onFocus={resolver.preload} noValidate>
                <TextField
                  label={tr({ ar: 'رقم الهاتف الثابت', en: 'Landline number' })}
                  hint={tr({ ar: 'الخط الذي تريد تفعيل ADSL عليه، مع رمز المحافظة.', en: 'The line you want ADSL on, with its area code.' })}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="011 1234567"
                  {...register('phone')}
                  error={fieldError('phone')}
                />
                <div className="form-panel__actions">
                  <Button type="submit" busy={busy} icon="search">
                    {busy ? tr({ ar: 'جارٍ التحقق', en: 'Checking' }) : tr({ ar: 'تحقق من البوابة', en: 'Check for a port' })}
                  </Button>
                </div>
              </form>
              <ResultPanel demo={isDemoResult(result)} ref={resultRef} resultKey={result?.kind}>
                {result && <PortView result={result} onRetry={() => void submit()} />}
              </ResultPanel>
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

function PortView({ result, onRetry }: { result: Result<PortAvailability>; onRetry: () => void }) {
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
    case 'unauthorized':
    case 'error':
      return <RetryNotice title={tr({ ar: 'تعذّر التحقق الآن', en: 'The check didn’t go through' })} onRetry={onRetry} />;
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
