import { describe, expect, it } from 'vitest';
import { toResult, isDemoResult, errorResult } from '@/lib/result';
import { readError } from '@/lib/apiErrors';
import { allPaths, isKnownPath, NOT_FOUND_PATH } from '@/lib/routes';
import { localePath, stripLocale, isLocale } from '@/i18n/config';
import { invalidFrom } from '@/lib/validation/schemas';
import { trackSchema } from '@/features/track/schema';

const id = (x: unknown) => x as { v: number } | null;

describe('toResult (transport → UI states)', () => {
  it.each([
    [{ success: false, error: 'api_url_not_configured' }, 'not-connected'],
    [{ success: false, status: 401, error: 'Unauthorized' }, 'unauthorized'],
    [{ success: false, status: 404 }, 'not-found'],
    [{ success: false, status: 422, field: 'phone' }, 'invalid'],
    [{ success: false, status: 400 }, 'invalid'],
    [{ success: false, status: 503 }, 'error'],
    [{ success: false, error: 'connection_timeout' }, 'error'],
  ])('%j → %s', (api, kind) => {
    expect(toResult(api, id).kind).toBe(kind);
  });

  it('a 2xx the normaliser cannot read is an error, never a success', () => {
    expect(toResult({ success: true, data: { junk: 1 } }, () => null)).toEqual({ kind: 'error', message: 'unexpected_response' });
  });

  it('carries the demo label through', () => {
    const r = toResult({ success: true, data: { v: 1 }, demo: true }, id);
    expect(r).toEqual({ kind: 'ok', data: { v: 1 }, demo: true });
    expect(isDemoResult(r)).toBe(true);
    expect(isDemoResult(toResult({ success: true, data: { v: 1 } }, id))).toBe(false);
  });

  it('timeouts are flagged', () => {
    expect(toResult({ success: false, error: 'connection_timeout' }, id)).toMatchObject({ timeout: true });
    expect(errorResult(new Error('offline'))).toEqual({ kind: 'error', message: 'offline' });
  });

  it('invalidFrom names the first bad field', () => {
    const r = trackSchema.safeParse({ reference: '' });
    expect(invalidFrom(r.error!)).toEqual({ kind: 'invalid', field: 'reference' });
  });
});

describe('readError (backend error bodies)', () => {
  it('reads FastAPI validation details', () => {
    expect(readError({ detail: [{ loc: ['body', 'phone'], msg: 'bad phone' }] })).toEqual({ message: 'bad phone', field: 'phone' });
  });
  it('reads { message, field } and { detail: string }', () => {
    expect(readError({ message: 'm', field: 'f' })).toEqual({ message: 'm', field: 'f' });
    expect(readError({ detail: 'nope' })).toEqual({ message: 'nope', field: undefined });
    expect(readError('oops')).toEqual({});
  });
});

describe('route registry', () => {
  it('knows every page and nothing else', () => {
    expect(isKnownPath('/')).toBe(true);
    expect(isKnownPath('/support/track')).toBe(true);
    expect(isKnownPath('/support/track/')).toBe(true);
    expect(isKnownPath('/internet/fibernet/vip')).toBe(true);
    expect(isKnownPath(NOT_FOUND_PATH)).toBe(true);
    expect(isKnownPath('/internet/fibernet/unknown')).toBe(false);
    expect(isKnownPath('/admin')).toBe(false);
  });
  it('has no duplicates', () => {
    expect(new Set(allPaths()).size).toBe(allPaths().length);
  });
});

describe('i18n paths', () => {
  it('prefixes and strips the locale', () => {
    expect(localePath('ar', '/')).toBe('/ar');
    expect(localePath('en', 'news')).toBe('/en/news');
    expect(localePath('en', 'tel:199')).toBe('tel:199');
    expect(stripLocale('/en/news/x')).toBe('/news/x');
    expect(stripLocale('/ar')).toBe('/');
    expect(stripLocale('/arabic')).toBe('/arabic');
    expect(isLocale('fr')).toBe(false);
  });
});
