import SectionPage from '@/views/SectionPage';
import { pendingPages } from '@/content/sitemap';
import { staticMeta } from '@/lib/seo';

const entry = pendingPages.find((p) => p.path === 'it-services')!;
export const generateMetadata = staticMeta('/it-services', entry.label);

export default function Page() {
  return <SectionPage path="it-services" />;
}
