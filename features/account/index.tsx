'use client';

import { useEffect, useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { LLink, useTr } from '@/i18n/locale';
import { PageHero, TextField, Button, Notice, NotConnected, RetryNotice } from '@/components/ui';
import { ResultPanel, DemoBadge } from '@/components/ResultPanel';
import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';
import { signIn, signOut } from '@/app/actions/auth';
import { useResultMutation } from '@/hooks/useResultMutation';
import { useFormErrors } from '@/hooks/useFormErrors';
import { isDemoResult, type Result } from '@/lib/result';
import { safeNext, type SessionUser } from './model';
import type { SignInInput } from './schema';
import { lazyZodResolver } from '@/hooks/lazyZodResolver';
import '@/views/pages.css';
import '@/views/Service.css';

/** What visitors can do without an account, shown beside the sign-in form. */
const quick = [
  { to: '/e-services/bill', icon: 'bill', label: { ar: 'الاستعلام عن فاتورتك', en: 'Check your bill' } },
  { to: '/support/complaint', icon: 'wrench', label: { ar: 'التبليغ عن عطل أو تقديم شكوى', en: 'Report a fault or complaint' } },
  { to: '/support/track', icon: 'track', label: { ar: 'متابعة طلب برقمه', en: 'Track a request by its number' } },
  { to: '/availability', icon: 'signal', label: { ar: 'التحقق من توفر الإنترنت', en: 'Check internet availability' } },
] as const;

/** `user` is read from the session cookie on the server (app/[lang]/account/page.tsx). */
export function AccountFeature({ user, next }: { user: SessionUser | null; next?: string }) {
  const tr = useTr();
  return (
    <>
      <PageHero title={tr({ ar: 'حسابي', en: 'My account' })} lede={tr({ ar: 'سجّل الدخول لإدارة خدماتك.', en: 'Sign in to manage your services.' })} />
      <section className="section">
        <div className="wrap acct-wrap">
          <div className="form-panel overlap">{user ? <SignedIn user={user} /> : <SignInForm next={next} />}</div>

          <aside className="acct-side">
            <h2 className="h-card">{tr({ ar: 'بدون تسجيل دخول، يمكنك:', en: 'Without signing in, you can:' })}</h2>
            <ul role="list" className="acct-list">
              {quick.map((q) => (
                <li key={q.to}>
                  <LLink to={q.to} className="acct-link">
                    <span className="acct-link__icon" aria-hidden="true">
                      <Icon name={q.icon} size={20} />
                    </span>
                    <span className="acct-link__label">{tr(q.label)}</span>
                    <Icon name="chevron" size={16} className="acct-link__go" />
                  </LLink>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}

const resolver = lazyZodResolver<SignInInput, unknown, SignInInput>(() => import('./schema').then((m) => m.signInSchema));

function SignInForm({ next }: { next?: string }) {
  const tr = useTr();
  const router = useRouter();
  const { register, handleSubmit, formState } = useForm<SignInInput>({
    resolver,
    defaultValues: { username: '', password: '' },
  });
  const fieldError = useFormErrors(formState.errors);
  const { run, result, busy } = useResultMutation<SignInInput, SessionUser>(['auth', 'sign-in'], signIn);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!result) return;
    if (result.kind === 'ok') {
      const target = safeNext(next);
      if (target) router.push(target);
      else router.refresh(); // re-render the server page with the new session
    } else resultRef.current?.focus();
  }, [result, next, router]);

  return (
    <>
      <h2 className="form-panel__title">{tr({ ar: 'تسجيل الدخول', en: 'Sign in' })}</h2>
      <form onSubmit={handleSubmit(run)} onFocus={resolver.preload} noValidate>
        <TextField label={tr({ ar: 'اسم المستخدم', en: 'Username' })} autoComplete="username" data-ltr="" spellCheck={false} {...register('username')} error={fieldError('username')} />
        <TextField label={tr({ ar: 'كلمة المرور', en: 'Password' })} type="password" autoComplete="current-password" {...register('password')} error={fieldError('password')} />
        <div className="form-panel__actions">
          <Button type="submit" busy={busy} variant="secondary">
            {busy ? tr({ ar: 'جارٍ الدخول', en: 'Signing in' }) : tr({ ar: 'سجّل الدخول', en: 'Sign in' })}
          </Button>
        </div>
      </form>
      <ResultPanel demo={isDemoResult(result)} ref={resultRef} resultKey={result?.kind}>
        {result && <SignInView result={result} />}
      </ResultPanel>
      <p className="form-panel__fine">
        {tr({ ar: 'ليس لديك حساب أو نسيت كلمة المرور؟ اسأل في مركز خدمة الزبائن أو اتصل على 199.', en: 'No account, or forgotten your password? Ask at a service centre or call 199.' })}
      </p>
    </>
  );
}

function SignedIn({ user }: { user: SessionUser }) {
  const tr = useTr();
  const router = useRouter();
  const toast = useToast();
  const [pending, startTransition] = useTransition();
  const out = () =>
    startTransition(async () => {
      await signOut();
      toast(tr({ ar: 'تم تسجيل الخروج', en: 'You’ve signed out' }), { tone: 'success' });
      router.refresh();
    });
  return (
    <div className="result">
      {user.demo && <DemoBadge />}
      <Notice
        tone="success"
        title={user.displayName ? tr({ ar: `أهلاً ${user.displayName}`, en: `Welcome, ${user.displayName}` }) : tr({ ar: 'أنت مسجّل الدخول', en: 'You’re signed in' })}
      />
      <div className="form-panel__actions">
        <Button type="button" variant="ghost" busy={pending} onClick={out}>
          {tr({ ar: 'تسجيل الخروج', en: 'Sign out' })}
        </Button>
      </div>
    </div>
  );
}

function SignInView({ result }: { result: Result<SessionUser> }) {
  const tr = useTr();
  switch (result.kind) {
    case 'not-connected':
      return <NotConnected task={{ ar: 'تسجيل الدخول', en: 'Signing in' }} />;
    case 'not-found':
    case 'invalid':
    case 'unauthorized':
      return <Notice tone="error" title={tr({ ar: 'اسم المستخدم أو كلمة المرور غير صحيحة', en: 'The username or password is wrong' })} />;
    case 'error':
      return <RetryNotice title={tr({ ar: 'تعذّر تسجيل الدخول الآن', en: 'We couldn’t sign you in right now' })} body={tr({ ar: 'حاول مرة أخرى بعد قليل، أو اتصل على 199.', en: 'Try again shortly, or call 199.' })} />;
    case 'ok':
      return null;
  }
}
