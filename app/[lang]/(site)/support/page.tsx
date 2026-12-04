import Support from '@/views/Support';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/support', { ar: 'الدعم', en: 'Support' });

export default function Page() {
  return <Support />;
}
