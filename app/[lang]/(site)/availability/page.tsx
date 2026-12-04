import { AvailabilityFeature } from '@/features/availability';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/availability', { ar: 'تحقق من التوفر', en: 'Check availability' });

/** ?phone=… (from the homepage coverage check) runs the check on arrival; ?by=area opens the area form. */
export default async function Page({ searchParams }: PageProps<'/[lang]/availability'>) {
  const sp = await searchParams;
  const phone = typeof sp.phone === 'string' ? sp.phone : undefined;
  return <AvailabilityFeature initialPhone={phone} initialBy={sp.by === 'area' ? 'area' : 'phone'} />;
}
