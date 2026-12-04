import FixedLine from '@/views/FixedLine';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/fixed-line', { ar: 'الهاتف الثابت', en: 'Landline' });

export default function Page() {
  return <FixedLine />;
}
