import { defineConfig } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:8000';
const ssrURL = 'http://127.0.0.1:13714';

export default defineConfig({
    testDir: './tests/Browser',
    timeout: 45000,
    use: {
        baseURL,
        browserName: 'chromium',
        channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
        reducedMotion: 'reduce',
        trace: 'retain-on-failure',
    },
    webServer: process.env.PLAYWRIGHT_BASE_URL
        ? undefined
        : [
              {
                  command: 'node bootstrap/ssr/app.js',
                  url: ssrURL + '/health',
                  env: { NODE_ENV: 'production' },
                  reuseExistingServer: !process.env.CI,
              },
              {
                  command: 'php artisan serve --host=127.0.0.1 --port=8000 --no-reload',
                  url: baseURL + '/up',
                  env: {
                      INERTIA_SSR_ENABLED: 'true',
                      INERTIA_SSR_URL: ssrURL,
                      INERTIA_SSR_THROW_ON_ERROR: 'true',
                  },
                  reuseExistingServer: !process.env.CI,
              },
          ],
});
