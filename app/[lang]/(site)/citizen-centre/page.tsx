import CitizenCentre from '@/views/CitizenCentre';
import { citizenCentre } from '@/content/sitemap';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/citizen-centre', citizenCentre.label);

export default function Page() {
  return <CitizenCentre />;
}
