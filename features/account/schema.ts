import * as z from 'zod/mini';

/** Shared by the form and the Server Action. */
export const signInSchema = z.object({
  username: z.string().check(z.trim(), z.minLength(1, 'username'), z.maxLength(120, 'username')),
  password: z.string().check(z.minLength(1, 'password'), z.maxLength(256, 'password')),
});
export type SignInInput = z.output<typeof signInSchema>;
