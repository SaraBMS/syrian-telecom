'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { LLink, useLocalePath, useTr } from '@/i18n/locale';
import { TextField, Button } from '@/components/ui';
import { useReveal } from '@/motion/hooks';
import { isValidLandline } from '@/lib/validation/phone';

export function Coverage() {
  const tr = useTr();
  const router = useRouter();
  const lp = useLocalePath();
  const reveal = useReveal<HTMLDivElement>(0.2);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string>();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidLandline(phone)) {
      setError(tr({ ar: 'أدخل رقم الهاتف الثابت مع رمز المحافظة، مثل 011 1234567.', en: 'Enter your landline number with the area code, e.g. 011 1234567.' }));
      return;
    }
    router.push(`${lp('/availability')}?phone=${encodeURIComponent(phone)}`);
  };

  return (
    <section className="hm-sec cov" aria-labelledby="cov-title">
      <div ref={reveal} className="wrap">
        <div className="cov__card reveal-up">
          <div className="cov__copy">
            <p className="eyebrow">{tr({ ar: 'تحقق من التغطية', en: 'Check coverage' })}</p>
            <h2 id="cov-title" className="hm-title hm-title--sm">
              {tr({ ar: 'هل تصل خدماتنا إلى منطقتك؟', en: 'See if we’re in your area' })}
            </h2>
            <p className="hm-lede">
              {tr({ ar: 'أدخل رقم خطك الثابت لترى الخدمات والباقات المتاحة لك.', en: 'Enter your landline number to see the services and packages you can get.' })}
            </p>
            <form className="cov__form" onSubmit={onSubmit} noValidate>
              <TextField
                label={tr({ ar: 'رقم الهاتف الثابت', en: 'Landline number' })}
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
              <Button type="submit" icon="search">
                {tr({ ar: 'تحقق من التوفر', en: 'Check availability' })}
              </Button>
            </form>
            <p className="cov__alt">
              {tr({ ar: 'لا يوجد لديك خط ثابت؟', en: 'No landline?' })} <LLink to="/availability?by=area">{tr({ ar: 'تحقق حسب المنطقة', en: 'Check by area' })}</LLink>
            </p>
          </div>
          <div className="cov__art" aria-hidden="true">
            <span className="cov__ring" />
            <span className="cov__ring" style={{ ['--d' as string]: '1s' }} />
            <span className="cov__ring" style={{ ['--d' as string]: '2s' }} />
            <svg className="cov__pin" viewBox="0 0 64 84">
              <defs>
                <linearGradient id="cov-pin" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2F63D6" />
                  <stop offset="1" stopColor="#0B1F4D" />
                </linearGradient>
              </defs>
              <path d="M32 82S4 50 4 30a28 28 0 0 1 56 0c0 20-28 52-28 52Z" fill="url(#cov-pin)" />
              <circle cx="32" cy="30" r="11" fill="#F29111" />
              <path d="M14 18a22 22 0 0 1 14-10" stroke="rgb(255 255 255 / 0.5)" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 6. Customer service */
