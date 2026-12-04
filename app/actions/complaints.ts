'use server';

import { apiFetch } from '@/lib/apiFetch';
import { toResult, type Result } from '@/lib/result';
import { invalidFrom } from '@/lib/validation/schemas';
import { normalizeReceipt, type ComplaintReceipt } from '@/features/complaint/model';
import { complaintSchema } from '@/features/complaint/schema';
import { normalizeStatus, type RequestStatus } from '@/features/track/model';
import { trackSchema } from '@/features/track/schema';

/** POST /complaints — a fault report or complaint; returns its reference number. */
export async function submitComplaint(input: unknown): Promise<Result<ComplaintReceipt>> {
  const parsed = complaintSchema.safeParse(input);
  if (!parsed.success) return invalidFrom(parsed.error);
  const r = await apiFetch('/complaints', { method: 'POST', json: parsed.data, auth: 'optional' });
  return toResult(r, normalizeReceipt);
}

/** POST /complaints/track — the status timeline of a request. */
export async function trackComplaint(input: unknown): Promise<Result<RequestStatus>> {
  const parsed = trackSchema.safeParse(input);
  if (!parsed.success) return invalidFrom(parsed.error);
  const r = await apiFetch('/complaints/track', { method: 'POST', json: parsed.data });
  return toResult(r, normalizeStatus);
}
