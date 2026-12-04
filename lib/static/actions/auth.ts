'use client';
// GitHub Pages twin of app/actions/auth.ts (see lib/static/actions.ts).
// No server, so no httpOnly cookies: the demo sign-in lives in this browser tab.
import { runDemo, writeDemoUser } from '../actions';
import type { Result } from '@/lib/result';
import { normalizeSignIn, type SessionUser } from '@/features/account/model';
import { signInSchema } from '@/features/account/schema';

export async function signIn(input: unknown): Promise<Result<SessionUser>> {
  const result = await runDemo(signInSchema, '/auth/sign-in', input, normalizeSignIn);
  if (result.kind !== 'ok') return result;
  writeDemoUser({ displayName: result.data.displayName, demo: true });
  return { kind: 'ok', data: { displayName: result.data.displayName }, demo: true };
}

export async function signOut(): Promise<Result<null>> {
  writeDemoUser(null);
  return { kind: 'ok', data: null };
}
