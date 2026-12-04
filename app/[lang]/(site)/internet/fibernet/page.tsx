import FiberNet from '@/views/FiberNet';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/internet/fibernet', { ar: 'فايبر نت', en: 'FiberNet' });

export default function Page() {
  return <FiberNet />;
}
