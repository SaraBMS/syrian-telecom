import About from '@/views/About';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/about', { ar: 'السورية للاتصالات', en: 'About Syrian Telecom' });

export default function Page() {
  return <About />;
}
