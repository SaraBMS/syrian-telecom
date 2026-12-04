import type { ReactNode } from 'react';

/**
 * Route group for every page (adds nothing to the URL). It exists so that
 * not-found.tsx and error.tsx sit *below* the root layout (app/[lang]/layout.tsx):
 * boundaries at the root-layout level don't catch their own children in Next.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return children;
}
