'use client';
// GitHub Pages twin of app/actions/tarassul.ts (see lib/static/actions.ts)
import { runDemo } from '../actions';
import { normalizePort } from '@/features/tarassul/model';
import { portSchema } from '@/features/tarassul/schema';

export const checkTarassulPort = (input: unknown) => runDemo(portSchema, '/tarassul/ports', input, normalizePort);
