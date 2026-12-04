import type { NextConfig } from 'next';

const prod = process.env.NODE_ENV === 'production';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ...(prod ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
];

/**
 * STATIC_EXPORT=1 builds the GitHub Pages version (https://sarabms.github.io/syrian-telecom/):
 * plain files in out/, served under /syrian-telecom, with the forms answered
 * in the browser by the demo backend (app/actions/* → lib/static/actions/*).
 * Without it, this is the normal Node/Docker build.
 */
const STATIC = process.env.STATIC_EXPORT === '1';
const PAGES_BASE = process.env.PAGES_BASE_PATH ?? '/syrian-telecom';
const ACTIONS = ['auth', 'availability', 'billing', 'complaints', 'tarassul'];

const staticConfig: NextConfig = {
  output: 'export',
  basePath: PAGES_BASE,
  trailingSlash: true, // /ar → /ar/index.html, which GitHub Pages serves for /ar
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: PAGES_BASE },
  turbopack: {
    resolveAlias: Object.fromEntries(ACTIONS.map((a) => [`@/app/actions/${a}`, `./lib/static/actions/${a}.ts`])),
  },
};

const nextConfig: NextConfig = STATIC ? { reactStrictMode: true, poweredByHeader: false, ...staticConfig } : {
  reactStrictMode: true,
  typedRoutes: false, // locale-prefixed paths are built at runtime (localePath), so typed routes add noise here
  compress: true,
  poweredByHeader: false,
  // Small self-contained server for the Docker image (see Dockerfile).
  output: 'standalone',
  images: {
    // official news posts are served from the company CDN
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.syriantelecom.com.sy' }],
  },
  experimental: {
    optimizePackageImports: ['framer-motion', '@tanstack/react-query'],
  },
  async headers() {
    // /_next/static is already served `immutable` by Next itself.
    return [
      { source: '/(.*)', headers: securityHeaders },
    ];
  },
};

export default nextConfig;
