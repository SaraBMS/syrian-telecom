import NotFound from '@/views/NotFound';

/** Safety net: proxy.ts already rewrites unknown paths to /page-not-found with a 404 status. */
export default function CatchAll() {
  return <NotFound />;
}

/**
 * On the server nothing is pre-built (unknown paths render on demand). The
 * GitHub Pages export needs at least one file, so it gets /ar/404/ and
 * /en/404/; real unknown paths there are answered by 404.html.
 */
export function generateStaticParams() {
  return process.env.STATIC_EXPORT === '1' ? [{ rest: ['404'] }] : [];
}
