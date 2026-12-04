// After `next build` with STATIC_EXPORT=1: finish out/ for GitHub Pages.
//  - index.html  → sends / to /ar/ (or /en/ for English browsers), like proxy.ts does on the server
//  - 404.html    → the site's own "page not found" screen for unknown paths
//  - .nojekyll   → serve folders that start with "_" (Next puts its files in _next/)
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'out';
const base = process.env.PAGES_BASE_PATH ?? '/syrian-telecom';

const notFound = join(out, 'ar', 'page-not-found', 'index.html');
if (!existsSync(notFound)) throw new Error(`missing ${notFound}: run the static build first`);
copyFileSync(notFound, join(out, '404.html'));

writeFileSync(
  join(out, 'index.html'),
  `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>السورية للاتصالات · Syrian Telecom</title>
<meta http-equiv="refresh" content="0; url=${base}/ar/">
<script>
  var en = (navigator.language || '').slice(0, 2).toLowerCase() === 'en';
  location.replace('${base}/' + (en ? 'en' : 'ar') + '/' + location.search + location.hash);
</script>
</head>
<body><a href="${base}/ar/">السورية للاتصالات</a> · <a href="${base}/en/">Syrian Telecom</a></body>
</html>
`,
);

writeFileSync(join(out, '.nojekyll'), '');
console.log('GitHub Pages files ready in out/ (index.html, 404.html, .nojekyll)');
