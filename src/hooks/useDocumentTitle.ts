import { useEffect } from 'react';
import { useLocale, type T } from '../i18n/locale';

const SITE: T = { ar: 'السورية للاتصالات', en: 'Syrian Telecom' };

export function useDocumentTitle(title: T | null) {
  const locale = useLocale();
  useEffect(() => {
    document.title = title ? `${title[locale]} — ${SITE[locale]}` : SITE[locale];
  }, [title?.ar, title?.en, locale]);
}
