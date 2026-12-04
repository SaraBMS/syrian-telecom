'use server';

import { apiFetch } from '@/lib/apiFetch';
import { toResult, type Result } from '@/lib/result';
import { invalidFrom } from '@/lib/validation/schemas';
import { billSchema } from '@/features/bill/schema';
import { normalizeBill } from '@/features/bill/normalize';
import type { Bill } from '@/features/bill/types';

/** POST /bills/inquiry — the current bill of a landline. */
export async function inquireBill(input: unknown): Promise<Result<Bill>> {
  const parsed = billSchema.safeParse(input);
  if (!parsed.success) return invalidFrom(parsed.error);
  // 'optional': a signed-in customer's token is forwarded if present
  const r = await apiFetch('/bills/inquiry', { method: 'POST', json: parsed.data, auth: 'optional' });
  return toResult(r, normalizeBill);
}
