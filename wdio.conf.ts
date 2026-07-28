import { androidCapabilities } from './mobile/config/capabilities';

/**
 * wdio.conf.ts
 * ------------
 * WHY THIS IS A SEPARATE CONFIG FROM playwright.config.ts:
 * WebdriverIO and Playwright are different test runners with different
 * lifecycles — WebdriverIO drives Appium sessions (native mobile apps),
 * Playwright drives browsers/API requests. Trying to force both into one
 * config would fight both tools' assumptions. Keeping them separate, with
 * parallel `npm run test:ui` / `test:api` / `test:mobile` scripts, is the
 * clean split (see package.json).
 *
 * WHY @wdio/appium-service INSTEAD OF REQUIRING THE APPIUM SERVER RUNNING
 * MANUALLY: the service starts and stops the Appium server automatically
 * as part of the test run, so `npm run test:mobile` is a single command
 * rather than "start Appium in one terminal, then run tests in another".
 *
 * NOTE ON TYPING: intentionally not annotated as `Options.Testrunner` —
 * the installed @wdio/types version doesn't expose `capabilities` on that
 * interface (it's merged in through the runtime config resolver, not the
 * static type). WDIO reads this object literal at runtime regardless of
 * the exact compile-time type, so an untyped `export const config = {...}`
 * is the pragmatic choice here over fighting a type mismatch that doesn't
 * reflect an actual runtime problem.
 */
export const config = {
  runner: 'local',
  specs: ['./tests/mobile/**/*.spec.ts'],
  maxInstances: 1,

  capabilities: [androidCapabilities],

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10_000,
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 3,

  services: ['appium'],
  appium: {
    // args passed to the locally-spawned Appium server
    args: {
      address: 'localhost',
      port: 4723,
    },
  },

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 60_000,
  },

  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'reports/allure-results',
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],
};
