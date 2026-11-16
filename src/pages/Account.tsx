import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTr } from '../i18n/locale';
import { PageHero, TextField, Button, Notice, NotConnected, CallLink, MoreLink } from '../components/ui';
import { Icon } from '../components/Icon';
import { signIn, type Result } from '../services/integrations';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './pages.css';
import './Service.css';

export default function Account() {
  const tr = useTr();
  useDocumentTitle({ ar: 'حسابي', en: 'My account' });
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [errors, setErrors] = useState<{ user?: string; pass?: string }>({});
  const { state, run } = useAsyncAction(signIn);
  const resultRef = useRef<HTMLDivElement>(null);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const er: typeof errors = {};
    if (!user.trim()) er.user = tr({ ar: 'أدخل اسم المستخدم.', en: 'Enter your username.' });
    if (!pass) er.pass = tr({ ar: 'أدخل كلمة المرور.', en: 'Enter your password.' });
    setErrors(er);
    if (Object.keys(er).length) return;
    run(user.trim(), pass);
  };

  useEffect(() => {
    if (state.status === 'done') resultRef.current?.focus();
  }, [state.status]);

  return (
    <>
      <PageHero title={tr({ ar: 'حسابي', en: 'My account' })} lede={tr({ ar: 'سجّل الدخول لإدارة خدماتك.', en: 'Sign in to manage your services.' })} />
      <section className="section">
        <div className="wrap acct-wrap">
          <div className="form-panel overlap">
            <h2 className="form-panel__title">{tr({ ar: 'تسجيل الدخول', en: 'Sign in' })}</h2>
            <form onSubmit={submit} noValidate>
              <TextField
                label={tr({ ar: 'اسم المستخدم', en: 'Username' })}
                autoComplete="username"
                data-ltr=""
                spellCheck={false}
                value={user}
                onChange={(e) => {
                  setUser(e.target.value);
                  setErrors((x) => ({ ...x, user: undefined }));
                }}
                error={errors.user}
              />
              <TextField
                label={tr({ ar: 'كلمة المرور', en: 'Password' })}
                type="password"
                autoComplete="current-password"
                value={pass}
                onChange={(e) => {
                  setPass(e.target.value);
                  setErrors((x) => ({ ...x, pass: undefined }));
                }}
                error={errors.pass}
              />
              <div className="form-panel__actions">
                <Button type="submit" busy={state.status === 'busy'} variant="secondary">
                  {state.status === 'busy' ? tr({ ar: 'جارٍ الدخول', en: 'Signing in' }) : tr({ ar: 'سجّل الدخول', en: 'Sign in' })}
                </Button>
              </div>
            </form>
            <div ref={resultRef} tabIndex={-1} className="svc-result" aria-live="polite">
              {state.status === 'done' && <SignInView result={state.result} />}
            </div>
            <p className="form-panel__fine">
              {tr({ ar: 'ليس لديك حساب أو نسيت كلمة المرور؟ اسأل في مركز خدمة الزبائن أو اتصل على 199.', en: 'No account, or forgotten your password? Ask at a service centre or call 199.' })}
            </p>
          </div>

          <div className="stack" style={{ ['--stack' as string]: 'var(--s-5)' }}>
            <h2 className="h-card">{tr({ ar: 'بدون تسجيل دخول، يمكنك:', en: 'Without signing in, you can:' })}</h2>
            <ul role="list" className="acct-list">
              <li>
                <Icon name="bill" size={20} />
                <MoreLink to="/e-services/bill">{tr({ ar: 'الاستعلام عن فاتورتك', en: 'Check your bill' })}</MoreLink>
              </li>
              <li>
                <Icon name="wrench" size={20} />
                <MoreLink to="/support/complaint">{tr({ ar: 'التبليغ عن عطل أو تقديم شكوى', en: 'Report a fault or complaint' })}</MoreLink>
              </li>
              <li>
                <Icon name="track" size={20} />
                <MoreLink to="/support/track">{tr({ ar: 'متابعة طلب برقمه', en: 'Track a request by its number' })}</MoreLink>
              </li>
              <li>
                <Icon name="signal" size={20} />
                <MoreLink to="/availability">{tr({ ar: 'التحقق من توفر الإنترنت', en: 'Check internet availability' })}</MoreLink>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function SignInView({ result }: { result: Result<{ displayName: string }> }) {
  const tr = useTr();
  switch (result.kind) {
    case 'not-connected':
      return <NotConnected task={{ ar: 'تسجيل الدخول', en: 'Signing in' }} />;
    case 'not-found':
    case 'invalid':
      return <Notice tone="error" title={tr({ ar: 'اسم المستخدم أو كلمة المرور غير صحيحة', en: 'The username or password is wrong' })} />;
    case 'error':
      return (
        <Notice tone="error" title={tr({ ar: 'تعذّر تسجيل الدخول الآن', en: 'We couldn’t sign you in right now' })}>
          <p>{tr({ ar: 'حاول مرة أخرى بعد قليل، أو اتصل على 199.', en: 'Try again shortly, or call 199.' })}</p>
          <div className="notice__actions">
            <CallLink />
          </div>
        </Notice>
      );
    case 'ok':
      return <Notice tone="success" title={tr({ ar: `أهلاً ${result.data.displayName}`, en: `Welcome, ${result.data.displayName}` })} />;
  }
}
