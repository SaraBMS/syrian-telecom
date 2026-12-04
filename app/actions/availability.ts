'use server';

import { apiFetch } from '@/lib/apiFetch';
import { toResult, type Result } from '@/lib/result';
import { invalidFrom } from '@/lib/validation/schemas';
import { availabilitySchema } from '@/features/availability/schema';
import { normalizeAvailability } from '@/features/availability/normalize';
import type { Availability } from '@/features/availability/types';

/** POST /availability — by landline number or by governorate + area. */
export async function checkAvailability(input: unknown): Promise<Result<Availability>> {
  const parsed = availabilitySchema.safeParse(input);
  if (!parsed.success) return invalidFrom(parsed.error);
  const r = await apiFetch('/availability', { method: 'POST', json: parsed.data });
  return toResult(r, normalizeAvailability);
}
