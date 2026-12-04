import { TrackFeature } from '@/features/track';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/support/track', { ar: 'تابع طلبك', en: 'Track a request' });

/** ?ref=… opens the status straight away (links from the complaint receipt). */
export default async function Page({ searchParams }: PageProps<'/[lang]/support/track'>) {
  const { ref } = await searchParams;
  return <TrackFeature initialRef={typeof ref === 'string' ? ref : undefined} />;
}
