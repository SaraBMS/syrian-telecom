import 'server-only';

/**
 * Single source of truth for the Syrian Telecom customer API base URL.
 *
 * Server-only on purpose (no NEXT_PUBLIC_ prefix): the browser talks to our own
 * Server Actions, never to the API directly, so the URL and tokens never reach it.
 * Changing it needs a restart, not a rebuild.
 */
export function getCoreApiBase(): string {
  const raw = process.env.ST_API_BASE_URL || '';
  return raw.trim().replace(/\/+$/, '');
}

export function isApiConfigured(): boolean {
  return getCoreApiBase() !== '';
}

/**
 * Demo mode: answer every call with labelled sample data (lib/demo/fixtures.ts),
 * so each screen can be seen and tested before the real API exists.
 *
 * Can't switch on by accident in production: it needs ST_DEMO_MODE=1 AND
 * either a dev/test server or a design-preview build (NEXT_PUBLIC_PREVIEW=1,
 * which is also noindex and badged). A configured real API always wins.
 */
export function isDemoMode(): boolean {
  if (process.env.ST_DEMO_MODE !== '1' || isApiConfigured()) return false;
  return process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_PREVIEW === '1';
}

/** Per-request timeout for backend calls, in ms. */
export const API_TIMEOUT_MS = Number(process.env.ST_API_TIMEOUT_MS) || 15_000;
