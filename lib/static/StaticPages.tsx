'use client';

/**
 * GitHub Pages build only: these pages read ?query and the demo sign-in in the
 * browser, because a pre-built page can't read them on a server.
 */
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { TrackFeature } from '@/features/track';
import { AvailabilityFeature } from '@/features/availability';
import { AccountFeature } from '@/features/account';
import { readDemoUser, SESSION_EVENT, type DemoUser } from './actions';

const noSubscribe = () => () => {};

/** ?query of the current page; null while pre-rendering (there is no URL then). */
function useQuery(): URLSearchParams | null {
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => null);
  return useMemo(() => (search === null ? null : new URLSearchParams(search)), [search]);
}

export function StaticTrack() {
  const q = useQuery();
  const ref = q?.get('ref') ?? undefined;
  return <TrackFeature key={ref ?? ''} initialRef={ref} />;
}

export function StaticAvailability() {
  const q = useQuery();
  const phone = q?.get('phone') ?? undefined;
  const by = q?.get('by') === 'area' ? 'area' : 'phone';
  return <AvailabilityFeature key={`${phone ?? ''}:${by}`} initialPhone={phone} initialBy={by} />;
}

export function StaticAccount() {
  const q = useQuery();
  const [user, setUser] = useState<DemoUser | null>(null);
  useEffect(() => {
    const sync = () => setUser(readDemoUser());
    sync();
    window.addEventListener(SESSION_EVENT, sync);
    return () => window.removeEventListener(SESSION_EVENT, sync);
  }, []);
  return <AccountFeature user={user} next={q?.get('next') ?? undefined} />;
}
