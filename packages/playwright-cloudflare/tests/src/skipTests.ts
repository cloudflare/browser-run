export const skipTests: string[] = [
  'library/browsercontext-add-cookies.spec.ts > CO-032 should set cookie with reasonable defaults',
  'library/browsercontext-basic.spec.ts > BC-007 should make a copy of default viewport',
  'library/browsercontext-cookies-third-party.spec.ts > CO-061 should(not) block third party cookies - ephemeral context',
  'library/browsercontext-cookies.spec.ts > CO-003 should get a non-session cookie',
  'library/browsercontext-events.spec.ts > BC-036 console event should work in immediately closed popup',
  'library/browsercontext-events.spec.ts > BC-035 console event should work in popup 2',
  'library/browsercontext-events.spec.ts > BC-041 dialog event should work in immediately closed popup',
  'library/browsercontext-events.spec.ts > BC-040 dialog event should work in popup 2',
  'library/browsercontext-events.spec.ts > BC-039 dialog event should work in popup',
  'library/browsercontext-har.spec.ts > HA-081 should goBack to redirected navigation',
  // Remote Browser Rendering sessions do not preserve redirected history entries reliably.
  'library/browsercontext-har.spec.ts > HA-082 should goForward to redirected navigation',
  'library/browsercontext-locale.spec.ts > LC-006 should affect navigator.language in popups',
  'library/browsercontext-service-worker-policy.spec.ts > block > WO-029 blocks service worker registration',
  'library/browsercontext-storage-state.spec.ts > ST-009 should handle missing file',
  'library/browsercontext-storage-state.spec.ts > ST-004 should round-trip through the file',
  'library/browsercontext-strict.spec.ts > strict context mode > SM-013 should fail page.click in strict mode',
  'library/browsercontext-strict.spec.ts > strict context mode > SM-012 should fail page.textContent in strict mode',
  'library/browsercontext-viewport-mobile.spec.ts > mobile viewport > DV-022 should emulate the hover media feature',
  'library/browsercontext-viewport-mobile.spec.ts > mobile viewport > DV-026 view scale should reset after navigation',
  'library/browsercontext-viewport.spec.ts > VP-017 should set window.screen.orientation.type for mobile devices',
  'library/capabilities.spec.ts > CA-028 should not auto play audio',
  'library/capabilities.spec.ts > CA-029 should not crash on feature detection for PublicKeyCredential',
  // These load the assets with a file:// URL, which the remote browser cannot open. Upstream
  // v1.58 skipped them in service mode, v1.62 does not.
  'library/capabilities.spec.ts > CA-005 should play video @smoke',
  'library/capabilities.spec.ts > CA-006 should play webm video @smoke',
  // Browser Run does not give pages a WebGL context.
  'library/capabilities.spec.ts > CA-008 should support webgl @smoke',
  'library/capabilities.spec.ts > CA-009 should support webgl 2 @smoke',
  'page/page-screenshot.spec.ts > page screenshot > SS-025 should work for webgl',
  'page/page-screenshot.spec.ts > page screenshot > SS-095 should capture webgl canvas after its drawing buffer is resized',
  'library/download.spec.ts > DO-032 should be able to download a inline PDF file via response interception',
  'library/download.spec.ts > DO-031 should be able to download a PDF file',
  'library/har.spec.ts > HA-025 should attach content',
  'library/har.spec.ts > HA-001 should have version and creator',
  'library/har.spec.ts > HA-021 should include content @smoke',
  'library/har.spec.ts > HA-013 should include cookies',
  'library/har.spec.ts > HA-028 should include sizes',
  'library/har.spec.ts > HA-038 should report the correct response body size when the bodySize is 0',
  'library/ignorehttpserrors.spec.ts > NE-137 should isolate contexts',
  'library/ignorehttpserrors.spec.ts > NE-138 should isolated contexts that share network process',
  // The test source locations are not available in the bundled Worker tests.
  'library/debugger.spec.ts > DB-001 should pause at next and resume',
  'library/debugger.spec.ts > DB-003 should run to location',
  'library/debugger.spec.ts > DB-004 should stream api calls via _enable',
  'library/debugger.spec.ts > DB-009 should replay ongoing calls when enabled late',
  // The trace has the bundled .js source, and the test expects a .ts file.
  'library/tracing.spec.ts > TR-016 should collect sources',
  // The bundler renames the test's `screen` variable, and with it the `screen` global that the
  // page function reads.
  'library/browsercontext-viewport.spec.ts > VP-012 should set both screen and viewport options',
  // Browser Run decides the browser flags: page.webmcp.tools() does not throw there.
  'library/webmcp-disabled.spec.ts > WM-015 should throw when the browser was launched without WebMCP',
  // Also fails on main (v1.58) in the full suite against the deployed test Worker.
  'library/geolocation.spec.ts > GE-009 should use context options for popup',
  'library/page-event-crash.spec.ts > ER-014 should emit crash event when page crashes',
  'library/page-event-crash.spec.ts > ER-019 should be able to close context when page crashes',
  'library/page-event-crash.spec.ts > ER-017 should cancel waitForEvent when page crashes',
  'library/page-event-crash.spec.ts > ER-015 should throw on any action after page crashes',
  // The injected clock follows real time until install(). If the round trips to
  // Browser Run before install() take more than 100 ms, performance.now() is
  // ahead by that time.
  'library/page-clock.spec.ts > stubTimers > CK-024 replaces global performance.now',
  'library/page-clock.spec.ts > stubTimers > CK-026 replaces global performance.timeOrigin',
  'library/permissions.spec.ts > permissions > PE-013 should isolate permissions between browser contexts',
  'library/permissions.spec.ts > PE-018 local network request is allowed from public origin',
  'library/permissions.spec.ts > permissions > PE-001 should be prompt by default',
  'library/permissions.spec.ts > permissions > PE-005 should prompt for geolocation permission when origin is not listed',
  'library/permissions.spec.ts > permissions > PE-011 should reset permissions',
  'library/permissions.spec.ts > permissions > PE-012 should trigger permission onchange',
  'library/popup.spec.ts > PO-023 BrowserContext.addInitScript should apply to an in-process popup',
  'library/popup.spec.ts > PO-025 should expose function from browser context',
  'library/popup.spec.ts > PO-019 should inherit touch support from browser context',
  'library/popup.spec.ts > PO-020 should inherit viewport size from browser context',
  'library/popup.spec.ts > PO-026 should not dispatch binding on a closed page',
  'library/popup.spec.ts > PO-022 should respect routes from browser context when using window.open',
  'library/route-web-socket.spec.ts > no-match > WS-021 should pass through the required protocol',
  'library/route-web-socket.spec.ts > pass-through > WS-021 should pass through the required protocol',
  'library/route-web-socket.spec.ts > no-mock > WS-021 should pass through the required protocol',
  'library/screenshot.spec.ts > element screenshot > SS-085 should restore default viewport after fullPage screenshot',
  // Concurrent screenshots exceed the remote session's single-operation capacity.
  'library/screenshot.spec.ts > page screenshot > SS-068 should run in parallel in multiple pages',
  // Screenshot completion is nondeterministic after remote focus emulation.
  'library/emulation-focus.spec.ts > EM-019 should not affect screenshots',
  'library/shared-worker.spec.ts > WO-026 should survive shared worker restart',
  // Reads the local artifacts folder. Upstream v1.58 skipped it in service mode, v1.62 does not.
  'library/tracing.spec.ts > TR-039 should not flush console events',
  'page/elementhandle-screenshot.spec.ts > element screenshot > EH-079 should capture full element when larger than viewport',
  'page/expect-boolean.spec.ts > toBeChecked > EX-012 fail missing',
  'page/expect-boolean.spec.ts > toBeChecked > EX-010 fail with checked:false',
  'page/expect-boolean.spec.ts > toBeChecked > EX-011 fail with indeterminate: true',
  'page/expect-boolean.spec.ts > toBeChecked > EX-009 fail with not',
  'page/expect-boolean.spec.ts > toBeChecked > EX-006 fail',
  'page/expect-boolean.spec.ts > toBeHidden > EX-059 fail with not when nothing matching',
  'page/expect-misc.spec.ts > toBeInViewport > EX-235 should have good stack',
  'page/expect-misc.spec.ts > toContainClass > EX-211 fail with array',
  'page/expect-misc.spec.ts > toContainClass > EX-209 fail',
  'page/expect-misc.spec.ts > toHaveAttribute > EX-225 should match boolean attribute',
  'page/expect-misc.spec.ts > toHaveAttribute > EX-224 should not match missing attribute',
  'page/expect-misc.spec.ts > toHaveClass > EX-206 fail with array',
  'page/expect-misc.spec.ts > toHaveClass > EX-204 fail',
  'page/expect-misc.spec.ts > toHaveCount > EX-187 fail zero 2',
  'page/expect-misc.spec.ts > toHaveCount > EX-186 fail zero',
  'page/expect-misc.spec.ts > toHaveJSProperty > EX-197 fail boolean 2',
  'page/expect-misc.spec.ts > toHaveJSProperty > EX-195 fail boolean',
  'page/expect-misc.spec.ts > toHaveJSProperty > EX-193 fail number',
  'page/expect-misc.spec.ts > toHaveJSProperty > EX-191 fail string',
  'page/expect-misc.spec.ts > toHaveURL > EX-218 fail with negative predicate',
  'page/expect-misc.spec.ts > toHaveURL > EX-217 fail with positive predicate',
  'page/expect-to-have-text.spec.ts > toHaveText with array > EX-296 fail on not+empty',
  'page/expect-to-have-text.spec.ts > toHaveText with array > EX-298 fail',
  'page/interception.spec.ts > RO-156 should intercept by glob',
  'page/interception.spec.ts > RO-159 should intercept network activity from worker 2',
  // Cache interception relies on a local history lifecycle that remote sessions do not expose.
  'page/interception.spec.ts > RO-163 should disable memory cache when intercepting',
  'page/locator-misc-1.spec.ts > LO-139 should upload the file',
  // Also fails on main (v1.58) in the full suite against the deployed test Worker.
  'page/page-add-locator-handler.spec.ts > LH-001 should work',
  'page/page-autowaiting-no-hang.spec.ts > AW-016 assigning location to about:blank',
  'page/page-basic.spec.ts > PA-014 should have sane user agent',
  // New in v1.62. The result depends on the Browser Run browser: these pass with wrangler dev,
  // but fail against the deployed test Worker. (hover: hover) needs the --blink-settings flags
  // that Playwright passes when it launches a headless browser.
  'page/page-emulate-media.spec.ts > EM-012 should report hover and fine pointer for desktop',
  'page/page-evaluate.spec.ts > EV-045 should properly serialize PerformanceMeasure object',
  'page/page-evaluate.spec.ts > EV-073 should respect use strict expression',
  'page/page-evaluate.spec.ts > EV-018 should work with function shorthands',
  'page/page-event-popup.spec.ts > PO-005 should be able to capture alert',
  // The test creates large files in the Worker, and the Worker throws an exception. Upstream
  // v1.58 skipped these tests in service mode, v1.62 does not.
  'page/page-filechooser.spec.ts > FC-001 should upload multiple large files',
  'page/page-goto.spec.ts > NA-029 should fail when main resources failed to load',
  'page/page-goto.spec.ts > NA-024 should fail when navigating to bad SSL',
  // The Worker fixture is HTTPS-only, so it cannot exercise implicit HTTP URL completion.
  'page/page-goto.spec.ts > NA-005 should use http for no protocol',
  // The Worker fixture cannot emulate the separate failing HTTPS server used by this test.
  'page/page-goto.spec.ts > NA-050 should fail when navigating and show the url at the error message',
  // Needs a service worker (a secure context) and server.waitForRequest, which the test assets
  // Worker (see httpsTests.ts) does not have.
  'page/page-goto.spec.ts > NA-051 should be able to navigate to a page controlled by service worker',
  // Calls server.setRoute, which the Worker TestServer does not support, inside a promise that
  // the test awaits later. The skip that setRoute throws then arrives as a failure.
  'page/page-event-network.spec.ts > NE-090 should resolve responses after a cross-process navigation',
  // Calls server.waitForRequest, which the Worker TestServer does not support, while a
  // page.waitForRequest is pending. The skip then arrives as a failure.
  'library/browsercontext-user-agent.spec.ts > UA-007 should preserve custom user agent in route.fetch',
  // OPFS needs a secure context, and the test server pages are not one. On the HTTPS test assets
  // Worker (see httpsTests.ts) the storage state gets the zone's __cf_bm cookie, and the test
  // expects a storage state without cookies.
  'library/browsercontext-storage-state.spec.ts > ST-005 should round-trip OPFS',
  // Browser Run blocks file:// URLs (net::ERR_BLOCKED_BY_ADMINISTRATOR). Upstream v1.58 skipped
  // these tests in service mode, v1.62 does not.
  'page/page-goto.spec.ts > NA-002 should work with file URL',
  'page/page-goto.spec.ts > NA-004 should work with file URL with subframes',
  'page/page-goto.spec.ts > NA-003 should navigate from file URL to about:blank',
  'page/page-history.spec.ts > NA-073 page.goBack should work for file urls',
  'page/page-network-response.spec.ts > NE-046 should provide a Response with a file URL',
  // Browser Rendering does not expose a stable back-forward cache lifecycle.
  'page/page-history.spec.ts > NA-074 goBack/goForward should work with bfcache-able pages',
  // Browser Rendering does not preserve renderer-initiated history entries reliably.
  'page/page-history.spec.ts > NA-084 page.goForward during renderer-initiated navigation',
  // Browser Rendering can omit the load event when restoring remote history entries.
  'page/page-history.spec.ts > NA-071 page.goBack should work @smoke',
  'page/page-network-response.spec.ts > NE-050 should return body for prefetch script',
  'page/page-network-sizes.spec.ts > NE-062 should have the correct responseBodySize',
  'page/page-network-sizes.spec.ts > NE-061 should set bodySize to 0 when there was no response body',
  'page/page-request-intercept.spec.ts > RO-142 should fulfill intercepted response using alias',
  'page/page-request-intercept.spec.ts > RO-139 should give access to the intercepted response',
  // Also fails on main (v1.58) with a page teardown timeout. route.continue fails the same way.
  'page/page-route.spec.ts > RO-053 route.fulfill should throw if called twice',
  'page/page-route.spec.ts > RO-053 route.continue should throw if called twice',
  // Also fails on main (v1.58) in the full suite against the deployed test Worker.
  'page/page-screenshot.spec.ts > page screenshot > SS-039 should take fullPage screenshots during navigation',
  'page/page-screenshot.spec.ts > page screenshot animations > SS-064 should wait for fonts to load',
  // WebP snapshot comparison loads a WASM codec from the file system, which Workers cannot do.
  // Page.screenshot({ type: 'webp' }) works, because Chromium encodes the image.
  'page/page-screenshot.spec.ts > page screenshot > SS-016 should produce a valid webp screenshot',
  'page/page-screenshot.spec.ts > page screenshot > SS-017 path option should detect webp',
  'page/page-set-input-files.spec.ts > IF-010 should throw an error if the file does not exist',
  'page/page-set-input-files.spec.ts > IF-008 should upload a file after popup',
  'page/page-set-input-files.spec.ts > IF-002 should upload a folder',
  'page/page-set-input-files.spec.ts > IF-003 should upload a folder via label',
  'page/page-set-input-files.spec.ts > IF-012 should upload the file with spaces in name',
  'page/page-set-input-files.spec.ts > IF-001 should upload the file',
  // See page-filechooser.spec.ts > should upload multiple large files.
  'page/page-set-input-files.spec.ts > IF-009 should upload large file',
  'page/page-set-input-files.spec.ts > IF-011 should upload large file with relative path',
  'page/page-wait-for-navigation.spec.ts > WA-100 should work with clicking on links which do not commit navigation',
  'page/page-wait-for-selector-2.spec.ts > WA-057 should have correct stack trace for timeout',
  // Detached element handles reject before the remote hidden-state poll can complete.
  'page/page-wait-for-selector-2.spec.ts > WA-075 should succeed if element handle was detached while waiting for hidden',
  // Detached element handles reject before the remote detached-state poll can complete.
  'page/page-wait-for-selector-2.spec.ts > WA-076 should succeed if element handle was detached while waiting for detached',
  'page/selectors-get-by.spec.ts > SE-074 getByTestId should escape id',
  'page/selectors-get-by.spec.ts > SE-075 getByTestId should work for regex',
  'page/wheel.spec.ts > MO-017 should dispatch wheel events @smoke',
  'page/wheel.spec.ts > MO-018 should dispatch wheel events after popup was opened @smoke',
  'page/workers.spec.ts > WO-001 Page.workers @smoke',
  'page/workers.spec.ts > WO-002 should emit created and destroyed events',
  'page/workers.spec.ts > WO-017 should report worker script as network request',
  // server.waitForRequest skips the test while page.waitForEvent('worker') is still pending. The
  // pending wait then rejects during teardown and fails the test.
  'page/workers.spec.ts > WO-021 should support extra http headers',
  // The test compares Date.now() in the Worker with the console timestamp from the browser
  // clock. Date.now() in the Worker does not advance while the test waits for CDP messages, so
  // the timestamp is later than the "after" value.
  'page/workers.spec.ts > WO-005 should have timestamp on worker console messages',
  // The two test server hostnames are different sites. Browser Run keeps
  // third-party storage partitioning on, so third-party localStorage is empty.
  'library/browsercontext-storage-state.spec.ts > ST-014 should set local storage in third-party context',
  'library/browsercontext-storage-state.spec.ts > ST-015 should roundtrip local storage in third-party context',
];

export const skipErrorMessages: Array<string | RegExp> = [
  'Cloudflare Workers does not support',
  '__filename is not defined',
  '__dirname is not defined',
  `\\(\\) => {}`, // Cloudflare serializes empty arrow function with new lines
  'createHttp2Server is not defined',
  /\[unenv\] .* is not implemented yet!/,
  /Received string:\s+"Cloudflare-Workers"/,
  /expect\w+ is not a function/,
  'Error: Agent not implemented',
  // node:vm execution contexts are not available in Cloudflare Workers.
  'The runInThisContext method is not implemented',
];
