import NotFound from '@/views/NotFound';

/** Safety net: proxy.ts already rewrites unknown paths to /page-not-found with a 404 status. */
export default function CatchAll() {
  return <NotFound />;
}
