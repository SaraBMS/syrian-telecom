import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * BASE: the path the site is served from. '/' locally; the GitHub Pages
 * workflow sets it to '/<repo-name>/'.
 * PREVIEW=1: a public design preview. Search engines are told not to index it,
 * and a small "Design preview" badge is shown (see Layout).
 */
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  base: process.env.BASE || '/',
  define: {
    'import.meta.env.VITE_PREVIEW': JSON.stringify(preview ? '1' : ''),
  },
  plugins: [
    react(),
    {
      name: 'preview-noindex',
      transformIndexHtml: (html) => (preview ? html.replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>') : html),
    },
  ],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
});
