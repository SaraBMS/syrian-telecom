import * as z from 'zod/mini';
import { landline } from '@/lib/validation/schemas';

/** Shared by the form (zodResolver) and the Server Action (safeParse). */
export const availabilitySchema = z.discriminatedUnion('by', [
  z.object({ by: z.literal('phone'), phone: landline }),
  z.object({
    by: z.literal('area'),
    governorate: z.string().check(z.minLength(1, 'governorate')),
    area: z.string().check(z.trim(), z.minLength(2, 'area'), z.maxLength(120, 'area')),
  }),
]);

export type AvailabilityQuery = z.output<typeof availabilitySchema>;
/** Form values hold every field; the schema keeps only those of the chosen mode. */
export type AvailabilityForm = { by: 'phone' | 'area'; phone: string; governorate: string; area: string };
