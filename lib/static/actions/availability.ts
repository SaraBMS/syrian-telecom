'use client';
// GitHub Pages twin of app/actions/availability.ts (see lib/static/actions.ts)
import { runDemo } from '../actions';
import { availabilitySchema } from '@/features/availability/schema';
import { normalizeAvailability } from '@/features/availability/normalize';

export const checkAvailability = (input: unknown) => runDemo(availabilitySchema, '/availability', input, normalizeAvailability);
