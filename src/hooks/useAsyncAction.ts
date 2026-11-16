import { useCallback, useEffect, useRef, useState } from 'react';
import type { Result } from '../services/integrations';

export type ActionState<T> = { status: 'idle' } | { status: 'busy' } | { status: 'done'; result: Result<T> };

/**
 * Runs one integration call at a time, cancels it on unmount or re-submit, and
 * exposes idle / busy / done(result) for the UI to render every state explicitly.
 */
export function useAsyncAction<A extends unknown[], T>(fn: (...args: [...A, AbortSignal]) => Promise<Result<T>>) {
  const [state, setState] = useState<ActionState<T>>({ status: 'idle' });
  const ctrl = useRef<AbortController | null>(null);

  useEffect(() => () => ctrl.current?.abort(), []);

  const run = useCallback(
    async (...args: A) => {
      ctrl.current?.abort();
      const c = new AbortController();
      ctrl.current = c;
      setState({ status: 'busy' });
      try {
        const result = await fn(...args, c.signal);
        if (!c.signal.aborted) setState({ status: 'done', result });
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setState({ status: 'done', result: { kind: 'error', message: (e as Error).message } });
      }
    },
    [fn],
  );

  const reset = useCallback(() => {
    ctrl.current?.abort();
    setState({ status: 'idle' });
  }, []);

  return { state, run, reset };
}
