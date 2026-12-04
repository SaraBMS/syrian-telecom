import Home from '@/views/home';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/', { ar: 'الإنترنت والهاتف الثابت', en: 'Internet and landline' });

export default function Page() {
  return <Home />;
}
