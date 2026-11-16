import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTr, type T } from '../i18n/locale';
import { PageHero, TextField, Button, Notice, NotConnected, CallLink, MoreLink, JourneyLine } from '../components/ui';
import { trackComplaint, type ComplaintStatus, type Result } from '../services/integrations';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

const stages: { id: ComplaintStatus['timeline'][number]['status']; title: T }[] = [
  { id: 'received', title: { ar: 'تم الاستلام', en: 'Received' } },
  { id: 'assigned', title: { ar: 'أُحيل إلى الفريق المختص', en: 'Assigned to a team' } },
  { id: 'in-progress', title: { ar: 'قيد المعالجة', en: 'Being worked on' } },
  { id: 'resolved', title: { ar: 'تمت المعالجة', en: 'Resolved' } },
  { id: 'closed', title: { ar: 'مغلق', en: 'Closed' } },
];

export default function Track() {
  const tr = useTr();
  useDocumentTitle({ ar: 'تابع طلبك', en: 'Track a request' });
  const [params] = useSearchParams();
  const [ref, setRef] = useState(params.get('ref') ?? '');
  const [error, setError] = useState<string>();
  const { state, run } = useAsyncAction(trackComplaint);
  const resultRef = useRef<HTMLDivElement>(null);
  const autoRan = useRef(false);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const v = ref.trim();
    if (v.length < 4) {
      setError(tr({ ar: 'أدخل الرقم المرجعي كما وصلك.', en: 'Enter the reference number exactly as you received it.' }));
      return;
    }
    setError(undefined);
    run(v);
  };

  useEffect(() => {
    if (!autoRan.current && params.get('ref')) {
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
        crumbs={[{ to: '/support', label: { ar: 'الدعم', en: 'Support' } }]}
        title={tr({ ar: 'إلى أين وصل طلبك؟', en: 'Where is your request?' })}
        lede={tr({ ar: 'أدخل الرقم المرجعي لبلاغك أو شكواك لترى حالته.', en: 'Enter the reference number of your report or complaint to see its status.' })}
      />
      <section className="section">
        <div className="wrap split svc-split">
          <div>
            <div className="form-panel overlap">
              <form onSubmit={submit} noValidate>
                <TextField
                  label={tr({ ar: 'الرقم المرجعي', en: 'Reference number' })}
                  data-ltr=""
                  autoComplete="off"
                  spellCheck={false}
                  value={ref}
                  onChange={(e) => {
                    setRef(e.target.value);
                    setError(undefined);
                  }}
                  error={error}
                />
                <div className="form-panel__actions">
                  <Button type="submit" busy={state.status === 'busy'} icon="search">
                    {state.status === 'busy' ? tr({ ar: 'جارٍ البحث', en: 'Looking it up' }) : tr({ ar: 'اعرض الحالة', en: 'Show status' })}
                  </Button>
                </div>
              </form>
              <div ref={resultRef} tabIndex={-1} className="svc-result" aria-live="polite">
                {state.status === 'done' && <StatusView result={state.result} onRetry={() => submit()} />}
              </div>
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

function StatusView({ result, onRetry }: { result: Result<ComplaintStatus>; onRetry: () => void }) {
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
    case 'error':
      return (
        <Notice tone="error" title={tr({ ar: 'تعذّر عرض الحالة الآن', en: 'We couldn’t show the status right now' })}>
          <p>{tr({ ar: 'لم تستجب الخدمة. حاول مرة أخرى بعد قليل، أو اتصل على 199.', en: 'The service didn’t respond. Try again shortly, or call 199.' })}</p>
          <div className="notice__actions">
            <button type="button" className="btn btn--ghost" onClick={onRetry}>
              {tr({ ar: 'حاول مرة أخرى', en: 'Try again' })}
            </button>
            <CallLink />
          </div>
        </Notice>
      );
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
              return {
                title: s.title,
                body: entry ? { ar: [entry.at, entry.note].filter(Boolean).join(' — '), en: [entry.at, entry.note].filter(Boolean).join(' — ') } : undefined,
              };
            })}
          />
        </div>
      );
    }
  }
}
