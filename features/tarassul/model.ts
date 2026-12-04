/** Small feature: types and normaliser together; the zod schema is in ./schema.ts. */
export type PortAvailability = { exchange: string; available: boolean };

/** Contract: { exchange, available } */
export function normalizePort(raw: unknown): PortAvailability | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.available !== 'boolean') return null;
  return { exchange: typeof r.exchange === 'string' ? r.exchange : '', available: r.available };
}
