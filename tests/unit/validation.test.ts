import { describe, expect, it } from 'vitest';
import { isValidLandline, normalisePhone } from '@/lib/validation/phone';
import { messageFor, validationMessages } from '@/lib/validation/messages';
import { availabilitySchema } from '@/features/availability/schema';
import { complaintSchema } from '@/features/complaint/schema';
import { trackSchema } from '@/features/track/schema';
import { signInSchema } from '@/features/account/schema';
import { safeNext } from '@/features/account/model';
import { billSchema } from '@/features/bill/schema';

describe('phone', () => {
  it('normalises spaces, dashes and Arabic-Indic digits', () => {
    expect(normalisePhone('011 123-4567')).toBe('0111234567');
    expect(normalisePhone('٠١١ ١٢٣٤٥٦٧')).toBe('0111234567');
    expect(normalisePhone('۰۱۱۱۲۳۴۵۶۷')).toBe('0111234567');
  });

  it.each([
    ['011 1234567', true],
    ['021 123456', true], // 0 + 8 digits
    ['٠١١١٢٣٤٥٦٧', true],
    ['1111234567', false], // must start with 0
    ['011 12', false],
    ['011 123456789', false], // too long
    ['', false],
  ])('isValidLandline(%j) → %s', (input, expected) => {
    expect(isValidLandline(input)).toBe(expected);
  });
});

describe('schemas (shared by browser and Server Actions)', () => {
  it('availability by phone sends the normalised number only', () => {
    const r = availabilitySchema.safeParse({ by: 'phone', phone: '٠١١ ١٢٣٤٥٦٧', governorate: 'x', area: 'y' });
    expect(r.success && r.data).toEqual({ by: 'phone', phone: '0111234567' });
  });

  it('availability by area needs a governorate and an area', () => {
    const r = availabilitySchema.safeParse({ by: 'area', governorate: '', area: 'a' });
    expect(r.success).toBe(false);
    const fields = r.error!.issues.map((i) => [i.path[0], i.message]);
    expect(fields).toEqual(expect.arrayContaining([['governorate', 'governorate'], ['area', 'area']]));
  });

  it('complaint reports every bad field with a translatable key', () => {
    const r = complaintSchema.safeParse({ type: 'fault', service: '', phone: '1', name: 'a', contact: '1', details: 'short' });
    expect(r.success).toBe(false);
    for (const issue of r.error!.issues) expect(messageFor(issue.message)).toBeDefined();
    expect(r.error!.issues.map((i) => i.path[0]).sort()).toEqual(['contact', 'details', 'name', 'phone', 'service']);
  });

  it('complaint trims text and accepts a valid report', () => {
    const r = complaintSchema.safeParse({ type: 'complaint', service: 'billing', phone: '011 1234567', name: '  Sara ', contact: '0991234567', details: '  The bill is wrong this month  ' });
    expect(r.success && r.data.name).toBe('Sara');
    expect(r.success && r.data.details).toBe('The bill is wrong this month');
  });

  it('rejects oversize input on the server side too', () => {
    expect(complaintSchema.safeParse({ type: 'fault', service: 'adsl', phone: '0111234567', name: 'Sara', contact: '0991234567', details: 'x'.repeat(1501) }).success).toBe(false);
    expect(trackSchema.safeParse({ reference: 'abc' }).success).toBe(false);
    expect(signInSchema.safeParse({ username: '', password: '' }).success).toBe(false);
    expect(billSchema.safeParse({ phone: '123' }).success).toBe(false);
  });

  it('every message key exists in both languages', () => {
    for (const t of Object.values(validationMessages)) {
      expect(t.ar.length).toBeGreaterThan(0);
      expect(t.en.length).toBeGreaterThan(0);
    }
  });
});

describe('safeNext (open-redirect guard)', () => {
  it.each([
    ['/ar/account/services', '/ar/account/services'],
    ['/en', '/en'],
    ['https://evil.example', null],
    ['//evil.example', null],
    ['/xx/page', null],
    [null, null],
  ])('%j → %j', (input, expected) => {
    expect(safeNext(input)).toBe(expected);
  });
});
