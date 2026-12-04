import * as z from 'zod/mini';
import { landline } from '@/lib/validation/schemas';
import { complaintServices } from './model';

/** Shared by the form and the Server Action. */
export const complaintSchema = z.object({
  type: z.enum(['complaint', 'fault']),
  service: z.enum(complaintServices, { error: 'service' }),
  phone: landline,
  name: z.string().check(z.trim(), z.minLength(2, 'name'), z.maxLength(120, 'name')),
  contact: z.string().check(z.trim(), z.minLength(6, 'contact'), z.maxLength(40, 'contact')),
  details: z.string().check(z.trim(), z.minLength(10, 'details'), z.maxLength(1500, 'details')),
});
