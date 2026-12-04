'use client';

import { useCallback, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { errorResult, type Result } from '@/lib/result';

/**
 * React Query mutation around a Server Action that returns Result<T>.
 * Blueprint §4.2 "paid / expensive endpoints": no retries, no cache, and an
 * in-flight guard so a double click never sends a customer request twice.
 */
export function useResultMutation<I, T>(key: readonly unknown[], action: (input: I) => Promise<Result<T>>) {
  const inFlight = useRef(false);
  const m = useMutation({
    mutationKey: key,
    mutationFn: action,
    retry: false,
    gcTime: 0,
    onSettled: () => {
      inFlight.current = false;
    },
  });
  const { mutate, reset } = m;

  const run = useCallback(
    (input: I) => {
      if (inFlight.current) return;
      inFlight.current = true;
      mutate(input);
    },
    [mutate],
  );

  // A thrown error means the Server Action itself was unreachable (offline, deploy in progress).
  const result: Result<T> | undefined = m.isError ? errorResult(m.error) : m.data;
  return { run, reset, result, busy: m.isPending, lastInput: m.variables };
}
