export type SessionUser = { displayName: string; demo?: boolean };

/** Contract: { access_token, refresh_token?, expires_in?, display_name? } */
export function normalizeSignIn(raw: unknown) {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.access_token !== 'string') return null;
  return {
    tokens: {
      access_token: r.access_token,
      refresh_token: typeof r.refresh_token === 'string' ? r.refresh_token : undefined,
      expires_in: typeof r.expires_in === 'number' ? r.expires_in : undefined,
    },
    displayName: typeof r.display_name === 'string' ? r.display_name : typeof r.displayName === 'string' ? r.displayName : '',
  };
}

/** Only follow ?next= inside this site, never to another origin. */
export function safeNext(next: string | undefined | null) {
  return next && /^\/(ar|en)(\/|$)/.test(next) && !next.startsWith('//') ? next : null;
}
