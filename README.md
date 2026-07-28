# QA Automation Framework

Enterprise-style automation framework covering UI, API, and Mobile testing for
[Automation Exercise](https://automationexercise.com), built as a learning +
portfolio project with an emphasis on architecture and defensible design decisions.

> Status: **Milestone 8 complete** (full documentation package). This is a
> feature-complete portfolio project covering UI, API, and Mobile
> automation, unified reporting, and CI/CD.

## Documentation

| Doc | What's in it |
|---|---|
| [`docs/GETTING_STARTED.md`](docs/GETTING_STARTED.md) | Installation + how to run UI/API/Mobile tests + real Windows/Appium issues hit and fixed |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | System diagram, layer-by-layer breakdown, pattern reference table |
| [`docs/DESIGN_DECISIONS.md`](docs/DESIGN_DECISIONS.md) | Every major architectural choice, alternatives considered, and why |
| [`docs/LESSONS_LEARNED.md`](docs/LESSONS_LEARNED.md) | Honest retrospective — what surprised us, defects found, what we'd do differently |
| [`docs/FUTURE_IMPROVEMENTS.md`](docs/FUTURE_IMPROVEMENTS.md) | Scoped-out work and why |
| [`docs/AI_INTEGRATION.md`](docs/AI_INTEGRATION.md) | Full log of every AI-assisted decision: what was generated, what was corrected, why, how validated |

## Stack
- **Language:** TypeScript
- **UI:** Playwright
- **API:** Playwright `APIRequestContext`
- **Mobile:** Appium (added in Milestone 4)
- **Reporting:** Allure
- **CI/CD:** GitHub Actions

## Folder structure

| Folder | Purpose |
|---|---|
| `pages/` | Web Page Objects, including `pages/base/BasePage.ts` |
| `components/` | Reusable UI component objects shared across pages (header, footer, product card, etc.) |
| `api/` | API client wrappers and JSON schemas |
| `mobile/` | Appium page objects and mobile-specific config |
| `tests/ui` `tests/api` `tests/mobile` | Test specs, separated so each layer can run independently in CI |
| `fixtures/` | Playwright custom fixtures (test setup/teardown, shared context) |
| `data/` | Typed test data (users, products, etc.) |
| `utils/` | Generic reusable helpers (string/date utils, waiters) |
| `helpers/` | Higher-level helpers that combine utils + page objects for common flows |
| `config/` | Environment configuration (`env.ts` loader + `.env.example`) |
| `constants/` | Fixed values (timeouts, routes, messages) used across the framework |
| `reports/` | Allure results/report output (git-ignored) |
| `.github/workflows/` | CI/CD pipeline definitions |

## Setup
```bash
npm install
cp config/.env.example config/.env
```

## Running tests
```bash
npm run test:ui
npm run test:api
npm run report:generate && npm run report:open
```

## Reports (Allure)

UI, API, and Mobile tests all write to the same `reports/allure-results`
directory (see `playwright.config.ts` and `wdio.conf.ts`), so one report
covers all three layers.

```bash
npm run report:generate   # prepares environment.properties + categories.json, then builds the HTML report
npm run report:open       # opens it in your browser
```

The report includes:
- **Environment tab** — which base URLs/versions were actually tested
  (generated automatically from `config/.env` by
  `scripts/prepareAllureResults.js`)
- **Categories** — failures are auto-classified as "Product Defect" vs
  "Test/Framework Issue" (see `config/allure-categories.json`), so a lead
  skimming the report can immediately tell what needs a code fix vs what's
  a real finding about the system under test — directly useful given the
  real defects and behavior findings documented throughout this project
  (see the `CHANGELOG`/`FINDING` comments in `tests/api/products.spec.ts`,
  `tests/ui/search-product.spec.ts`, etc.)



## CI/CD (GitHub Actions)

`.github/workflows/ci.yml` runs on every push/PR to `main`:

```
ui-tests ────┐
             ├──> generate-report (downloads both, builds unified Allure HTML)
api-tests ───┘
```

- `ui-tests` and `api-tests` run **in parallel** (independent test layers,
  no shared state)
- `generate-report` runs even if a test job failed (`if: always()`) and
  downloads both jobs' raw results into the same folder, so Allure merges
  them into ONE report instead of two
- The workflow's overall status still reflects failure if any test job
  failed, regardless of the report job's outcome
- Mobile is intentionally NOT part of this pipeline — see the comment at
  the bottom of `ci.yml` for the cost/benefit reasoning (emulator boot time
  in CI)

Artifacts (raw Allure results + the final HTML report) are uploaded and
downloadable from each workflow run in the GitHub Actions UI.

## Mobile (Appium) — requires local setup

Mobile tests use **WebdriverIO + Appium**, a separate toolchain from
Playwright (see `wdio.conf.ts`). Target app: **ApiDemos**
(`io.appium.android.apis`) — the sample app Appium's own team maintains
and references in its official docs.

> CHANGELOG: originally targeted the "General Store" e-commerce sample
> app, but that APK wasn't available for download. Pivoted to ApiDemos,
> which required redesigning all 5 mobile scenarios around this app's
> actual UI (nested lists of Android API demos, not an e-commerce flow).
> See `mobile/pages/ListScreen.ts` for the resulting design.

This CANNOT be run from a sandboxed environment — it requires:

1. **Android SDK** + at least one emulator (AVD) or a real device with
   USB debugging enabled
2. **Java JDK** (Appium's UiAutomator2 driver requires it)
3. **Appium driver installed**: `npx appium driver install uiautomator2`
4. **The ApiDemos-debug.apk** downloaded and placed at the path set in
   `config/.env` → `APK_PATH` (default `./mobile/apps/ApiDemos-debug.apk`).
   Search Appium's official GitHub org/docs for this exact fixture — it's
   the standard APK used across Appium's own getting-started material.
5. An emulator/device already running before you start the tests

Once set up:
```bash
npm run test:mobile
```

⚠️ **Locators in `mobile/pages/*.ts` are NOT verified live** (built from
this session with no emulator access) — confirm them with **Appium
Inspector** before trusting them in CI. See the `⚠️ VERIFICATION STATUS`
comment in each mobile page file. `PreferenceScreen.ts`'s submenu label is
the least certain of the five — check it first.
