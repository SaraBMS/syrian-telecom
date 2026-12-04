import { BillFeature } from '@/features/bill';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/e-services/bill', { ar: 'الاستعلام عن الفاتورة', en: 'Check your bill' });

export default function Page() {
  return <BillFeature />;
}
