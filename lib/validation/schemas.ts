import * as z from 'zod/mini';
import { isValidLandline, normalisePhone } from './phone';
import type { Result } from '@/lib/result';

/**
 * Reusable field schemas. Messages are keys into ./messages.ts.
 * zod/mini: same validation as zod, but tree-shakable (~40 KB less JS on form pages).
 */
export const landline = z.pipe(z.string().check(z.refine(isValidLandline, { error: 'landline' })), z.transform(normalisePhone));

/** Server-side: turn a failed safeParse into an `invalid` Result naming the first bad field. */
export function invalidFrom(error: z.core.$ZodError): Result<never> {
  const issue = error.issues[0];
  return { kind: 'invalid', field: issue?.path[0] != null ? String(issue.path[0]) : undefined };
}
