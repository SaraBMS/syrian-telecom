import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/* ---- in-memory cookie jar standing in for next/headers ---- */
const jar = new Map<string, string>();
vi.mock('next/headers', () => ({
  cookies: async () => ({
    get: (k: string) => (jar.has(k) ? { name: k, value: jar.get(k)! } : undefined),
    has: (k: string) => jar.has(k),
    set: (k: string, v: string) => void jar.set(k, v),
    delete: (k: string) => void jar.delete(k),
  }),
}));

const { apiFetch } = await import('@/lib/apiFetch');
const { isDemoMode } = await import('@/lib/coreApi');

const reply = (status: number, body?: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

beforeEach(() => {
  jar.clear();
  vi.stubEnv('ST_API_BASE_URL', 'https://api.test/v1/');
  vi.stubEnv('ST_DEMO_MODE', '');
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('apiFetch', () => {
  it('is not-connected without a base URL (and never calls fetch)', async () => {
    vi.stubEnv('ST_API_BASE_URL', '');
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    expect(await apiFetch('/x')).toEqual({ success: false, error: 'api_url_not_configured' });
    expect(f).not.toHaveBeenCalled();
  });

  it('builds the URL, query and JSON body', async () => {
    const f = vi.fn(async () => reply(200, { ok: 1 }));
    vi.stubGlobal('fetch', f);
    const r = await apiFetch('availability', { method: 'POST', json: { a: 1 }, params: { q: 'x', tags: ['a', 'b'], skip: null } });
    expect(r).toEqual({ success: true, data: { ok: 1 }, status: 200 });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.test/v1/availability?q=x&tags=a&tags=b');
    expect(init.body).toBe('{"a":1}');
    expect((init.headers as Record<string, string>)['Content-Type']).toBe('application/json');
  });

  it('maps a 422 FastAPI body to message + field', async () => {
    vi.stubGlobal('fetch', async () => reply(422, { detail: [{ loc: ['body', 'phone'], msg: 'bad' }] }));
    expect(await apiFetch('/x')).toEqual({ success: false, error: 'bad', field: 'phone', status: 422 });
  });

  it('reports timeouts and network failures without throwing', async () => {
    vi.stubGlobal('fetch', async () => {
      throw Object.assign(new Error('aborted'), { name: 'TimeoutError' });
    });
    expect(await apiFetch('/x')).toEqual({ success: false, error: 'connection_timeout' });
    vi.stubGlobal('fetch', async () => {
      throw new Error('ECONNREFUSED');
    });
    expect(await apiFetch('/x')).toEqual({ success: false, error: 'server_error' });
  });

  it('required auth without a session is Unauthorized, without calling the API', async () => {
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    expect(await apiFetch('/me', { auth: 'required' })).toMatchObject({ success: false, error: 'Unauthorized', status: 401 });
    expect(f).not.toHaveBeenCalled();
  });

  it('optional auth without a session sends the request anonymously', async () => {
    const f = vi.fn(async () => reply(200, {}));
    vi.stubGlobal('fetch', f);
    await apiFetch('/bills', { auth: 'optional' });
    const init = (f.mock.calls[0] as unknown as [string, RequestInit])[1];
    expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
  });
});

describe('session refresh', () => {
  it('ten parallel 401s trigger ONE refresh, then each request is retried with the new token', async () => {
    jar.set('auth_token', 'old');
    jar.set('refresh_token', 'r1');
    let refreshes = 0;
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      if (url.endsWith('/auth/refresh')) {
        refreshes++;
        await new Promise((r) => setTimeout(r, 20));
        return reply(200, { access_token: 'new', expires_in: 600 });
      }
      const auth = (init.headers as Record<string, string>).Authorization;
      return auth === 'Bearer new' ? reply(200, { ok: true }) : reply(401);
    });
    const results = await Promise.all(Array.from({ length: 10 }, () => apiFetch('/me', { auth: 'required' })));
    expect(refreshes).toBe(1);
    expect(results.every((r) => r.success)).toBe(true);
    expect(jar.get('auth_token')).toBe('new');
    expect(jar.get('refresh_token')).toBe('r1'); // kept when the backend doesn't rotate it
  });

  it('a rejected refresh signs the customer out; a 5xx refresh keeps the session', async () => {
    jar.set('refresh_token', 'r-dead');
    vi.stubGlobal('fetch', async (url: string) => (url.endsWith('/auth/refresh') ? reply(401) : reply(200, {})));
    expect(await apiFetch('/me', { auth: 'required' })).toMatchObject({ error: 'Unauthorized' });
    expect(jar.has('refresh_token')).toBe(false);

    jar.set('refresh_token', 'r-flaky');
    vi.stubGlobal('fetch', async (url: string) => (url.endsWith('/auth/refresh') ? reply(503) : reply(200, {})));
    expect(await apiFetch('/me', { auth: 'required' })).toMatchObject({ error: 'server_error', status: 503 });
    expect(jar.get('refresh_token')).toBe('r-flaky');
  });
});

describe('demo mode', () => {
  it('is on only with ST_DEMO_MODE=1, no real API, and a dev/test server or preview build', () => {
    vi.stubEnv('ST_API_BASE_URL', '');
    expect(isDemoMode()).toBe(false);
    vi.stubEnv('ST_DEMO_MODE', '1');
    expect(isDemoMode()).toBe(true);

    vi.stubEnv('NODE_ENV', 'production');
    expect(isDemoMode()).toBe(false); // a production build can't turn it on by accident
    vi.stubEnv('NEXT_PUBLIC_PREVIEW', '1');
    expect(isDemoMode()).toBe(true); // …but a design-preview build can

    vi.stubEnv('ST_API_BASE_URL', 'https://api.test');
    expect(isDemoMode()).toBe(false); // the real API always wins
  });

  it('runs the real Server Actions end to end with labelled sample data', async () => {
    vi.stubEnv('ST_API_BASE_URL', '');
    vi.stubEnv('ST_DEMO_MODE', '1');
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    const { checkAvailability } = await import('@/app/actions/availability');
    const { inquireBill } = await import('@/app/actions/billing');
    const { trackComplaint, submitComplaint } = await import('@/app/actions/complaints');
    const { signIn } = await import('@/app/actions/auth');

    expect(await checkAvailability({ by: 'phone', phone: '011 1234568' })).toMatchObject({ kind: 'ok', demo: true });
    expect(await checkAvailability({ by: 'phone', phone: '011 1230000' })).toMatchObject({ kind: 'not-found' });
    expect(await inquireBill({ phone: '011 1239999' })).toMatchObject({ kind: 'error' });
    expect(await inquireBill({ phone: '011 1234561' })).toMatchObject({ kind: 'ok', data: { status: 'paid' }, demo: true });
    expect(await trackComplaint({ reference: 'DEMO404-1' })).toMatchObject({ kind: 'not-found' });
    expect(await submitComplaint({ type: 'fault', service: 'adsl', phone: '0111234567', name: 'Sara', contact: '0991234567', details: 'No internet since this morning' })).toMatchObject({ kind: 'ok', demo: true });
    expect(await signIn({ username: 'demo', password: 'wrong' })).toEqual({ kind: 'unauthorized' });
    expect(await signIn({ username: 'demo', password: 'demo' })).toMatchObject({ kind: 'ok', demo: true });
    expect(jar.get('auth_token')).toBe('demo-access');
    expect(f).not.toHaveBeenCalled(); // demo mode never touches the network
  });

  it('Server Actions re-validate input even if the browser was bypassed', async () => {
    vi.stubEnv('ST_API_BASE_URL', '');
    vi.stubEnv('ST_DEMO_MODE', '1');
    const { checkAvailability } = await import('@/app/actions/availability');
    expect(await checkAvailability({ by: 'phone', phone: 'DROP TABLE' })).toEqual({ kind: 'invalid', field: 'phone' });
    expect(await checkAvailability('garbage')).toMatchObject({ kind: 'invalid' });
  });
});
