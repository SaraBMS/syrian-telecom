'use client';
// GitHub Pages twin of app/actions/billing.ts (see lib/static/actions.ts)
import { runDemo } from '../actions';
import { billSchema } from '@/features/bill/schema';
import { normalizeBill } from '@/features/bill/normalize';

export const inquireBill = (input: unknown) => runDemo(billSchema, '/bills/inquiry', input, normalizeBill);
