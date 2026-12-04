import Compare from '@/views/Compare';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/internet/compare', { ar: 'قارن باقات فايبر نت', en: 'Compare FiberNet packages' });

export default function Page() {
  return <Compare />;
}
