import 'server-only';
import { API_TIMEOUT_MS, getCoreApiBase, isDemoMode } from '@/lib/coreApi';
import { demoFetch } from '@/lib/demo/fixtures';
import { fetchWithSession } from '@/lib/server/sessionAuth';
import type { ApiResult } from '@/lib/result';
import { readError } from '@/lib/apiErrors';

type Params = Record<string, string | number | boolean | string[] | undefined | null>;

export interface FetchOptions extends Omit<RequestInit, 'body'> {
  params?: Params;
  /** JSON body; serialised here. */
  json?: unknown;
  /**
   * 'none'     → anonymous call (availability, bill inquiry, complaints…)
   * 'optional' → send the session token if the visitor is signed in
   * 'required' → fail with Unauthorized when there is no session
   */
  auth?: 'none' | 'optional' | 'required';
}

/**
 * Typed fetch to the customer API. Never throws: always resolves to
 * { success, data?, error?, field?, status? } so callers only branch.
 */
export async function apiFetch<T = unknown>(endpoint: string, options: FetchOptions = {}): Promise<ApiResult<T>> {
  const { params, json, auth = 'none', headers, ...rest } = options;
  if (isDemoMode()) return demoFetch<T>(endpoint, json);
  const base = getCoreApiBase();
  if (!base) return { success: false, error: 'api_url_not_configured' };

  let url = `${base}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  if (params) {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v == null) continue;
      if (Array.isArray(v)) v.forEach((x) => qs.append(k, String(x)));
      else qs.append(k, String(v));
    }
    if (qs.size) url += `?${qs}`;
  }

  const send = (bearer?: string) =>
    fetch(url, {
      cache: 'no-store',
      ...rest,
      body: json === undefined ? undefined : JSON.stringify(json),
      signal: rest.signal ?? AbortSignal.timeout(API_TIMEOUT_MS),
      headers: {
        accept: 'application/json',
        ...(json === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
        ...headers,
      },
    });

  try {
    let res: Response;
    if (auth === 'none') {
      res = await send();
    } else {
      const r = await fetchWithSession(send, { optional: auth === 'optional' });
      if ('error' in r) return { success: false, error: r.error, status: r.error === 'Unauthorized' ? 401 : 503 };
      res = r.response;
    }

    if (!res.ok) {
      if (res.status === 401) return { success: false, error: 'Unauthorized', status: 401 };
      const body = await res.json().catch(() => null);
      const { message, field } = readError(body);
      return { success: false, error: message || res.statusText, field, status: res.status };
    }
    if (res.status === 204) return { success: true, data: undefined, status: 204 };
    return { success: true, data: (await res.json()) as T, status: res.status };
  } catch (err) {
    const e = err as { name?: string; message?: string; cause?: { code?: string } };
    const timeout =
      e?.name === 'TimeoutError' || e?.cause?.code === 'UND_ERR_CONNECT_TIMEOUT' || /timeout/i.test(e?.message ?? '');
    return { success: false, error: timeout ? 'connection_timeout' : 'server_error' };
  }
}
