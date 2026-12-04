import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests: every screen in a real browser, against a PRODUCTION build
 * in demo mode (sample data, see lib/demo/fixtures.ts), on desktop and mobile.
 *
 *   npm run test:e2e              build + start + test
 *   E2E_BASE_URL=… npm run test:e2e   test an already running server instead
 */
const PORT = 3200;
const external = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  timeout: 30_000,
  use: {
    baseURL: external ?? `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    // Local override when the bundled browser isn't downloaded yet: PW_CHROMIUM_PATH=/path/to/chrome
    launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
    screenshot: 'only-on-failure',
  },
  projects: [
    // channel 'chromium': the full browser in headless mode (closer to real Chrome than the headless shell)
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chromium' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chromium' } },
  ],
  webServer: external
    ? undefined
    : {
        command: `npm run build && npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}/ar`,
        timeout: 240_000,
        reuseExistingServer: !process.env.CI,
        // a preview build may use demo mode; it is also noindex and badged
        env: { NEXT_PUBLIC_PREVIEW: '1', ST_DEMO_MODE: '1', ST_API_BASE_URL: '', NEXT_TELEMETRY_DISABLED: '1' },
      },
});
