// Tests that load their pages from the test assets Worker over HTTPS
// (`TEST_ASSETS_HTTPS_PREFIX`) instead of the `http://*.test` test server
// hostnames. The test assets Worker serves static files only: these tests
// cannot use the test server routes (`setRoute`, `waitForRequest`, `setCSP`).
export const httpsTests: string[] = [
  // TODO: Move these tests back to the test server hostnames when Browser Run
  // outbound Workers support HTTPS. Pages on http://test-server.test are not a
  // secure context, so Chrome does not store Secure cookies or grant
  // geolocation on them.
  'cookies.test.ts > Cookie specs > Page.setCookie > should set a cookie with a partitionKey',
  'cookies.test.ts > Cookie specs > Page.deleteCookie > should only delete cookie from the default partition if partitionkey is not specified',
  'cookies.test.ts > Cookie specs > Page.deleteCookie > should delete cookie with partition key if partition key is specified',
  'page.test.ts > Page > Page.setGeolocation > should work',
  'page.test.ts > Page > Page.setGeolocation > should remove the override when called with null',
  // Service workers and granted permissions also need a secure context. The
  // three dynamic restrictions tests are in skipTests for now.
  'cdp/network_restrictions.test.ts > Network Restrictions > dynamic restrictions > applies restrictions to a worker target',
  'cdp/network_restrictions.test.ts > Network Restrictions > dynamic restrictions > applies and clears restrictions on an already-running service worker',
  'cdp/network_restrictions.test.ts > Network Restrictions > dynamic restrictions > applies and clears restrictions on fetches forwarded by an already-running controlling service worker',
  'cdp/network_restrictions.test.ts > Network Restrictions > WebRTC and WebTransport > no restrictions > should connect WebRTC peers',
];
