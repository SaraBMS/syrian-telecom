'use client';

// GitHub Pages build only: reads ?phone / ?by in the browser.
import { AvailabilityFeature } from '@/features/availability';
import { useQuery } from './useQuery';

export function StaticAvailability() {
  const q = useQuery();
  const phone = q?.get('phone') ?? undefined;
  const by = q?.get('by') === 'area' ? 'area' : 'phone';
  return <AvailabilityFeature key={`${phone ?? ''}:${by}`} initialPhone={phone} initialBy={by} />;
}
