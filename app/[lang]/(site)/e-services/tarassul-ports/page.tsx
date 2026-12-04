import { TarassulFeature } from '@/features/tarassul';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/e-services/tarassul-ports', { ar: 'توفر بوابات تراسل', en: 'Tarassul port availability' });

export default function Page() {
  return <TarassulFeature />;
}
