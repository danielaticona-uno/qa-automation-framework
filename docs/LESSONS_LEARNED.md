# Lessons Learned

## On AI-generated code
AI produced a strong first draft at every layer — architecture, locators,
test logic, CI config — but **every single locator and behavioral
assumption that touched a real, live system needed correction** once
actually executed. Not one exception. The lesson isn't "AI is unreliable"
— it's that **generated code and live-verified code are different
confidence levels**, and treating them as equivalent is the actual risk.
See `docs/AI_INTEGRATION.md` for the full list of specific corrections.

## On performance thresholds
An SLA threshold (`API_RESPONSE_TIME_THRESHOLD_MS`) set from a general
assumption (2000ms) failed by a small margin (89ms) against a real,
internet-hosted API on the first live run. The fix wasn't to make the test
"pass" — it was to recalibrate the threshold using **actual measured
data**, with reasonable headroom for normal network variance. Performance
thresholds should always be set from measurement, not intuition.

## On environment/tooling friction (the unglamorous part of real QA work)
A significant share of this project's real effort went into things that
have nothing to do with test logic:
- PowerShell's script execution policy blocking `npx` entirely on Windows
  (solved by using `cmd`, or `Set-ExecutionPolicy`)
- `APPIUM_HOME` mismatch between a manually-installed Appium driver and
  where `@wdio/appium-service` expects to find it
- Environment variables set via `setx` not applying to already-open
  terminal windows
- Stale files left behind when extracting a new project zip over an old
  folder, causing compilation errors from references to already-deleted
  classes

None of this is testable in the traditional sense, but all of it blocks a
team from running tests at all — which makes it just as real a part of
"QA automation" as the test code itself.

## On external resource availability (the Mobile app pivot)
The originally-planned "General Store" APK was not available for
download, requiring a full redesign of the Mobile layer around a
different app (ApiDemos) mid-project. The lesson: **don't assume a
public test fixture will remain available** — prefer fixtures maintained
by the tool's own team (Appium maintains ApiDemos) over community-hosted
ones when possible, since they're more likely to stay available and
well-documented.

## On debugging without paid tooling
Appium Inspector requires a paid Claude plan in this project's context
(and more generally, GUI inspector tools aren't always available/licensed
in every environment). `adb shell uiautomator dump` + pulling and reading
the raw XML proved to be a fully sufficient, free alternative for finding
real `resource-id`/`text` values — worth knowing as a fallback technique,
not just a workaround.

## On finding real defects, not just writing tests
Two genuine, documented defects were found through this project's testing
(not manufactured for demonstration purposes):
1. The public API returns `content-type: text/html` for JSON responses.
2. The site's product search matches more broadly than literal name
   substring (categorization-based, not confirmed as intentional).

Both are exactly the kind of finding a real QA process is supposed to
surface — and both required deliberately choosing to assert what's
actually true rather than forcing tests to stay "green" by asserting
whatever the AI originally guessed.

## What we'd do differently starting over
- Verify locators against the live site/app **before** writing the first
  test file, not after — would have saved a full correction pass in
  Milestones 2 and 4.
- Confirm public test-fixture availability (the General Store APK) before
  committing to scenario design around it.
- Set performance SLAs from a baseline measurement run, not before any
  real request had been made.
