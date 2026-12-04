import type { NextConfig } from 'next';

const prod = process.env.NODE_ENV === 'production';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ...(prod ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
];

const nextConfig: NextConfig = {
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
