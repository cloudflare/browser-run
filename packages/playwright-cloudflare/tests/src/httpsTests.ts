// Tests that load their pages from the test assets Worker over HTTPS
// (`TEST_ASSETS_HTTPS_PREFIX`) instead of the `http://*.test` test server
// hostnames. Their `server.CROSS_PROCESS_PREFIX` is the same origin.
export const httpsTests: string[] = [
  // TODO: Move these tests back to the test server hostnames when Browser Run
  // outbound Workers support HTTPS. Pages on http://test-server.test are not a
  // secure context, so Chrome does not expose service workers, geolocation, the
  // clipboard, CacheStorage, OPFS, cookieStore, local fonts or device
  // orientation events on them.
  'library/browsercontext-clearcookies.spec.ts > CO-049 should not transiently delete non-matching cookies when filtering',
  'library/browsercontext-service-worker-policy.spec.ts > WO-027 should allow service workers by default',
  'library/browsercontext-storage-state.spec.ts > ST-005 should round-trip OPFS',
  'library/capabilities.spec.ts > CA-011 should not crash on showDirectoryPicker',
  'library/capabilities.spec.ts > CA-012 should not crash on storage.getDirectory()',
  'library/capabilities.spec.ts > CA-013 navigator.clipboard should be present',
  'library/geolocation.spec.ts > GE-001 should work @smoke',
  'library/geolocation.spec.ts > GE-003 should isolate contexts',
  'library/geolocation.spec.ts > GE-007 should use context options',
  'library/geolocation.spec.ts > GE-008 watchPosition should be notified',
  'library/permissions.spec.ts > permissions > PE-004 should grant geolocation permission when origin is listed',
  'library/permissions.spec.ts > permissions > PE-006 should grant notifications permission when listed',
  'library/permissions.spec.ts > PE-014 should support clipboard read',
  'library/permissions.spec.ts > PE-017 should be able to use the local-fonts API',
  'page/interception.spec.ts > RO-152 should intercept after a service worker',
  'page/page-cache-storage.spec.ts > ST-032 CacheStorage entry should survive page.reload()',
  'page/page-dispatchevent.spec.ts > DE-014 should dispatch device orientation event',
  'page/page-dispatchevent.spec.ts > DE-015 should dispatch absolute device orientation event',
  'page/page-dispatchevent.spec.ts > DE-016 should dispatch device motion event',
  'page/page-event-request.spec.ts > NE-095 should report requests and responses handled by service worker',
  'page/page-event-request.spec.ts > NE-096 should report requests and responses handled by service worker with routing',
  'page/page-event-request.spec.ts > NE-097 should report navigation requests and responses handled by service worker',
  'page/page-event-request.spec.ts > NE-098 should report navigation requests and responses handled by service worker with routing',
  'page/page-network-response.spec.ts > NE-049 should report if request was fromServiceWorker',
  // Guardrails check public hostnames only. These sessions have no outbound
  // routes, so they cannot load the test server hostnames.
  'browser-rendering/guardrails.spec.ts > should allow navigation to an allowed domain and block everything else @smoke',
  'browser-rendering/guardrails.spec.ts > should match subdomains with a wildcard pattern',
  'browser-rendering/guardrails.spec.ts > should deny all outbound traffic with an empty allowlist',
];
