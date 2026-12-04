import Adsl from '@/views/Adsl';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/internet/adsl', { ar: 'تراسل ADSL', en: 'Tarassul ADSL' });

export default function Page() {
  return <Adsl />;
}
