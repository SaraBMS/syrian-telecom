import type { T } from '@/i18n/config';

export const stageIds = ['received', 'assigned', 'in-progress', 'resolved', 'closed'] as const;
export type StageId = (typeof stageIds)[number];

export const stages: { id: StageId; title: T }[] = [
  { id: 'received', title: { ar: 'تم الاستلام', en: 'Received' } },
  { id: 'assigned', title: { ar: 'أُحيل إلى الفريق المختص', en: 'Assigned to a team' } },
  { id: 'in-progress', title: { ar: 'قيد المعالجة', en: 'Being worked on' } },
  { id: 'resolved', title: { ar: 'تمت المعالجة', en: 'Resolved' } },
  { id: 'closed', title: { ar: 'مغلق', en: 'Closed' } },
];

export type RequestStatus = {
  reference: string;
  timeline: { status: StageId; at: string; note?: string }[];
};

/** Contract: { reference, timeline: [{ status, at, note? }] } — unknown stages are dropped. */
export function normalizeStatus(raw: unknown): RequestStatus | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.timeline)) return null;
  const timeline = r.timeline.flatMap((e) => {
    const o = (e ?? {}) as Record<string, unknown>;
    const status = stageIds.find((s) => s === o.status);
    if (!status) return [];
    return [{ status, at: typeof o.at === 'string' ? o.at : '', note: typeof o.note === 'string' ? o.note : undefined }];
  });
  return { reference: String(r.reference ?? ''), timeline };
}
