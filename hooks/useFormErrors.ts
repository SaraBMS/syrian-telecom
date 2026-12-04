'use client';

import { useCallback } from 'react';
import type { FieldErrors, FieldValues } from 'react-hook-form';
import { useTr } from '@/i18n/locale';
import { messageFor } from '@/lib/validation/messages';

/** Translate react-hook-form errors (whose messages are keys) into the active language. */
export function useFormErrors<F extends FieldValues>(errors: FieldErrors<F>) {
  const tr = useTr();
  return useCallback(
    (name: keyof F & string) => {
      const key = errors[name]?.message;
      const t = messageFor(typeof key === 'string' ? key : undefined);
      return t ? tr(t) : undefined;
    },
    [errors, tr],
  );
}
