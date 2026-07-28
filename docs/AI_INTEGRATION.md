# AI Integration Log

This document records every significant point in this project where AI
(Claude) was used to generate code, architecture, or test logic — what it
produced, what had to be changed by hand, why, and how each solution was
actually validated. The goal is not to showcase AI as infallible — several
entries below are AI mistakes that live testing caught. That's the point:
**AI-generated output was never assumed correct. It was always reviewed
against real execution.**

---

## 1. Project scaffolding & architecture (Milestone 0)

**Why AI was used:** to design an enterprise-appropriate folder structure
and TypeScript configuration from a set of requirements (UI/API/Mobile
layers, CI/CD, reporting) without starting from a generic boilerplate.

**What AI generated:** the full folder structure (`pages/`, `api/`,
`mobile/`, `fixtures/`, `config/`, etc.), `tsconfig.json`, `playwright.config.ts`
with multi-project setup, and a typed `config/env.ts` loader.

**What was modified manually:** none of the architecture — but the
TypeScript version had to be pinned. `npm install` initially pulled
TypeScript 7.0.2 (a preview/major version far ahead of the current
industry norm), which broke `tsconfig.json` compatibility
(`moduleResolution`, `baseUrl`).

**Why the modification was necessary:** TS 7.x isn't what interviewers,
teammates, or most CI environments run today; keeping the project on that
version would make the setup non-representative of a real team's stack.

**How it was validated:** ran `npx tsc --noEmit` after pinning to `^5.9.3`
and confirmed a clean compile before proceeding.

---

## 2. Page Object Model design (Milestone 1)

**Why AI was used:** to establish the BasePage → Page Object → Component
Object pattern correctly from the start, since getting this wrong early
would force rework across every later test.

**What AI generated:** `BasePage.ts`, `HeaderComponent.ts` (composed, not
inherited), `HomePage.ts`, `LoginPage.ts` with page chaining
(`login()` returns `HomePage`).

**What was modified manually:** locators inside `LoginPage.ts` and
`HomePage.ts` were initially AI-generated guesses based on the site's
well-known `data-qa` convention, not live-verified.

**Why the modification was necessary:** none needed at this stage — this
milestone was pure architecture, no live site interaction yet.

**How it was validated:** `npx tsc --noEmit` for structural correctness.
Actual locator correctness was deferred to Milestone 2, once the user
could inspect the live DOM via browser DevTools.

---

## 3. UI locators — corrected via live DOM verification (Milestone 2)

**Why AI was used:** to generate the initial locator strategy for Login,
Home, Products, Cart, and Checkout pages based on documented conventions
for this specific public practice site.

**What AI generated:** locators assuming the product search box lived on
the Home page, and an "Add to Cart" flow based on hovering a listing-page
overlay.

**What was modified manually (by the user, via Chrome DevTools screenshots):**
1. The search box actually lives on `/products`, not Home — created a
   separate `ProductsPage.ts`.
2. The hover/overlay "Add to Cart" flow was flaky (returned 0 items in the
   cart) — replaced with a product-detail-page flow with an unambiguous
   single button.
3. Login/Checkout tests originally assumed a manually pre-registered
   account in `config/.env` — replaced with API-based user registration
   per test (`helpers/apiUserSetup.ts`), so tests are self-contained.
4. The search assertion originally required every result's name to
   literally contain the search term — live execution showed the site's
   real search matches more broadly (by category, not just name
   substring). Relaxed the assertion to reflect **actual verified
   behavior**, documented as a finding, not silently loosened.
5. A race condition in `ProductsPage.searchProduct()` — counting results
   immediately after clicking Search returned 0 intermittently, because
   the click triggers a re-render Playwright's auto-wait doesn't track.
   Fixed with an explicit `page.waitForLoadState('networkidle')`.

**Why each modification was necessary:** each was a real mismatch between
AI's assumption (based on general knowledge of the site/tooling) and the
site's actual current behavior — only observable by running the tests.

**How it was validated:** the user ran every test locally via VS Code /
Playwright Test Runner and shared the actual pass/fail output and error
stack traces, which is what drove each fix. All 6 UI tests eventually
passed against the live site.

---

## 4. API test suite (Milestone 3)

**Why AI was used:** to design an `ApiClient` wrapper, JSON Schema
validation via `ajv`, and 5 test files covering the required endpoints.

**What AI generated:** `ApiClient.ts`, `product.schema.json`,
`brand.schema.json`, `utils/schemaValidator.ts`, and the 5 test files with
status/header/body/timing assertions.

**What was modified manually:**
1. The `content-type` assertion (`expect(...).toContain('application/json')`)
   failed against the real API — it returns `text/html; charset=utf-8`
   even though the body is valid JSON. This is a genuine defect in the
   API's header configuration, not a test bug. Assertion changed to check
   presence of a content-type header (documented as a "FINDING", not
   silently dropped).
