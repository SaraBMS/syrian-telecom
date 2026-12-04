import type { Metadata } from 'next';
import NotFound from '@/views/NotFound';

/** Target of proxy.ts for unknown URLs (served with status 404). */
export const metadata: Metadata = { title: '404', robots: { index: false, follow: false } };

export default function Page() {
  return <NotFound />;
}
