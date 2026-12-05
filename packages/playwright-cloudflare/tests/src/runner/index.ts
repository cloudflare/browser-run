// The runner Worker: each worker process of upstream's Playwright Test runner,
// which runs in Node with kitebuild-playwright, in a Worker Loader isolate of
// its own, against Browser Run. Built by runner/build.mjs.
//
//   /worker: servePlaywrightWorker, with `Authorization: Bearer <RUN_TOKEN>`.
//   /browser/v1/*: Browser Run, with the same token, for runner/run.mjs to
//     acquire and close the sessions it lends to the worker processes.
//   POST /run {"args": [...], "binding": "BROWSER"}, with the same token: the
//     runner in an isolate too (probe), streaming Playwright's output and
//     ending with "[playwright exited with code N]".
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
import { runPlaywrightPhase, servePlaywrightWorker } from '@cloudflare/kitebuild-playwright-spec-runner';
import { acquire, connect } from '@cloudflare/playwright';
import { WorkerEntrypoint } from 'cloudflare:workers';

import RUNNER_PAYLOAD from '../../runner/dist/runner-payload.txt';
import WORKER_PAYLOAD from '../../runner/dist/worker-payload.txt';
import { BUILD, PROJECT_ROOT, project } from './project';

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
    if (url.pathname === '/run' && request.method === 'POST') {
      if (!env.RUN_TOKEN || request.headers.get('Authorization') !== `Bearer ${env.RUN_TOKEN}`)
        return new Response('Unauthorized', { status: 401 });
      return runInWorker(request, env, ctx, url);
    }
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

const RUN_TIMEOUT_MS = 60 * 60 * 1000;
const KEEP_ALIVE_MS = 10 * 60 * 1000;

// Probe: the whole run in this Worker, the runner in an isolate as well, with
// the memory settings runner/run.mjs uses. Lends one Browser Run session per
// worker slot as run.mjs does; a worker process whose session has ended
// launches its own browser (fixtures.ts).
async function runInWorker(request: Request, env: RunnerEnv, ctx: ExecutionContext, url: URL): Promise<Response> {
  const { args = [], binding: bindingName = 'BROWSER', workers = 3, groupsPerIsolate = 3 } =
    await request.json<{ args?: string[]; binding?: BrowserBindingName; workers?: number; groupsPerIsolate?: number }>();
  const binding = env[bindingName];
  if (!binding)
    return new Response(`no Browser Run binding ${bindingName}`, { status: 400 });
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  const writer = writable.getWriter();
  const encoder = new TextEncoder();
  // A caller that disconnects only loses output; the run still finishes.
  const write = (text: string) => void writer.write(encoder.encode(text)).catch(() => {});
  ctx.waitUntil((async () => {
    const started = Date.now();
    const sessionIds: string[] = [];
    try {
      for (let slot = 0; slot < workers; slot++) {
        const { sessionId } = await acquire(binding, { outboundByHost: testServerOutboundByHost(env.TEST_ASSETS), keep_alive: KEEP_ALIVE_MS });
        sessionIds.push(sessionId);
      }
      write(`[run: ${workers} sessions in ${Date.now() - started} ms]\n`);
      const options = project(testServerPrefix(url));
      let timer: ReturnType<typeof setTimeout> | undefined;
      const result = await Promise.race([
        runPlaywrightPhase({
          ...options,
          loader: env.LOADER,
          payloads: { runner: RUNNER_PAYLOAD, worker: WORKER_PAYLOAD },
          phase: 'run',
          argv: ['test', `--workers=${workers}`, ...args],
          cwd: PROJECT_ROOT,
          env: { ...options.env, BROWSER_BINDING: bindingName, BROWSER_SESSION_IDS: sessionIds.join(',') },
          workerBindings: { BROWSER: binding, [bindingName]: binding, TEST_ASSETS: env.TEST_ASSETS },
          workerOutbound: ctx.exports.Outbound({ props: {} }),
          groupsPerIsolate,
          stdout: write,
          stderr: write,
        }),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error(`timed out after ${RUN_TIMEOUT_MS / 1000}s`)), RUN_TIMEOUT_MS);
        }),
      ]).finally(() => clearTimeout(timer));
      write(`\n[playwright exited with code ${'code' in result ? result.code : 1} after ${Math.round((Date.now() - started) / 1000)} s]\n`);
    } catch (error) {
      write(`\n[playwright run failed after ${Math.round((Date.now() - started) / 1000)} s: ${String((error as Error)?.stack ?? error)}]\n`);
    } finally {
      await Promise.allSettled(sessionIds.map(async sessionId => {
        const browser = await connect(binding, sessionId);
        const cdp = await browser.newBrowserCDPSession();
        await cdp.send('Browser.close').catch(() => {});
      }));
      await writer.close().catch(() => {});
    }
  })());
  return new Response(readable, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