2. The response-time SLA (`2000ms`) failed by 89ms on a real network call.
   Raised to `3000ms` based on the actual measured latency, with a comment
   explaining why zero slack for network jitter produces flaky, untrustworthy
   tests.

**Why the modifications were necessary:** both were AI assumptions
(strict content-type expectation, an arbitrary performance threshold) that
didn't match the real, live-measured behavior of the system under test.

**How it was validated:** the user ran `npm run test:api` locally
(after resolving an unrelated PowerShell execution-policy environment
issue) and shared real pass/fail results, including the exact
`Expected: 2000 / Received: 2089` timing data used to recalibrate the SLA.

---

## 5. Mobile suite — full pivot + locator corrections (Milestone 4)

**Why AI was used:** to design Appium/WebdriverIO Page Objects and 5 test
scenarios for the originally-scoped "General Store" sample app.

**What AI generated:** `StoreEntryScreen`, `ProductsScreen`, `CartScreen`,
`CheckoutScreen`, and 5 tests mapped to the brief's suggested scenarios
(Login, Select Country, Add Product, Validate Cart, Checkout) — all based
on commonly-cited public conventions for that app, since no live
emulator access was available during generation.

**What was modified manually:**
1. **Full app pivot**: the General Store APK was not available for
   download. Rewrote the entire Mobile layer around **ApiDemos**
   (`io.appium.android.apis`), including a generic reusable `ListScreen`
   class (composition, since ApiDemos' navigation is structurally
   identical nested lists) plus 3 leaf-screen Page Objects
   (`ControlsScreen`, `AlertDialogScreen`, `PreferenceScreen`) and 5 new
   tests.
2. `AlertDialogScreen`'s dialog-text locator (`android:id/message`) was
   wrong — live `adb shell uiautomator dump` inspection showed the real
   id is `android:id/alertTitle`.
3. `preference-toggle.spec.ts` targeted the wrong submenu
   ("3. Preference dependencies", which has no Switch widget) — live
   inspection of the real Preference submenu list showed "9. Switch" is
   the correct screen.

**Why the modifications were necessary:** the APK-availability pivot was
an external constraint, not an AI error. The two locator fixes were AI
guesses (reasonable, based on the app's general public documentation)
that turned out wrong for this specific screen — only confirmable by
actually running the app.

**How it was validated:** the user set up a real Android emulator, ran
`npm run test:mobile`, and — after resolving several environment issues
(PowerShell execution policy, `APPIUM_HOME` path mismatch between the
manually-installed Appium driver and `@wdio/appium-service`'s expected
location, stale `.env` values) — used `adb shell uiautomator dump` to
inspect the real screen XML and supply the exact `resource-id`/text values
used in the fixes above. Final result: **5 passed, 5 total**, confirmed
via terminal output.

---

## 6. Allure reporting (Milestone 5)

**Why AI was used:** to design a unified reporting setup across all three
test layers, plus enrich the report beyond raw pass/fail.

**What AI generated:** `scripts/prepareAllureResults.js`
(environment.properties generation), `config/allure-categories.json`
(Product Defect vs Test/Framework Issue classification), and the
`report:generate`/`report:open` npm scripts.

**What was modified manually:** dotenv's own promotional console "tip"
messages were cluttering script output — added `{ quiet: true }` to both
`dotenv.config()` calls.

**Why the modification was necessary:** cosmetic, but relevant for a
professional deliverable — noisy CLI output undermines trust in tooling.

**How it was validated:** ran `npm run report:prepare` locally and
inspected the generated `environment.properties`/`categories.json` content
directly.

---

## 7. CI/CD pipeline (Milestone 6)

**Why AI was used:** to design a GitHub Actions workflow matching the
project's actual test/report structure (parallel UI/API jobs, a dependent
report-generation job).

**What AI generated:** the full `.github/workflows/ci.yml` — 3 jobs,
artifact upload/download between them, `if: always()` handling so the
report generates even on test failure.

**What was modified manually:** `node-version: '20'` was changed to
`'lts/*'` after the first real run on GitHub Actions showed a deprecation
warning ("Node 20 is being deprecated... running with Node 24 by default").

**Why the modification was necessary:** hardcoding a specific Node version
number creates a maintenance liability as GitHub's runners age it out;
`lts/*` self-updates to whatever the current LTS is.

**How it was validated:** the user pushed the project to a real GitHub
repository and the workflow ran successfully on the **first attempt** — all
3 jobs (`UI Tests`, `API Tests`, `Generate Unified Allure Report`) passed,
confirmed via screenshot of the GitHub Actions run. The Node version fix
was applied and pushed as a follow-up commit.

---

## Overall pattern worth calling out in interviews/presentation

Nearly every fix in this log came from the same source: **AI-generated
code was a strong, reasonable first draft based on general knowledge —
and real execution against the live system (site, API, emulator, CI
runner) is what actually validates or invalidates it.** Nothing in this
project was accepted "because AI said so." Every non-trivial claim was
tested, and several genuine AI mistakes and assumptions were caught and
corrected — which is exactly the discipline the project brief asked for.
