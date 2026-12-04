/** Pure helpers for backend error bodies (unit-tested in tests/unit). */

/**
 * Error bodies come in several shapes; collapse them to one readable line.
 *   { message, field }                         (proposed contract, docs/INTEGRATIONS.md)
 *   { detail: 'text' }                         (FastAPI HTTPException)
 *   { detail: [{ loc: [...], msg }] }          (FastAPI 422 validation)
 */
export function readError(body: unknown): { message?: string; field?: string } {
  if (!body || typeof body !== 'object') return {};
  const b = body as Record<string, unknown>;
  if (Array.isArray(b.detail)) {
    const first = b.detail[0] as { loc?: unknown[]; msg?: string } | undefined;
    const loc = first?.loc?.filter((x) => x !== 'body');
    return { message: first?.msg, field: loc?.length ? String(loc[loc.length - 1]) : undefined };
  }
  const message = typeof b.message === 'string' ? b.message : typeof b.detail === 'string' ? b.detail : undefined;
  return { message, field: typeof b.field === 'string' ? b.field : undefined };
}
