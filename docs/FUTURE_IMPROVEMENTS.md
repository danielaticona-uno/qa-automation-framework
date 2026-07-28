# Future Improvements

Listed roughly in order of value vs effort for a next iteration.

## Testing
- **Mobile in CI**: add a `mobile-tests` job using
  `reactivecircus/android-emulator-runner`, accepting the emulator boot
  time cost for full pipeline coverage.
- **Cross-browser UI runs**: add `firefox`/`webkit` as additional
  Playwright projects for the UI layer (currently Chromium-only).
- **Visual regression testing**: Playwright's built-in screenshot
  comparison (`toHaveScreenshot()`) for key pages.
- **Contract testing**: formalize the API layer's JSON Schemas into a
  shared OpenAPI spec, validated against both the real API and the UI's
  expectations.
- **Test tagging** (`@smoke`, `@regression`, `@api`, etc.) to allow
  running subsets in CI (e.g. `@smoke` on every push, full suite nightly).
- **Parallel sharding** in CI (`--shard=1/3` etc.) once the suite grows
  large enough that parallel jobs alone aren't enough.

## Reporting
- **Allure history/trends**: persist the `history` folder between CI runs
  (e.g. via a dedicated branch or artifact) to unlock trend graphs
  (flakiness over time, duration trends).
- **Publish the Allure report to GitHub Pages** automatically after each
  main-branch run, instead of only as a downloadable artifact.
- **Slack/Teams notification** on pipeline failure.

## Infrastructure
- **Retry policy tuning**: currently `retries: 1` in CI only; consider a
  documented flaky-test quarantine process instead of blanket retries.
- **Dependabot / Renovate** for automated dependency updates (relevant
  given the TypeScript 7.x pinning incident in Milestone 0).
- **Secrets management**: if this project ever tests against a private
  system requiring real credentials, migrate from `.env` files to GitHub
  Actions Secrets + a documented rotation policy.

## Known findings to escalate (not framework work, but tracked here)
- The public API's `content-type: text/html` mislabeling on JSON
  endpoints (see `tests/api/products.spec.ts`) — worth reporting upstream
  if this were a real internal API.
- The site's search-matching behavior (broader than literal name
  substring) — worth confirming with product/dev whether this is
  intentional.
