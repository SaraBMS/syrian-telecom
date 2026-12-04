import Numbers from '@/views/Numbers';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/support/numbers', { ar: 'أرقام تهمك', en: 'Important numbers' });

export default function Page() {
  return <Numbers />;
}
