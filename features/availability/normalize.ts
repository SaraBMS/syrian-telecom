import type { Availability, InternetService, ServiceAvailability } from './types';

/**
 * Raw API JSON → domain type. Defensive: unknown services are dropped, nothing
 * is invented. Returns null when the payload is unusable (→ `error` result).
 *
 * Proposed contract (docs/INTEGRATIONS.md):
 *   { services: [{ id, available, tiers? }], alternative?: { id, note? } }
 */
const isService = (v: unknown): v is InternetService => v === 'fibernet' || v === 'adsl';

export function normalizeAvailability(raw: unknown): Availability | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.services)) return null;

  const services: ServiceAvailability[] = r.services.flatMap((s) => {
    const o = (s ?? {}) as Record<string, unknown>;
    if (!isService(o.id) || typeof o.available !== 'boolean') return [];
    const tiers = Array.isArray(o.tiers) ? o.tiers.filter((t): t is string => typeof t === 'string') : [];
    return [{ id: o.id, available: o.available, tiers }];
  });

  const alt = r.alternative as Record<string, unknown> | undefined;
  const alternative =
    alt && isService(alt.id) ? { id: alt.id, note: typeof alt.note === 'string' ? alt.note : undefined } : undefined;

  return { services, alternative };
}
