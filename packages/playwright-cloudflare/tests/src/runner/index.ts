// The runner Worker: each worker process of upstream's Playwright Test runner,
// which runs in Node with kitebuild-playwright, in a Worker Loader isolate of
// its own, against Browser Run. Built by runner/build.mjs.
//
//   /worker: servePlaywrightWorker, with `Authorization: Bearer <RUN_TOKEN>`.
//   /browser/v1/*: Browser Run, with the same token, for runner/run.mjs to
//     acquire and close the sessions it lends to the worker processes.
//   anything else: the test server's assets.
//
// The browser loads test pages from the test server hostnames (`http://*.test`),
// which the sessions route to the test assets Worker, as the test Worker's do.
import {
  CROSS_PROCESS_HOST,
  forwardToBrowserRun,
  isAcquireRequest,
  isLocalDev,
  serveTestAsset,
  TEST_SERVER_HOST,
  testServerOutboundByHost,
  testServerPrefix,
} from '@cloudflare/browser-test-runtime/worker-routes';
import { servePlaywrightWorker } from '@cloudflare/kitebuild-playwright-spec-runner';
import { acquire } from '@cloudflare/playwright';
import { WorkerEntrypoint } from 'cloudflare:workers';

import WORKER_PAYLOAD from '../../runner/dist/worker-payload.txt';
import { BUILD, project } from './project';

import type { BrowserBindingName } from '../utils';

interface RunnerEnv {
  LOADER: WorkerLoader;
  ASSETS: Fetcher;
  TEST_ASSETS: Fetcher;
  RUN_TOKEN: string;
  BROWSER: BrowserRun;
  BROWSER_BRAPI_STAGING?: BrowserRun;
  BROWSER_BRAPI_PRODUCTION?: BrowserRun;
}

// The isolates' fetch(). The test server hostnames have no DNS records, so
// their requests go to the test assets Worker, as the browser's do.
export class Outbound extends WorkerEntrypoint<RunnerEnv> {
  async fetch(request: Request): Promise<Response> {
    const { protocol, hostname } = new URL(request.url);
    if (protocol === 'http:' && (hostname === TEST_SERVER_HOST || hostname === CROSS_PROCESS_HOST))
      return await this.env.TEST_ASSETS.fetch(request);
    return await fetch(request);
  }
}

export default {
  async fetch(request: Request, env: RunnerEnv, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const browserRun = url.pathname.startsWith('/browser/v1/');
    if (url.pathname !== '/worker' && !browserRun)
      return await serveTestAsset(request, env.ASSETS);
    if (!env.RUN_TOKEN || request.headers.get('Authorization') !== `Bearer ${env.RUN_TOKEN}`)
      return new Response('Unauthorized', { status: 401 });
    if (browserRun) {
      const binding = env[(url.searchParams.get('binding') ?? 'BROWSER') as BrowserBindingName];
      if (!binding)
        return new Response(`no Browser Run binding ${url.searchParams.get('binding')}`, { status: 400 });
      url.pathname = url.pathname.slice('/browser'.length);
      const forwarded = new Request(url, request);
      if (isAcquireRequest(forwarded) && !isLocalDev(url))
        return await acquireWithTestServerRoutes(binding, env.TEST_ASSETS, url.searchParams.get('keep_alive'));
      return await forwardToBrowserRun(forwarded, binding);
    }
    return servePlaywrightWorker(request, ctx, {
      ...project(testServerPrefix(url)),
      build: BUILD,
      loader: env.LOADER,
      payload: WORKER_PAYLOAD,
      workerOutbound: ctx.exports.Outbound({ props: {} }),
      // kitebuild-playwright --forward-env BROWSER_BINDING selects the binding.
      workerBindings: processEnv => {
        const binding = (processEnv.BROWSER_BINDING ?? 'BROWSER') as BrowserBindingName;
        const browser = env[binding];
        if (!browser)
          throw new Error(`no Browser Run binding ${binding}`);
        // TEST_ASSETS for a worker process that launches its own browser (fixtures.ts).
        return { BROWSER: browser, [binding]: browser, TEST_ASSETS: env.TEST_ASSETS };
      },
    });
  },
};

// Like acquireWithTestServerRoutes from browser-test-runtime, which the test
// Worker uses, with the keep_alive runner/run.mjs asks for: a lent session has
// no client between two worker processes of its slot.
async function acquireWithTestServerRoutes(binding: BrowserRun, testAssets: Fetcher, keepAlive: string | null): Promise<Response> {
  try {
    const { sessionId } = await acquire(binding, {
      outboundByHost: testServerOutboundByHost(testAssets),
      ...(keepAlive && { keep_alive: Number(keepAlive) }),
    });
    return Response.json({ sessionId });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(`Unable to acquire a Browser Run session: ${message}`, { status: 502 });
  }
}
