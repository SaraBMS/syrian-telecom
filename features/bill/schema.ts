import * as z from 'zod/mini';
import { landline } from '@/lib/validation/schemas';

export const billSchema = z.object({ phone: landline });
export type BillQuery = z.output<typeof billSchema>;
export type BillForm = z.input<typeof billSchema>;
