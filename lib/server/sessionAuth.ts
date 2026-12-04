import 'server-only';
import { cookies } from 'next/headers';
import { API_TIMEOUT_MS, getCoreApiBase } from '@/lib/coreApi';

/**
 * Customer session, held by this server — the browser only ever has httpOnly cookies.
 *
 *  auth_token     access token, maxAge = backend `expires_in`
 *  refresh_token  30 days
 *  st_user        display name for the header/account page (not a credential)
 *
 * Contract assumed with the backend (confirm with their team, see docs/INTEGRATIONS.md):
 *  POST /auth/sign-in  { username, password }  → { access_token, refresh_token?, expires_in, display_name }
 *  POST /auth/refresh  { refresh_token }       → { access_token, refresh_token?, expires_in }
 *  POST /auth/sign-out (Bearer)                → 204
 */
export const AUTH_COOKIE = 'auth_token';
export const REFRESH_COOKIE = 'refresh_token';
export const USER_COOKIE = 'st_user';
const REFRESH_MAX_AGE = 60 * 60 * 24 * 30;

type SessionError = 'Unauthorized' | 'server_error';
export type TokenSet = { access_token: string; refresh_token?: string; expires_in?: number };
type RefreshResult = { success: true; tokens: TokenSet } | { success: false; error: SessionError };

const cookieBase = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

/* ---------- cookies ---------- */

/** cookies().set() throws during Server Component render; it only works in Actions / Route Handlers. */
async function trySet(fn: (jar: Awaited<ReturnType<typeof cookies>>) => void) {
  try {
    fn(await cookies());
  } catch {
    /* render phase: the refreshed token is still used for this request */
  }
}

export async function setSessionCookies(tokens: TokenSet, displayName?: string) {
  await trySet((jar) => {
    jar.set(AUTH_COOKIE, tokens.access_token, { ...cookieBase, maxAge: tokens.expires_in ?? 60 * 15 });
    if (tokens.refresh_token) jar.set(REFRESH_COOKIE, tokens.refresh_token, { ...cookieBase, maxAge: REFRESH_MAX_AGE });
    if (displayName !== undefined) jar.set(USER_COOKIE, displayName, { ...cookieBase, maxAge: REFRESH_MAX_AGE });
  });
}

export async function clearSession() {
  await trySet((jar) => {
    jar.delete(AUTH_COOKIE);
    jar.delete(REFRESH_COOKIE);
    jar.delete(USER_COOKIE);
  });
}

/** For UI only (Server Components): who is signed in, if anyone. Not an authorisation check. */
export async function getSessionUser(): Promise<{ displayName: string; demo?: boolean } | null> {
  const jar = await cookies();
  const token = jar.get(AUTH_COOKIE)?.value ?? jar.get(REFRESH_COOKIE)?.value;
  if (!token) return null;
  // demo-mode sessions (lib/demo/fixtures.ts) are labelled in the UI
  return { displayName: jar.get(USER_COOKIE)?.value || '', demo: token.startsWith('demo-') || undefined };
}

/* ---------- refresh (de-duplicated) ---------- */

/**
 * Ten parallel 401s must trigger ONE refresh call: the in-flight promise is
 * shared per refresh token and kept ~30s so late arrivals reuse the result.
 */
const inflight = new Map<string, Promise<RefreshResult>>();

function refreshOnce(refreshToken: string): Promise<RefreshResult> {
  const existing = inflight.get(refreshToken);
  if (existing) return existing;
  const p = doRefresh(refreshToken);
  inflight.set(refreshToken, p);
  p.finally(() => setTimeout(() => inflight.delete(refreshToken), 30_000));
  return p;
}

async function doRefresh(refreshToken: string): Promise<RefreshResult> {
  const base = getCoreApiBase();
  if (!base) return { success: false, error: 'server_error' };
  try {
    const res = await fetch(`${base}/auth/refresh`, {
      method: 'POST',
      cache: 'no-store',
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
      headers: { accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    // Only an explicit rejection ends the session. 429 / 5xx / network = temporary.
    if (res.status === 401 || res.status === 403) return { success: false, error: 'Unauthorized' };
    if (!res.ok) return { success: false, error: 'server_error' };
    const body = (await res.json()) as Partial<TokenSet>;
    if (typeof body.access_token !== 'string') return { success: false, error: 'server_error' };
    return { success: true, tokens: { access_token: body.access_token, refresh_token: body.refresh_token, expires_in: body.expires_in } };
  } catch {
    return { success: false, error: 'server_error' };
  }
}

/** Refresh using the cookie, persist the new tokens, and clear the session if refresh was rejected. */
export async function refreshSession(): Promise<RefreshResult> {
  const rt = (await cookies()).get(REFRESH_COOKIE)?.value;
  if (!rt) return { success: false, error: 'Unauthorized' };
  const r = await refreshOnce(rt);
  if (r.success) await setSessionCookies({ ...r.tokens, refresh_token: r.tokens.refresh_token ?? rt });
  else if (r.error === 'Unauthorized') await clearSession();
  return r;
}

async function getSessionToken(): Promise<{ token: string } | { error: SessionError }> {
  const token = (await cookies()).get(AUTH_COOKIE)?.value;
  if (token) return { token };
  // access cookie expired but refresh token still valid → refresh up front
  const r = await refreshSession();
  return r.success ? { token: r.tokens.access_token } : { error: r.error };
}

/**
 * Sends a request with the session token; on 401 refreshes ONCE and retries.
 * With `optional`, a visitor without a session is sent anonymously.
 */
export async function fetchWithSession(
  send: (bearer?: string) => Promise<Response>,
  { optional = false }: { optional?: boolean } = {},
): Promise<{ response: Response } | { error: SessionError }> {
  const s = await getSessionToken();
  if ('error' in s) {
    if (optional && s.error === 'Unauthorized') return { response: await send() };
    return s;
  }

  const res = await send(s.token);
  if (res.status !== 401) return { response: res };

  const r = await refreshSession();
  if (r.success) {
    // Never await body.cancel() under Next's patched fetch: it can hang.
    res.body?.cancel().catch(() => {});
    return { response: await send(r.tokens.access_token) };
  }
  return r.error === 'Unauthorized' ? { response: res } : { error: 'server_error' };
}
