'use client';

import { useEffect, useRef } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTr } from '@/i18n/locale';
import { PageHero, TextField, SelectField, Button, JourneyLine } from '@/components/ui';
import { ResultPanel } from '@/components/ResultPanel';
import { isDemoResult } from '@/lib/result';
import { governorates } from '@/content/site';
import { useFormErrors } from '@/hooks/useFormErrors';
import type { AvailabilityForm, AvailabilityQuery } from './schema';
import { lazyZodResolver } from '@/hooks/lazyZodResolver';
import { useAvailability } from './useAvailability';
import { AvailabilityResult } from './ResultView';
import '@/views/pages.css';
import './Availability.css';

const resolver = lazyZodResolver<AvailabilityForm, unknown, AvailabilityQuery>(() => import('./schema').then((m) => m.availabilitySchema));

/** /availability — `initialPhone` comes from ?phone= (the homepage coverage check). */
export function AvailabilityFeature({ initialPhone, initialBy }: { initialPhone?: string; initialBy?: 'phone' | 'area' }) {
  const tr = useTr();
  const { register, handleSubmit, control, setValue, clearErrors, formState } = useForm<AvailabilityForm, unknown, AvailabilityQuery>({
    resolver,
    defaultValues: { by: initialBy ?? 'phone', phone: initialPhone ?? '', governorate: '', area: '' },
  });
  const fieldError = useFormErrors(formState.errors);
  const by = useWatch({ control, name: 'by' });
  const { run, reset, result, busy } = useAvailability();
  const resultRef = useRef<HTMLDivElement>(null);
  const autoRan = useRef(false);

  const submit = handleSubmit(run, () => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());

  const switchTo = (mode: 'phone' | 'area') => {
    setValue('by', mode);
    clearErrors();
    reset();
  };

  // Arriving from the homepage with ?phone= — run the check straight away.
  useEffect(() => {
    if (!autoRan.current && initialPhone) {
      autoRan.current = true;
      void submit();
    }
  }, [initialPhone, submit]);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  return (
    <>
      <PageHero
        crumbs={[{ to: '/internet', label: { ar: 'الإنترنت', en: 'Internet' } }]}
        title={tr({ ar: 'ما الذي يصل إلى بيتك؟', en: 'What reaches your home?' })}
        here={tr({ ar: 'التحقق من التوفر', en: 'Check availability' })}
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
                <button type="button" aria-pressed={by === 'phone'} onClick={() => switchTo('phone')}>
                  {tr({ ar: 'برقم الهاتف الثابت', en: 'By landline number' })}
                </button>
                <button type="button" aria-pressed={by === 'area'} onClick={() => switchTo('area')}>
                  {tr({ ar: 'حسب المنطقة', en: 'By area' })}
                </button>
              </div>

              <form onSubmit={submit} onFocus={resolver.preload} noValidate>
                {by === 'phone' ? (
                  <TextField
                    label={tr({ ar: 'رقم الهاتف الثابت', en: 'Landline number' })}
                    hint={tr({ ar: 'مع رمز المحافظة. هذا أدق طريقة لأن التوفر يعتمد على المقسم.', en: 'Include the area code. This is the most accurate way, as availability depends on your exchange.' })}
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="011 1234567"
                    {...register('phone')}
                    error={fieldError('phone')}
                  />
                ) : (
                  <div className="avail__area">
                    <SelectField label={tr({ ar: 'المحافظة', en: 'Governorate' })} {...register('governorate')} error={fieldError('governorate')}>
                      <option value="">{tr({ ar: 'اختر', en: 'Choose' })}</option>
                      {governorates.map((g) => (
                        <option key={g.en} value={g.en}>
                          {tr(g)}
                        </option>
                      ))}
                    </SelectField>
                    <TextField
                      label={tr({ ar: 'المنطقة أو الحي', en: 'Area or neighbourhood' })}
                      autoComplete="address-level3"
                      {...register('area')}
                      error={fieldError('area')}
                    />
                  </div>
                )}
                <div className="form-panel__actions">
                  <Button type="submit" busy={busy} icon="search">
                    {busy ? tr({ ar: 'جارٍ التحقق', en: 'Checking' }) : tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
                  </Button>
                </div>
              </form>

              <ResultPanel demo={isDemoResult(result)} ref={resultRef} className="avail__result" resultKey={result?.kind}>
                {result && <AvailabilityResult result={result} by={by} onSwitchToArea={() => switchTo('area')} onRetry={() => void submit()} />}
              </ResultPanel>
            </div>
          </div>

          <aside className="split__intro avail__aside">
            <h2 className="h-card">{tr({ ar: 'ما الذي يحدث بعد التحقق', en: 'What happens after you check' })}</h2>
            <JourneyLine
              current={result?.kind === 'ok' ? 1 : 0}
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
