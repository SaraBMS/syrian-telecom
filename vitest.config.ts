import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

/**
 * Unit tests: pure logic (validation, normalisers, Result mapping, API layer,
 * session refresh). Fast, no browser. Screens are covered by Playwright (tests/e2e).
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./', import.meta.url)),
      // `import 'server-only'` throws outside a React Server environment
      'server-only': fileURLToPath(new URL('./tests/stubs/empty.ts', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
    env: { NODE_ENV: 'test' },
    restoreMocks: true,
  },
});
