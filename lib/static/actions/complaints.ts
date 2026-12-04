'use client';
// GitHub Pages twin of app/actions/complaints.ts (see lib/static/actions.ts)
import { runDemo } from '../actions';
import { normalizeReceipt } from '@/features/complaint/model';
import { complaintSchema } from '@/features/complaint/schema';
import { normalizeStatus } from '@/features/track/model';
import { trackSchema } from '@/features/track/schema';

export const submitComplaint = (input: unknown) => runDemo(complaintSchema, '/complaints', input, normalizeReceipt);
export const trackComplaint = (input: unknown) => runDemo(trackSchema, '/complaints/track', input, normalizeStatus);
