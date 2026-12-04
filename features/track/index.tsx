'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useTr } from '@/i18n/locale';
import { PageHero, TextField, Button, Notice, NotConnected, CallLink, MoreLink, JourneyLine, RetryNotice } from '@/components/ui';
import { ResultPanel } from '@/components/ResultPanel';
import { trackComplaint } from '@/app/actions/complaints';
import { useFormErrors } from '@/hooks/useFormErrors';
import { isDemoResult, type Result } from '@/lib/result';
import { stages, type RequestStatus } from './model';
import type { TrackQuery } from './schema';
import { lazyZodResolver } from '@/hooks/lazyZodResolver';
import '@/views/pages.css';
import '@/views/Service.css';

/**
 * /support/track?ref=… — a status lookup is a read, so it's a React Query
 * *query* keyed by the reference: going back to a reference is instant, and
 * the ?ref= URL can be shared or refreshed.
 */
const resolver = lazyZodResolver<TrackQuery, unknown, TrackQuery>(() => import('./schema').then((m) => m.trackSchema));

export function TrackFeature({ initialRef }: { initialRef?: string }) {
  const tr = useTr();
  const router = useRouter();
  const pathname = usePathname();
  const [reference, setReference] = useState(initialRef?.trim() || '');
  const { register, handleSubmit, formState } = useForm<TrackQuery>({
    resolver,
    defaultValues: { reference },
  });
  const fieldError = useFormErrors(formState.errors);
  const resultRef = useRef<HTMLDivElement>(null);

  const query = useQuery({
    queryKey: ['complaints', 'track', reference],
    queryFn: () => trackComplaint({ reference }),
    enabled: reference.length >= 4,
    staleTime: 30_000, // statuses change; don't keep them long
  });
  const result = useMemo<Result<RequestStatus> | undefined>(() => (query.isError ? { kind: 'error' } : query.data), [query.isError, query.data]);

  const submit = handleSubmit(({ reference: next }) => {
    if (next === reference) void query.refetch();
    setReference(next);
    router.replace(`${pathname}?ref=${encodeURIComponent(next)}`, { scroll: false });
  });

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  return (
    <>
      <PageHero
        crumbs={[{ to: '/support', label: { ar: 'الدعم', en: 'Support' } }]}
        title={tr({ ar: 'إلى أين وصل طلبك؟', en: 'Where is your request?' })}
        here={tr({ ar: 'تتبع طلب', en: 'Track a request' })}
        lede={tr({ ar: 'أدخل الرقم المرجعي لبلاغك أو شكواك لترى حالته.', en: 'Enter the reference number of your report or complaint to see its status.' })}
      />
      <section className="section">
        <div className="wrap split svc-split">
          <div>
            <div className="form-panel overlap">
              <form onSubmit={submit} onFocus={resolver.preload} noValidate>
                <TextField
                  label={tr({ ar: 'الرقم المرجعي', en: 'Reference number' })}
                  data-ltr=""
                  autoComplete="off"
                  spellCheck={false}
                  {...register('reference')}
                  error={fieldError('reference')}
                />
                <div className="form-panel__actions">
                  <Button type="submit" busy={query.isFetching} icon="search">
                    {query.isFetching ? tr({ ar: 'جارٍ البحث', en: 'Looking it up' }) : tr({ ar: 'اعرض الحالة', en: 'Show status' })}
                  </Button>
                </div>
              </form>
              <ResultPanel demo={isDemoResult(result)} ref={resultRef} resultKey={`${reference}:${result?.kind}`}>
                {result && <StatusView result={result} onRetry={() => void query.refetch()} />}
              </ResultPanel>
            </div>
          </div>
          <aside className="split__intro">
            <div className="aside-help">
              <h2>{tr({ ar: 'ليس لديك رقم مرجعي؟', en: 'No reference number?' })}</h2>
              <p>{tr({ ar: 'اتصل على 199 وسنجد طلبك برقم الخط.', en: 'Call 199 and we’ll find your request by the line number.' })}</p>
              <CallLink />
            </div>
            <div className="aside-help">
              <h2>{tr({ ar: 'مشكلة جديدة؟', en: 'A new problem?' })}</h2>
              <p>{tr({ ar: 'قدّم بلاغاً جديداً لتحصل على رقم مرجعي.', en: 'Send a new report to get a reference number.' })}</p>
              <MoreLink to="/support/complaint">{tr({ ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' })}</MoreLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function StatusView({ result, onRetry }: { result: Result<RequestStatus>; onRetry: () => void }) {
  const tr = useTr();
  switch (result.kind) {
    case 'not-connected':
      return <NotConnected task={{ ar: 'متابعة الطلبات', en: 'Tracking requests' }} />;
    case 'not-found':
      return (
        <Notice tone="info" title={tr({ ar: 'لم نجد طلباً بهذا الرقم', en: 'No request with that number' })}>
          <p>{tr({ ar: 'تأكد من الرقم المرجعي، أو اتصل على 199.', en: 'Check the reference number, or call 199.' })}</p>
        </Notice>
      );
    case 'invalid':
      return <Notice tone="error" title={result.message ?? tr({ ar: 'تحقق من الرقم المرجعي.', en: 'Check the reference number.' })} />;
    case 'unauthorized':
    case 'error':
      return <RetryNotice title={tr({ ar: 'تعذّر عرض الحالة الآن', en: 'We couldn’t show the status right now' })} onRetry={onRetry} />;
    case 'ok': {
      const tl = result.data.timeline;
      const last = tl[tl.length - 1];
      const idx = Math.max(0, stages.findIndex((s) => s.id === last?.status));
      const finished = last?.status === 'closed';
      return (
        <div className="result">
          <p>
            {tr({ ar: 'الطلب', en: 'Request' })} <span className="num">{result.data.reference}</span>
          </p>
          <p className="result__big">{tr(stages[idx].title)}</p>
          <JourneyLine
            current={finished ? stages.length : idx}
            steps={stages.map((s) => {
              const entry = tl.find((t) => t.status === s.id);
              const text = entry ? [entry.at, entry.note].filter(Boolean).join(' — ') : '';
              return { title: s.title, body: entry ? { ar: text, en: text } : undefined };
            })}
          />
        </div>
      );
    }
  }
}
