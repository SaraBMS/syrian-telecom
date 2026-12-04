'use client';

import { useEffect } from 'react';
import { useTr } from '@/i18n/locale';
import { PageHero, Button, CallLink, ButtonLink } from '@/components/ui';

/** Unexpected render error in a page: keep the site chrome, offer a retry and the offline channel. */
export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const tr = useTr();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageHero
      title={tr({ ar: 'حدث خطأ غير متوقع', en: 'Something went wrong' })}
      lede={tr({
        ar: 'لم نتمكن من عرض هذه الصفحة. حاول مرة أخرى، أو اتصل على 199.',
        en: 'We couldn’t show this page. Try again, or call 199.',
      })}
    >
      <Button type="button" variant="on-dark" onClick={reset}>
        {tr({ ar: 'حاول مرة أخرى', en: 'Try again' })}
      </Button>
      <ButtonLink to="/" variant="ghost">
        {tr({ ar: 'الصفحة الرئيسية', en: 'Home page' })}
      </ButtonLink>
      <CallLink tone="dark" />
    </PageHero>
  );
}
