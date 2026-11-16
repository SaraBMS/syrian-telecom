import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocale, useTr } from '../i18n/locale';
import { PageHero, TextField, Button, Notice, NotConnected, CallLink, MoreLink } from '../components/ui';
import { inquireBill, isValidLandline, type BillResult, type Result } from '../services/integrations';
import { externalLinks } from '../content/site';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

export default function BillInquiry() {
  const tr = useTr();
  useDocumentTitle({ ar: 'الاستعلام عن الفاتورة', en: 'Check your bill' });
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string>();
  const { state, run } = useAsyncAction(inquireBill);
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

  return (
    <>
      <PageHero
        crumbs={[{ to: '/e-services', label: { ar: 'الخدمات الإلكترونية', en: 'E-services' } }]}
        title={tr({ ar: 'كم قيمة فاتورتك؟', en: 'What do you owe?' })}
        lede={tr({ ar: 'أدخل رقم هاتفك الثابت لمعرفة قيمة الفاتورة وحالة التسديد.', en: 'Enter your landline number to see your bill amount and whether it’s been paid.' })}
      />

      <section className="section">
        <div className="wrap split svc-split">
          <div>
            <div className="form-panel overlap">
              <form onSubmit={submit} noValidate>
                <TextField
                  label={tr({ ar: 'رقم الهاتف الثابت', en: 'Landline number' })}
                  hint={tr({ ar: 'مع رمز المحافظة.', en: 'Include the area code.' })}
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
                    {state.status === 'busy' ? tr({ ar: 'جارٍ الاستعلام', en: 'Checking' }) : tr({ ar: 'استعلم عن الفاتورة', en: 'Check your bill' })}
                  </Button>
                </div>
              </form>
              <div ref={resultRef} tabIndex={-1} className="svc-result" aria-live="polite">
                {state.status === 'done' && <BillView result={state.result} onRetry={() => submit()} />}
              </div>
            </div>
          </div>

          <aside className="split__intro">
            <div className="aside-help">
              <h2>{tr({ ar: 'متى تصدر الفاتورة؟', en: 'When are bills issued?' })}</h2>
              <p>
                {tr({
                  ar: 'تُنشر مواعيد إصدار الفواتير ضمن إعلانات الشركة.',
                  en: 'Bill issue dates are published in the company’s announcements.',
                })}
              </p>
              <MoreLink to="/news">{tr({ ar: 'الإعلانات', en: 'Announcements' })}</MoreLink>
            </div>
            <div className="aside-help">
              <h2>{tr({ ar: 'تسديد الفاتورة', en: 'Paying your bill' })}</h2>
              <p>
                {externalLinks.billPaymentPortal
                  ? tr({ ar: 'يمكنك التسديد عبر بوابة الدفع الإلكتروني.', en: 'You can pay through the online payment portal.' })
                  : tr({ ar: 'يمكنك التسديد في أي مركز خدمة زبائن.', en: 'You can pay at any customer service centre.' })}
              </p>
              <MoreLink to="/e-services#pay">{tr({ ar: 'طرق التسديد', en: 'Ways to pay' })}</MoreLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

const statusLabel = {
  paid: { ar: 'مسددة', en: 'Paid' },
  unpaid: { ar: 'غير مسددة', en: 'Unpaid' },
  'partially-paid': { ar: 'مسددة جزئياً', en: 'Partly paid' },
};

function BillView({ result, onRetry }: { result: Result<BillResult>; onRetry: () => void }) {
  const tr = useTr();
  const locale = useLocale();
  switch (result.kind) {
    case 'not-connected':
      return <NotConnected task={{ ar: 'الاستعلام عن الفاتورة', en: 'Bill inquiry' }} />;
    case 'not-found':
      return (
        <Notice tone="info" title={tr({ ar: 'لا توجد فاتورة لهذا الرقم', en: 'No bill found for this number' })}>
          <p>{tr({ ar: 'تأكد من الرقم ورمز المحافظة. إن كان الرقم صحيحاً فقد لا تكون الفاتورة قد صدرت بعد.', en: 'Check the number and area code. If it’s correct, the bill may not have been issued yet.' })}</p>
        </Notice>
      );
    case 'invalid':
      return <Notice tone="error" title={result.message ?? tr({ ar: 'تحقق من الرقم المدخل.', en: 'Check the number you entered.' })} />;
    case 'error':
      return (
        <Notice tone="error" title={tr({ ar: 'تعذّر الاستعلام الآن', en: 'The inquiry didn’t go through' })}>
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
      const b = result.data;
      const amount = new Intl.NumberFormat(locale === 'ar' ? 'ar-SY-u-nu-latn' : 'en-GB').format(b.amountSyp);
      return (
        <div className="result">
          <p>{tr({ ar: 'قيمة الفاتورة', en: 'Bill amount' })}</p>
          <p className="result__big">
            <span className="num">{amount}</span> {tr({ ar: 'ل.س', en: 'SYP' })}
          </p>
          <dl className="svc-kv">
            <div>
              <dt>{tr({ ar: 'الرقم', en: 'Number' })}</dt>
              <dd className="num">{b.phone}</dd>
            </div>
            <div>
              <dt>{tr({ ar: 'الفترة', en: 'Period' })}</dt>
              <dd>{b.periodLabel}</dd>
            </div>
            {b.dueDate && (
              <div>
                <dt>{tr({ ar: 'آخر موعد للتسديد', en: 'Due by' })}</dt>
                <dd className="num">{b.dueDate}</dd>
              </div>
            )}
            <div>
              <dt>{tr({ ar: 'الحالة', en: 'Status' })}</dt>
              <dd>
                <span className={`svc-status svc-status--${b.status}`}>{tr(statusLabel[b.status])}</span>
              </dd>
            </div>
          </dl>
          {b.status !== 'paid' && <MoreLink to="/e-services#pay">{tr({ ar: 'كيف أسدد؟', en: 'How do I pay?' })}</MoreLink>}
        </div>
      );
    }
  }
}
