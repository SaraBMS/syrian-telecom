/**
 * The UI contract for every customer transaction.
 *
 * Server Actions return a Result<T>; components render each `kind` explicitly.
 * Nothing on the site shows a success state it did not receive from a backend:
 * when no API is configured, the result is `not-connected` and the UI names
 * the offline channel (199, service centres) instead.
 */
export type Result<T> =
  /** `demo`: sample data from demo mode — the UI must label it as such. */
  | { kind: 'ok'; data: T; demo?: boolean }
  | { kind: 'not-found'; message?: string }
  | { kind: 'invalid'; field?: string; message?: string }
  | { kind: 'unauthorized' }
  | { kind: 'not-connected' }
  | { kind: 'error'; message?: string; timeout?: boolean };

/** Low-level result of one backend call (see lib/apiFetch.ts). Never thrown. */
export type ApiResult<T> = {
  success: boolean;
  data?: T;
  /** Machine code ('api_url_not_configured', 'connection_timeout', 'server_error', 'Unauthorized') or the backend's message. */
  error?: string;
  /** Field the backend rejected, from a 400/422 response. */
  field?: string;
  status?: number;
  /** Answered by demo mode (lib/demo/fixtures.ts), not a real backend. */
  demo?: boolean;
};

export const ok = <T>(data: T): Result<T> => ({ kind: 'ok', data });

/** Map a transport-level ApiResult to the UI Result, normalising the payload on success. */
export function toResult<Raw, T>(r: ApiResult<Raw>, normalize: (raw: Raw) => T | null): Result<T> {
  if (r.success) {
    const data = normalize(r.data as Raw);
    // A 2xx with a body we can't read is a backend contract break, not a success.
    if (data == null) return { kind: 'error', message: 'unexpected_response' };
    return r.demo ? { kind: 'ok', data, demo: true } : { kind: 'ok', data };
  }
  if (r.error === 'api_url_not_configured') return { kind: 'not-connected' };
  if (r.status === 401 || r.error === 'Unauthorized') return { kind: 'unauthorized' };
  if (r.status === 404) return { kind: 'not-found', message: r.error };
  if (r.status === 400 || r.status === 422) return { kind: 'invalid', field: r.field, message: r.error };
  return { kind: 'error', message: r.error, timeout: r.error === 'connection_timeout' };
}

/** True when a result is labelled sample data. */
export const isDemoResult = (r: Result<unknown> | undefined): boolean => r?.kind === 'ok' && r.demo === true;

/** A thrown error (e.g. the Server Action itself could not be reached) as a Result. */
export function errorResult(e: unknown): Result<never> {
  return { kind: 'error', message: e instanceof Error ? e.message : String(e) };
}
