import Faq from '@/views/Faq';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/support/faq', { ar: 'أسئلة شائعة', en: 'Common questions' });

export default function Page() {
  return <Faq />;
}
