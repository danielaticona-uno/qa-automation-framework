const fs = require('fs');
const path = require('path');
const os = require('os');

/**
 * scripts/prepareAllureResults.js
 * --------------------------------
 * WHY THIS RUNS BEFORE `allure generate` (see package.json "report:generate"):
 * Allure looks for two specific files inside the results directory to
 * enrich the HTML report:
 *   - environment.properties: shown as an "Environment" tab in the report,
 *     so anyone reviewing results (a lead, a teammate) can see AT A GLANCE
 *     what base URLs/versions were tested, without asking the person who
 *     ran it.
 *   - categories.json: classifies failures into custom buckets (see
 *     config/allure-categories.json) so the report visually distinguishes
 *     "the app is actually broken" from "our test/locator needs fixing" —
 *     directly useful after Milestones 2-4, where we found and documented
 *     real product defects alongside our own test bugs.
 *
 * Plain Node (not TypeScript) intentionally — this is a tiny build-time
 * utility script, not application code, so it doesn't need the ts-node/
 * compilation overhead the rest of the framework has.
 */
const resultsDir = path.resolve(__dirname, '../reports/allure-results');
fs.mkdirSync(resultsDir, { recursive: true });

// Read what we can from config/.env without adding a runtime dependency
// on the framework's own env.ts loader (this script runs standalone,
// before any test process starts).
require('dotenv').config({ path: path.resolve(__dirname, '../config/.env'), quiet: true });

const environmentProperties = [
  `UI.Base.URL=${process.env.UI_BASE_URL || 'unset'}`,
  `API.Base.URL=${process.env.API_BASE_URL || 'unset'}`,
  `Mobile.Platform.Version=${process.env.ANDROID_PLATFORM_VERSION || 'unset'}`,
  `Node.Version=${process.version}`,
  `OS=${os.type()} ${os.release()}`,
  `Run.Timestamp=${new Date().toISOString()}`,
].join('\n');

fs.writeFileSync(path.join(resultsDir, 'environment.properties'), environmentProperties);

const categoriesSource = path.resolve(__dirname, '../config/allure-categories.json');
const categoriesDest = path.join(resultsDir, 'categories.json');
fs.copyFileSync(categoriesSource, categoriesDest);

console.log('[prepareAllureResults] environment.properties and categories.json written to reports/allure-results');
