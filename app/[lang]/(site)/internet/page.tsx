import Internet from '@/views/Internet';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/internet', { ar: 'الإنترنت', en: 'Internet' });

export default function Page() {
  return <Internet />;
}
