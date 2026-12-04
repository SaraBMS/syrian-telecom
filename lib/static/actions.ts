'use client';

/**
 * GitHub Pages build only (STATIC_EXPORT=1, see next.config.ts).
 *
 * Pages serves finished files and has no server, so Server Actions can't run.
 * next.config.ts swaps each module in app/actions/ for the one in this folder,
 * which runs the same validation, the same demo backend (lib/demo/fixtures.ts)
 * and the same normalisers in the browser. Results carry `demo: true`, so the
 * screens label them exactly as on the server build.
 */
import { demoFetch } from '@/lib/demo/fixtures';
import { toResult, type Result } from '@/lib/result';
import { invalidFrom } from '@/lib/validation/schemas';

type Schema = {
  safeParse: (v: unknown) => { success: true; data: unknown } | { success: false; error: Parameters<typeof invalidFrom>[0] };
};

/** validate → demo backend → normalise, like the server actions do */
export async function runDemo<Raw, T>(schema: Schema, endpoint: string, input: unknown, normalize: (raw: Raw) => T | null): Promise<Result<T>> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return invalidFrom(parsed.error);
  const r = await demoFetch<Raw>(endpoint, parsed.data);
  return toResult(r, normalize);
}

export { readDemoUser, writeDemoUser, SESSION_EVENT, type DemoUser } from './session';
