'use client';

import { useMemo, useSyncExternalStore } from 'react';

const noSubscribe = () => () => {};

/** GitHub Pages build: ?query of the current page; null while pre-rendering (there is no URL then). */
export function useQuery(): URLSearchParams | null {
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => null);
  return useMemo(() => (search === null ? null : new URLSearchParams(search)), [search]);
}
