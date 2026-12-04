'use client';

// GitHub Pages build only: reads ?ref in the browser (a pre-built page has no server to read it).
import { TrackFeature } from '@/features/track';
import { useQuery } from './useQuery';

export function StaticTrack() {
  const ref = useQuery()?.get('ref') ?? undefined;
  return <TrackFeature key={ref ?? ''} initialRef={ref} />;
}
