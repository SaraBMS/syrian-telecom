import Centers from '@/views/Centers';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/support/centers', { ar: 'مراكز خدمات الزبائن', en: 'Customer service centres' });

export default function Page() {
  return <Centers />;
}
