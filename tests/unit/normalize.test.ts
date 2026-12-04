import { describe, expect, it } from 'vitest';
import { normalizeAvailability } from '@/features/availability/normalize';
import { normalizeBill } from '@/features/bill/normalize';
import { normalizePort } from '@/features/tarassul/model';
import { normalizeReceipt } from '@/features/complaint/model';
import { normalizeStatus } from '@/features/track/model';
import { normalizeSignIn } from '@/features/account/model';

/** Normalisers are the only code that knows the backend's JSON: they must never invent data. */
describe('normalisers', () => {
  it('availability drops unknown services and bad tiers', () => {
    expect(
      normalizeAvailability({
        services: [{ id: 'fibernet', available: true, tiers: ['vip', 3] }, { id: 'satellite', available: true }, { id: 'adsl' }],
        alternative: { id: 'adsl', note: 5 },
      }),
    ).toEqual({ services: [{ id: 'fibernet', available: true, tiers: ['vip'] }], alternative: { id: 'adsl', note: undefined } });
  });

  it.each([null, 'text', {}, { services: 'x' }])('availability rejects %j', (raw) => {
    expect(normalizeAvailability(raw)).toBeNull();
  });

  it('bill accepts a numeric string amount but rejects unknown statuses', () => {
    expect(normalizeBill({ phone: '011', periodLabel: '11/2026', amountSyp: '1500', status: 'unpaid' })).toMatchObject({ amountSyp: 1500, status: 'unpaid' });
    expect(normalizeBill({ phone: '011', amountSyp: 1, status: 'overdue' })).toBeNull();
    expect(normalizeBill({ phone: '011', amountSyp: 'abc', status: 'paid' })).toBeNull();
  });

  it('port needs a boolean', () => {
    expect(normalizePort({ exchange: 'Mazzeh', available: true })).toEqual({ exchange: 'Mazzeh', available: true });
    expect(normalizePort({ exchange: 'Mazzeh', available: 'yes' })).toBeNull();
  });

  it('a receipt without a reference is not a receipt', () => {
    expect(normalizeReceipt({ createdAt: 'x' })).toBeNull();
    expect(normalizeReceipt({ reference: 12345 })).toEqual({ reference: '12345', createdAt: '' });
  });

  it('track keeps known stages only', () => {
    expect(normalizeStatus({ reference: 'R1', timeline: [{ status: 'received', at: 'a' }, { status: 'teleported', at: 'b' }] })).toEqual({
      reference: 'R1',
      timeline: [{ status: 'received', at: 'a', note: undefined }],
    });
  });

  it('sign-in requires an access token', () => {
    expect(normalizeSignIn({ display_name: 'x' })).toBeNull();
    expect(normalizeSignIn({ access_token: 't', expires_in: 60, displayName: 'Sara' })).toMatchObject({ tokens: { access_token: 't', expires_in: 60 }, displayName: 'Sara' });
  });
});
