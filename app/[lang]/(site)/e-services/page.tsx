import EServices from '@/views/EServices';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/e-services', { ar: 'الخدمات الإلكترونية', en: 'E-services' });

export default function Page() {
  return <EServices />;
}
