'use server';

import { apiFetch } from '@/lib/apiFetch';
import { toResult, type Result } from '@/lib/result';
import { invalidFrom } from '@/lib/validation/schemas';
import { normalizePort, type PortAvailability } from '@/features/tarassul/model';
import { portSchema } from '@/features/tarassul/schema';

/** POST /tarassul/ports — is there a free ADSL port at the line's exchange? */
export async function checkTarassulPort(input: unknown): Promise<Result<PortAvailability>> {
  const parsed = portSchema.safeParse(input);
  if (!parsed.success) return invalidFrom(parsed.error);
  const r = await apiFetch('/tarassul/ports', { method: 'POST', json: parsed.data });
  return toResult(r, normalizePort);
}
