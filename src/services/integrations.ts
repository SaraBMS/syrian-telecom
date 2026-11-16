/**
 * Integration boundary for every customer transaction on the site.
 *
 * No Syrian Telecom backend API was provided with this project, so each call
 * below goes to `${VITE_ST_API_BASE}/<path>` ONLY when that env var is set.
 * Without it, calls resolve to { kind: 'not-connected' } and the UI tells the
 * customer which offline channel to use instead. Nothing here ever fakes success.
 *
 * The request/response shapes are proposals for the backend team — see
 * INTEGRATIONS.md. Change them here; the UI only depends on `Result<T>`.
 */

export type Result<T> =
  | { kind: 'ok'; data: T }
  | { kind: 'not-found'; message?: string }
  | { kind: 'invalid'; field?: string; message?: string }
  | { kind: 'not-connected' }
  | { kind: 'error'; message?: string };

const API_BASE: string | undefined = import.meta.env.VITE_ST_API_BASE || undefined;

export const isConnected = Boolean(API_BASE);

async function call<T>(path: string, body: unknown, signal?: AbortSignal): Promise<Result<T>> {
  if (!API_BASE) return { kind: 'not-connected' };
  try {
    const res = await fetch(`${API_BASE.replace(/\/$/, '')}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body),
      signal,
    });
    if (res.status === 404) return { kind: 'not-found' };
    if (res.status === 422 || res.status === 400) {
      const j = await res.json().catch(() => ({}));
      return { kind: 'invalid', field: j.field, message: j.message };
    }
    if (!res.ok) return { kind: 'error', message: `HTTP ${res.status}` };
    return { kind: 'ok', data: (await res.json()) as T };
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e;
    return { kind: 'error', message: (e as Error).message };
  }
}

/* ---------- Availability ---------- */
export type AvailabilityQuery =
  | { by: 'phone'; phone: string }
  | { by: 'area'; governorate: string; area: string };
export type AvailabilityResult = {
  services: { id: 'fibernet' | 'adsl'; available: boolean; tiers?: string[] }[];
  /** Closest alternative when the requested service is unavailable (PDF 2 recommendation). */
  alternative?: { id: 'fibernet' | 'adsl'; note?: string };
};
export const checkAvailability = (q: AvailabilityQuery, signal?: AbortSignal) =>
  call<AvailabilityResult>('/availability', q, signal);

/* ---------- Billing ---------- */
export type BillResult = {
  phone: string;
  periodLabel: string;
  amountSyp: number;
  dueDate?: string;
  status: 'paid' | 'unpaid' | 'partially-paid';
};
export const inquireBill = (phone: string, signal?: AbortSignal) => call<BillResult>('/bills/inquiry', { phone }, signal);

/* ---------- Tarassul ADSL port availability ---------- */
export type PortResult = { exchange: string; available: boolean };
export const checkTarassulPort = (phone: string, signal?: AbortSignal) =>
  call<PortResult>('/tarassul/ports', { phone }, signal);

/* ---------- Complaints & faults ---------- */
export type ComplaintInput = {
  type: 'complaint' | 'fault';
  service: 'landline' | 'adsl' | 'fibernet' | 'billing' | 'other';
  phone: string;
  name: string;
  contact: string;
  details: string;
};
export type ComplaintReceipt = { reference: string; createdAt: string };
export const submitComplaint = (input: ComplaintInput, signal?: AbortSignal) =>
  call<ComplaintReceipt>('/complaints', input, signal);

export type ComplaintStatus = {
  reference: string;
  timeline: { status: 'received' | 'assigned' | 'in-progress' | 'resolved' | 'closed'; at: string; note?: string }[];
};
export const trackComplaint = (reference: string, signal?: AbortSignal) =>
  call<ComplaintStatus>('/complaints/track', { reference }, signal);

/* ---------- Account ---------- */
export const signIn = (username: string, password: string, signal?: AbortSignal) =>
  call<{ displayName: string }>('/auth/sign-in', { username, password }, signal);

/* ---------- Shared validation ---------- */
/** Syrian landline incl. area code, e.g. 011 1234567 → 9–10 digits starting with 0. */
export function normalisePhone(raw: string) {
  const ascii = raw.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^\d]/g, '');
  return ascii;
}
export function isValidLandline(raw: string) {
  const d = normalisePhone(raw);
  return /^0\d{8,9}$/.test(d);
}
