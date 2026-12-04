import { ComplaintFeature } from '@/features/complaint';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/support/complaint', { ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' });

export default function Page() {
  return <ComplaintFeature />;
}
