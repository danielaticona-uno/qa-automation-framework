import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env once, from a fixed location, regardless of which file imports this module.
dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true });

/**
 * Central, typed access point for all environment configuration.
 *
 * WHY THIS EXISTS (design decision, not boilerplate):
 * - Without this, `process.env.X` calls get scattered across dozens of files.
 *   Renaming a variable or adding validation then means hunting through the whole repo.
 * - With this, every test/page/api-client imports `env` and gets IDE autocomplete
 *   + a single throw-on-missing-value safety net.
 * - This is effectively a lightweight Factory/Singleton for configuration.
 */
function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(
      `[config/env.ts] Missing required environment variable: ${name}. ` +
        `Did you copy config/.env.example to config/.env?`
    );
  }
  return value;
}

export const env = {
  ui: {
    baseUrl: required('UI_BASE_URL', 'https://automationexercise.com'),
  },
  api: {
    baseUrl: required('API_BASE_URL', 'https://automationexercise.com/api'),
  },
  mobile: {
    appiumServerUrl: required('APPIUM_SERVER_URL', 'http://localhost:4723'),
    deviceName: required('ANDROID_DEVICE_NAME', 'emulator-5554'),
    platformVersion: required('ANDROID_PLATFORM_VERSION', '13.0'),
    apkPath: required('APK_PATH', './mobile/apps/general-store.apk'),
  },
  testUser: {
    email: required('TEST_USER_EMAIL', 'qa.framework.test@example.com'),
    password: required('TEST_USER_PASSWORD', 'ChangeMe123!'),
  },
};
