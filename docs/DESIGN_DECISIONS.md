# Design Decisions

Format: **Decision** → Context → Alternatives considered → Why this one.

---

### TypeScript, pinned to 5.x
**Context:** needed type safety across all layers.
**Alternatives:** plain JavaScript (faster to write, no compile step);
TypeScript 7.x (what `npm install` pulled initially).
**Why:** JS trades away compile-time catching of locator/data-shape
mistakes, which matters more here than typing speed. TS 5.x was chosen
over 7.x because 7.x is a preview-level version most teams/interviewers
aren't running yet — representativeness mattered more than being on the
newest release.

### One `playwright.config.ts` with `ui`/`api` projects, not two config files
**Context:** UI and API tests need different `baseURL`s and browser
requirements.
**Alternatives:** separate `playwright.ui.config.ts` /
`playwright.api.config.ts`.
**Why:** a single config keeps global settings (retries, reporter) in one
place, while `--project=ui`/`--project=api` still lets each layer run
independently — exactly matching how CI calls them as separate jobs.

### Composition over inheritance for shared UI (`HeaderComponent`)
**Context:** the navbar/header appears on almost every page.
**Alternatives:** `HomePage extends HeaderPage extends BasePage`.
**Why:** inheritance-for-reuse creates a "fragile base class" problem —
every new shared fragment (footer, sidebar) would deepen the inheritance
chain. Composition (`this.header = new HeaderComponent(page)`) keeps the
hierarchy shallow and each class's responsibility explicit (SRP).

### Page Chaining (navigation methods return the next Page Object)
**Context:** tests need to move between pages.
**Alternatives:** navigation methods return `void`; test manually
instantiates the next page.
**Why:** the Page Object — not the test — should own the knowledge of
where an action leads. It also makes tests read as a sequence of intent.

### API test data seeded via API calls, not manual `.env` accounts
**Context:** login/checkout UI tests need an existing account.
**Alternatives:** a manually pre-registered account referenced in
`config/.env` (the original design).
**Why:** live execution proved the manual approach fragile — the account
genuinely didn't exist, so the test failed for a setup reason unrelated to
the UI itself. Registering a fresh account via API before each test makes
the test self-contained and CI-reproducible with zero manual steps.

### JSON Schema validation via `ajv`, not manual field-by-field checks
**Context:** API responses need shape validation.
**Alternatives:** `expect(body.brand).toBeDefined()` repeated per field,
per test.
**Why:** a schema is one source of truth for expected shape; if the API
adds/removes a field, there's one file to update instead of N scattered
assertions.

### WebdriverIO + Appium for Mobile, entirely separate from Playwright
**Context:** native Android app automation was required.
**Alternatives:** Playwright's experimental Android/browser support.
**Why:** Playwright doesn't drive native-app Appium sessions; WebdriverIO
is the industry-standard Appium client/runner in the TS ecosystem. Kept as
a separate config/toolchain (`wdio.conf.ts`) rather than forcing it into
`playwright.config.ts`.

### Generic `ListScreen` class for Mobile navigation (ApiDemos)
**Context:** ApiDemos' UI is structurally identical nested `ListView`s at
every navigation depth.
**Alternatives:** a distinct Page Object per menu level (`HomeScreen`,
`ViewsScreen`, etc.), mirroring the Web layer's per-page design.
**Why:** unlike Web (where each page genuinely differs), a
per-level class here would be pure inheritance-for-reuse with zero added
behavior. One stateless, reusable class better fits this specific app's
structure — a deliberate contrast with Web, not an inconsistency.

### Content-type / SLA assertions calibrated to real measured behavior
**Context:** initial assertions (`content-type: application/json`,
`responseTime < 2000ms`) failed against the real API.
**Alternatives:** keep the original strict assertions; treat every
failure as a test bug to "fix" until green.
**Why:** the content-type mismatch is a genuine API defect (documented,
not asserted-away); the SLA threshold was an untested guess recalibrated
using real measured latency (2089ms) with reasonable headroom (3000ms).
Tests should assert what's actually true and meaningful, not be forced
green by loosening everything indiscriminately.

### Allure results unified across UI/API/Mobile into one directory
**Context:** three separate test runners (Playwright x2 projects +
WebdriverIO).
**Alternatives:** three separate Allure reports.
**Why:** a single `reports/allure-results` directory, written to by all
three, produces one report a lead can open instead of three tabs to
cross-reference.

### CI/CD: parallel UI/API jobs, Mobile excluded
**Context:** GitHub Actions pipeline design.
**Alternatives:** one sequential job for everything, including Mobile via
`reactivecircus/android-emulator-runner`.
**Why:** UI and API share no state, so parallel jobs cut pipeline time
roughly in half. Mobile was deliberately left out — an Android emulator
in CI adds 3-5+ minutes of boot time per run, a real cost/benefit call for
a portfolio project versus an always-on production pipeline (documented as
a Future Improvement, not an oversight).
