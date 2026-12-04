import * as z from 'zod/mini';

/** Shared by the form and the Server Action. */
export const trackSchema = z.object({ reference: z.string().check(z.trim(), z.minLength(4, 'reference'), z.maxLength(64, 'reference')) });
export type TrackQuery = z.output<typeof trackSchema>;
