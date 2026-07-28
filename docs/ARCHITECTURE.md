# Architecture

## System overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Test Layers                          │
├───────────────────┬───────────────────┬─────────────────────┤
│    UI (Playwright)│  API (Playwright) │  Mobile (Appium/WDIO)│
│                    │                   │                      │
│  BasePage          │  ApiClient        │  BaseScreen          │
│  └─ Page Objects   │  └─ 5 test files  │  └─ ListScreen       │
│     └─ Components  │     + JSON Schema │     └─ leaf screens  │
│  5 test files      │                   │  5 test files        │
└───────────┬────────┴─────────┬─────────┴──────────┬───────────┘
            │                  │                    │
            └──────────────────┼────────────────────┘
                               │
                    reports/allure-results
                               │
                        Allure HTML report
                               │
                  ┌────────────┴────────────┐
                  │   GitHub Actions CI/CD   │
                  │  (UI + API only, see     │
                  │   Design Decisions)      │
                  └──────────────────────────┘
```

## Layer-by-layer

### UI (`pages/`, `components/`, `fixtures/pageFixtures.ts`, `tests/ui/`)
Layered Page Object Model:
- `pages/base/BasePage.ts` — generic interaction helpers (click, fill,
  wait, assert), shared by every page.
- `components/HeaderComponent.ts` — a reusable UI fragment, **composed**
  into pages rather than inherited (see Design Decisions for why).
- Concrete pages (`HomePage`, `LoginPage`, `ProductsPage`, `ProductDetailPage`,
  `CartPage`, `CheckoutPage`, `PaymentPage`, `SignupPage`) each own their
  locators and business-level methods. Navigation methods return the next
  page object ("page chaining"), so tests read as a sequence of intent,
  not raw clicks.
- `fixtures/pageFixtures.ts` injects page objects into tests via
  Playwright's fixture system, removing constructor boilerplate from every
  test file.

### API (`api/`, `utils/schemaValidator.ts`, `tests/api/`)
- `api/clients/ApiClient.ts` wraps `APIRequestContext` with typed,
  named methods and automatic response-time measurement.
- `api/schemas/*.json` + `utils/schemaValidator.ts` (via `ajv`) validate
  response shape against a single source of truth per resource.
- `fixtures/apiFixtures.ts` injects a configured `ApiClient`.

### Mobile (`mobile/`, `wdio.conf.ts`, `tests/mobile/`)
- Separate toolchain (WebdriverIO + Appium), not Playwright — see Design
  Decisions.
- `mobile/pages/base/BaseScreen.ts` mirrors `BasePage.ts`'s role.
- `mobile/pages/ListScreen.ts` is a generic, reusable navigation class
  (composition, since the target app's navigation is structurally
  identical nested lists) — a deliberate contrast with the more
  traditional per-page-object design used in UI.
- Leaf screens (`ControlsScreen`, `AlertDialogScreen`, `PreferenceScreen`)
  hold widget-specific logic.

### Shared building blocks
- `config/env.ts` — single typed access point for all environment
  variables, used by UI, API, and the Allure prep script.
- `data/testUsers.ts` — a factory (not static fixtures) for user test
  data, guaranteeing uniqueness per run; shared by UI and API tests.
- `helpers/apiUserSetup.ts` — API-based test data setup consumed by UI
  tests (login/checkout), so those tests don't depend on manually
  pre-seeded accounts.
- `constants/performance.ts` — single source of truth for the API
  response-time SLA.

### Reporting (`scripts/prepareAllureResults.js`, `config/allure-categories.json`)
All three test layers write to the same `reports/allure-results`
directory, producing one unified Allure report instead of three separate
ones. A prep script injects environment metadata and failure-category
rules before the HTML report is built.

### CI/CD (`.github/workflows/ci.yml`)
Three jobs: `ui-tests` and `api-tests` run in parallel; `generate-report`
depends on both and runs even if one fails, merging their raw results into
one report. See Design Decisions for why Mobile isn't part of this
pipeline.

## Key design patterns used, and where

| Pattern | Where |
|---|---|
| Page Object Model (layered) | `pages/`, `mobile/pages/` |
| Component Object (composition) | `components/HeaderComponent.ts` |
| Page Chaining | `LoginPage.login()` → `HomePage`, etc. |
| Factory | `data/testUsers.ts::createNewUser()` |
| Fixtures (dependency injection) | `fixtures/pageFixtures.ts`, `fixtures/apiFixtures.ts` |
| Wrapper/Adapter | `api/clients/ApiClient.ts` |
| Singleton-ish config loader | `config/env.ts` |
