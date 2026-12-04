import Business from '@/views/Business';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/business', { ar: 'أعمال', en: 'Business' });

export default function Page() {
  return <Business />;
}
