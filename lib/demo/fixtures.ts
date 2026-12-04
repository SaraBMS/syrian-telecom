import type { ApiResult } from '@/lib/result';
import { normalisePhone } from '@/lib/validation/phone';

/**
 * Demo mode backend (ST_DEMO_MODE=1, see isDemoMode in lib/coreApi.ts).
 *
 * Answers with the RAW JSON shapes of the proposed contract (docs/INTEGRATIONS.md),
 * so the real normalisers, Result mapping and screens all run exactly as they will
 * with the real API. Every answer carries `demo: true` and is labelled in the UI.
 *
 * Inputs choose the scenario, so every screen state can be reached by hand or by e2e tests:
 *
 *   Any landline ending …0000         → not found (404)
 *   Any landline ending …9999         → service error (503)
 *   Availability, number ending odd   → nothing available, ADSL suggested
 *   Availability, by area             → ADSL only
 *   Bill, number ending 1 / 2 / other → paid / partly paid / unpaid
 *   Tarassul, number ending even/odd  → port free / no port
 *   Track, reference starting DEMO404 → not found
 *   Sign in: username "demo", password "demo"; anything else is rejected
 */
export const DEMO_SCENARIOS = {
  notFoundSuffix: '0000',
  errorSuffix: '9999',
  trackNotFoundPrefix: 'DEMO404',
  username: 'demo',
  password: 'demo',
} as const;

type Body = Record<string, unknown> | undefined;

const latency = () => new Promise((r) => setTimeout(r, process.env.NODE_ENV === 'test' ? 0 : 450 + Math.random() * 400));
const ok = <T>(data: unknown): ApiResult<T> => ({ success: true, data: data as T, status: 200, demo: true });
const fail = <T>(status: number, error: string, field?: string): ApiResult<T> => ({ success: false, status, error, field, demo: true });

function phoneScenario<T>(body: Body): ApiResult<T> | null {
  const phone = normalisePhone(String(body?.phone ?? ''));
  if (phone.endsWith(DEMO_SCENARIOS.notFoundSuffix)) return fail(404, 'Not Found');
  if (phone.endsWith(DEMO_SCENARIOS.errorSuffix)) return fail(503, 'server_error');
  return null;
}

const lastDigit = (body: Body) => Number(normalisePhone(String(body?.phone ?? '0')).slice(-1));

export async function demoFetch<T>(endpoint: string, json: unknown): Promise<ApiResult<T>> {
  await latency();
  const body = (json ?? undefined) as Body;

  switch (endpoint) {
    case '/availability': {
      if (body?.by === 'area') {
        return ok({ services: [{ id: 'fibernet', available: false }, { id: 'adsl', available: true }] });
      }
      const special = phoneScenario<T>(body);
      if (special) return special;
      if (lastDigit(body) % 2 === 1) {
        return ok({ services: [{ id: 'fibernet', available: false }, { id: 'adsl', available: false }], alternative: { id: 'adsl' } });
      }
      return ok({
        services: [
          { id: 'fibernet', available: true, tiers: ['lite', 'vip', 'vip-plus', 'premium'] },
          { id: 'adsl', available: true },
        ],
      });
    }

    case '/bills/inquiry': {
      const special = phoneScenario<T>(body);
      if (special) return special;
      const d = lastDigit(body);
      const status = d === 1 ? 'paid' : d === 2 ? 'partially-paid' : 'unpaid';
      return ok({
        phone: normalisePhone(String(body?.phone)),
        periodLabel: '11/2026',
        amountSyp: 48_500 + d * 1_250,
        dueDate: '2026-12-20',
        status,
      });
    }

    case '/tarassul/ports': {
      const special = phoneScenario<T>(body);
      if (special) return special;
      return ok({ exchange: 'Al-Mazzeh', available: lastDigit(body) % 2 === 0 });
    }

    case '/complaints': {
      const special = phoneScenario<T>(body);
      if (special) return special;
      return ok({ reference: `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`, createdAt: new Date().toISOString() });
    }

    case '/complaints/track': {
      const ref = String(body?.reference ?? '').toUpperCase();
      if (ref.startsWith(DEMO_SCENARIOS.trackNotFoundPrefix)) return fail(404, 'Not Found');
      return ok({
        reference: ref,
        timeline: [
          { status: 'received', at: '2026-11-28 09:12' },
          { status: 'assigned', at: '2026-11-28 11:40', note: 'Fault team, Damascus' },
          { status: 'in-progress', at: '2026-11-29 08:05' },
        ],
      });
    }

    case '/auth/sign-in':
      if (body?.username !== DEMO_SCENARIOS.username || body?.password !== DEMO_SCENARIOS.password) return fail(401, 'Unauthorized');
      return ok({ access_token: 'demo-access', refresh_token: 'demo-refresh', expires_in: 3600, display_name: 'Demo customer' });

    case '/auth/sign-out':
      return { success: true, status: 204, demo: true };

    default:
      return fail(404, 'Not Found');
  }
}
