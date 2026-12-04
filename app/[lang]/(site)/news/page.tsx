import News from '@/views/News';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/news', { ar: 'جديدنا', en: 'News' });

export default function Page() {
  return <News />;
}
