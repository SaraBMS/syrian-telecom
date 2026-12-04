import { StaticAccount } from '@/lib/static/StaticAccount';
import { AccountFeature } from '@/features/account';
import { getSessionUser } from '@/lib/server/sessionAuth';
import { staticMeta } from '@/lib/seo';

export const generateMetadata = staticMeta('/account', { ar: 'حسابي', en: 'My account' });

/** Reads the session cookie on the server: no flash of the sign-in form for a signed-in customer. */
export default async function Page({ searchParams }: PageProps<'/[lang]/account'>) {
  if (process.env.STATIC_EXPORT === '1') return <StaticAccount />; // GitHub Pages: demo sign-in lives in the browser
  const [{ next }, user] = await Promise.all([searchParams, getSessionUser()]);
  return <AccountFeature user={user} next={typeof next === 'string' ? next : undefined} />;
}
