'use server';

import { apiFetch } from '@/lib/apiFetch';
import { toResult, type Result } from '@/lib/result';
import { invalidFrom } from '@/lib/validation/schemas';
import { clearSession, setSessionCookies } from '@/lib/server/sessionAuth';
import { normalizeSignIn, type SessionUser } from '@/features/account/model';
import { signInSchema } from '@/features/account/schema';

/**
 * POST /auth/sign-in. Tokens are stored as httpOnly cookies on THIS server and
 * never returned to the browser — the client only learns the display name.
 */
export async function signIn(input: unknown): Promise<Result<SessionUser>> {
  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) return invalidFrom(parsed.error);

  const r = await apiFetch('/auth/sign-in', { method: 'POST', json: parsed.data });
  const result = toResult(r, normalizeSignIn);
  if (result.kind !== 'ok') return result;

  await setSessionCookies(result.data.tokens, result.data.displayName);
  return { kind: 'ok', data: { displayName: result.data.displayName }, demo: result.demo };
}

/** Tell the backend (best effort), then always clear the local session. */
export async function signOut(): Promise<Result<null>> {
  await apiFetch('/auth/sign-out', { method: 'POST', auth: 'required' });
  await clearSession();
  return { kind: 'ok', data: null };
}
