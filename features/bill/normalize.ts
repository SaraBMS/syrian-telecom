import type { Bill, BillStatus } from './types';

/** Contract: { phone, periodLabel, amountSyp, dueDate?, status } — see docs/INTEGRATIONS.md. */
const STATUSES: BillStatus[] = ['paid', 'unpaid', 'partially-paid'];

export function normalizeBill(raw: unknown): Bill | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const amount = typeof r.amountSyp === 'number' ? r.amountSyp : Number(r.amountSyp);
  const status = STATUSES.find((s) => s === r.status);
  if (typeof r.phone !== 'string' || !Number.isFinite(amount) || !status) return null;
  return {
    phone: r.phone,
    periodLabel: typeof r.periodLabel === 'string' ? r.periodLabel : '',
    amountSyp: amount,
    dueDate: typeof r.dueDate === 'string' ? r.dueDate : undefined,
    status,
  };
}
