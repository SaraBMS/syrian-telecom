'use client';

import type { FieldValues, Resolver } from 'react-hook-form';

/** Loads a zod (or zod/mini) schema. */
type Load = () => Promise<unknown>;

/**
 * react-hook-form resolver that loads the zod schema (and zod itself) only when
 * the form first needs it, keeping validation code out of the page's initial JS.
 * The schema is the same one the Server Action re-validates with.
 *
 *   const resolver = lazyZodResolver<Form, unknown, Output>(() => import('./schema').then((m) => m.schema));
 *   <form onFocus={resolver.preload}>   // fetch while the customer types, so submit never waits
 */
export function lazyZodResolver<F extends FieldValues, C, O>(load: Load) {
  let ready: Promise<Resolver<F, C, O>> | null = null;
  const preload = () =>
    (ready ??= Promise.all([load(), import('@hookform/resolvers/zod')]).then(
      ([schema, { zodResolver }]) => zodResolver(schema as Parameters<typeof zodResolver>[0]) as unknown as Resolver<F, C, O>,
    ));
  const resolver: Resolver<F, C, O> = async (values, context, options) => (await preload())(values, context, options);
  return Object.assign(resolver, { preload: () => void preload() });
}
