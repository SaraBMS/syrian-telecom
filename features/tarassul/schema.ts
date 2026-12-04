import * as z from 'zod/mini';
import { landline } from '@/lib/validation/schemas';

/** Shared by the form and the Server Action. */
export const portSchema = z.object({ phone: landline });
export type PortQuery = z.output<typeof portSchema>;
export type PortForm = z.input<typeof portSchema>;
