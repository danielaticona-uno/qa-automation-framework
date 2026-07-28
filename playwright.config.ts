import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

/**
 * WHY ONE CONFIG FILE WITH MULTIPLE "projects" (not two separate config files):
 * - Playwright's `projects` feature lets UI and API tests share one reporter
 *   setup and one CLI entry point, while still being runnable independently:
 *     npx playwright test --project=ui
 *     npx playwright test --project=api
 * - This mirrors how the GitHub Actions pipeline will call them as separate
 *   steps/jobs, so CI and local dev use the exact same commands.
 * - A single config also means one place to change global timeout/retry
 *   policy instead of keeping two files in sync.
 */
export default defineConfig({
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['allure-playwright', { resultsDir: 'reports/allure-results' }],
  ],

  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.ui.baseUrl,
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: env.api.baseUrl,
      },
    },
    // 'mobile' is intentionally NOT a Playwright project — Appium tests run
    // through their own WebdriverIO/Appium runner (Milestone 4). Keeping them
    // out of this config avoids Playwright trying to launch a browser for
    // what is actually a native-app driver session.
  ],
});
