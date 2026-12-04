'use client';

// GitHub Pages build only: the demo sign-in lives in this browser tab (lib/static/session.ts).
import { useEffect, useState } from 'react';
import { AccountFeature } from '@/features/account';
import { readDemoUser, SESSION_EVENT, type DemoUser } from './session';
import { useQuery } from './useQuery';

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
