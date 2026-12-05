// Stands in for @cloudflare/browser-test-runtime when workerFixtures.ts runs on
// upstream Playwright Test (runner/build.mjs aliases it here). `playwright/test`
// stays a bare import that the spec runner maps to the payload built from npm
// `playwright`.
import path from 'path';

import { TEST_ASSETS_HTTPS_PREFIX } from '@cloudflare/browser-test-runtime/worker-routes';
import { env } from 'cloudflare:workers';
import { test, type TestInfo } from 'playwright/test';

import { httpsTests } from '../httpsTests';

// Upstream's full `test`, as upstream's own test config uses, so its fixtures
// the specs do not override run: `_setupArtifacts` among them, which reports
// API calls as steps.
export { test as _baseTest, expect, mergeTests } from 'playwright/test';

const httpsTestsFullTitles = new Set(httpsTests);

// A test's title as the skip lists and httpsTests name it.
export function fullTitle(testInfo: TestInfo): string {
  return [path.relative(testInfo.project.testDir, testInfo.file), ...testInfo.titlePath.slice(1)].join(' > ');
}

// The host passes the run's settings to every worker process as environment.
// Fixtures that need a session (sessionId, browser) are overridden in fixtures.ts.
// Tests that need a secure context load their pages over HTTPS, as TestsServer
// gives them.
export function currentTestContext() {
  return {
    env,
    binding: process.env.BROWSER_BINDING ?? 'BROWSER',
    assetsUrl: httpsTestsFullTitles.has(fullTitle(test.info())) ? TEST_ASSETS_HTTPS_PREFIX : process.env.ASSETS_URL,
  };
}

// Upstream's `_setupArtifacts` stays.
export function setupArtifactsFixtures() {
  return {};
}
