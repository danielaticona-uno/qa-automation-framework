import * as path from 'path';
import { env } from '../../config/env';

/**
 * mobile/config/capabilities.ts
 * -----------------------------
 * CHANGELOG: switched target app from "General Store" to "ApiDemos"
 * (package `io.appium.android.apis`) — the General Store APK was not
 * available/downloadable, whereas ApiDemos is the sample app Appium's own
 * team maintains and references in its official getting-started docs,
 * making it a more reliable, better-documented target for a portfolio
 * project. This is a full pivot of the Mobile layer — see README.md
 * "Mobile" section and the individual screen files for what changed.
 *
 * WHY CAPABILITIES LIVE IN THEIR OWN FILE (not inline in wdio.conf.ts):
 * Capabilities describe WHAT device/app to run against; wdio.conf.ts
 * describes HOW the test runner behaves (reporters, timeouts, hooks).
 * Separating them means switching target device (e.g. a real device vs
 * an emulator, or a different Android version) is a one-file change that
 * doesn't require touching runner configuration.
 */
export const androidCapabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': env.mobile.deviceName,
  'appium:platformVersion': env.mobile.platformVersion,
  'appium:app': path.resolve(process.cwd(), env.mobile.apkPath),
  'appium:appPackage': 'io.appium.android.apis',
  'appium:appActivity': '.ApiDemos',
  'appium:noReset': false,
};
