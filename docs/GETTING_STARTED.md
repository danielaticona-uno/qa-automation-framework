# Getting Started

## 1. Installation

```bash
git clone <your-repo-url>
cd qa-automation-framework
npm install
cp config/.env.example config/.env
```

Edit `config/.env` if you need non-default values (real Mobile setup
requires this — see section 4).

> **Windows note (real issue hit during this project):** if `npx`/`npm run`
> commands fail in PowerShell with `SecurityError: PSSecurityException`,
> it's PowerShell's script execution policy blocking unsigned scripts —
> not a project bug. Either run commands from a **`cmd`** terminal instead
> of PowerShell, or (as admin) run:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

## 2. Running UI tests

```bash
npm run test:ui
```
Requires Playwright's Chromium browser installed once:
```bash
npx playwright install chromium
```

## 3. Running API tests

```bash
npm run test:api
```
No browser needed — these use `APIRequestContext` directly.

## 4. Running Mobile tests (requires local Android setup)

This **cannot** run in a sandboxed/CI-less environment. You need:

1. **Android Studio** with at least one emulator (AVD) created and running
   — confirm with `adb devices` (should list a device, not an empty list)
2. **Java JDK** installed (required by Appium's UiAutomator2 driver)
3. **uiautomator2 driver installed**:
   ```bash
   npx appium driver install uiautomator2
   ```
4. **The ApiDemos-debug.apk** placed at the path set in `config/.env` →
   `APK_PATH` (default `./mobile/apps/ApiDemos-debug.apk`)
5. `config/.env` values matching your actual emulator:
   ```
   ANDROID_DEVICE_NAME=<from `adb devices`, e.g. emulator-5554>
   ANDROID_PLATFORM_VERSION=<from `adb shell getprop ro.build.version.release`>
   ```

Then:
```bash
npm run test:mobile
```

> **Real issue hit during this project — `APPIUM_HOME` mismatch:**
> if you see `Could not read the driver manifest at
> ...\node_modules\appium-uiautomator2-driver\package.json: ENOENT`, it
> means the driver was installed to Appium's default global location, but
> `@wdio/appium-service` looks for it in the project-local
> `node_modules/.cache/appium`. Fix:
> ```cmd
> setx APPIUM_HOME "<full-path-to-project>\node_modules\.cache\appium"
> ```
> Then **close and reopen your terminal** (environment variables set via
> `setx` don't apply to already-open terminals), and reinstall the driver:
> ```cmd
> npx appium driver install uiautomator2
> ```

> **Debugging mobile locators without a paid Appium Inspector plan:**
> ```cmd
> adb shell uiautomator dump /sdcard/window_dump.xml
> adb pull /sdcard/window_dump.xml
> ```
> Open the pulled XML in your editor (format it, e.g. `Shift+Alt+F` in
> VS Code) to see every element's exact `text`/`resource-id`/`class` on
> the current screen. This is how every mobile locator in this project
> was actually corrected.

## 5. Generating and viewing the Allure report

```bash
npm run report:generate
npm run report:open
```

## 6. CI/CD

Push to `main` or open a PR — `.github/workflows/ci.yml` runs UI + API
tests automatically and uploads the Allure report as a workflow artifact,
downloadable from the GitHub Actions run page.

## 7. If you receive this project as a zip update mid-project

**Don't extract a new zip on top of an existing project folder.** Files
that were deleted/renamed between versions won't be removed automatically,
and stale files referencing old (deleted) classes will break compilation.
Instead:
1. Rename your current folder (e.g. append `-OLD`)
2. Extract the new zip fresh
3. Copy your real `config/.env` (and `mobile/apps/*.apk` if applicable)
   from the old folder into the new one — these are never included in
   zips (git-ignored, personal to your machine)
4. Run `npm install` in the new folder
