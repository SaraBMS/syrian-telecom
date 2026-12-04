import type * as z from 'zod/mini';
import type { complaintSchema } from './schema';
import type { T } from '@/i18n/config';

export const complaintServices = ['landline', 'adsl', 'fibernet', 'billing', 'other'] as const;
export type ComplaintService = (typeof complaintServices)[number];

export const serviceLabels: Record<ComplaintService, T> = {
  landline: { ar: 'الهاتف الثابت', en: 'Landline' },
  adsl: { ar: 'تراسل ADSL', en: 'Tarassul ADSL' },
  fibernet: { ar: 'فايبر نت', en: 'FiberNet' },
  billing: { ar: 'الفاتورة', en: 'Billing' },
  other: { ar: 'أخرى', en: 'Something else' },
};

export type ComplaintInput = z.output<typeof complaintSchema>;
/** Form values: `service` starts empty until the customer chooses. */
export type ComplaintForm = Omit<z.input<typeof complaintSchema>, 'service'> & { service: ComplaintService | '' };
export const emptyComplaint: ComplaintForm = { type: 'fault', service: '', phone: '', name: '', contact: '', details: '' };

export type ComplaintReceipt = { reference: string; createdAt: string };

/** Contract: { reference, createdAt } */
export function normalizeReceipt(raw: unknown): ComplaintReceipt | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const reference = typeof r.reference === 'string' || typeof r.reference === 'number' ? String(r.reference) : '';
  if (!reference) return null; // a "success" without a reference is not a receipt
  return { reference, createdAt: typeof r.createdAt === 'string' ? r.createdAt : '' };
}
