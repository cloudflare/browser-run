import cloudflare from '@cloudflare/oxlint-config/vite-plus';
import { defineConfig } from 'vite-plus';

// Settings for `vp check` and `vp lint`. Each package builds with its own Vite version and config.
export default defineConfig({
  check: { fmt: false }, // The repo has no formatter.
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: [
      ...cloudflare.ignorePatterns,
      // Upstream sources.
      'submodules/**',
      // Standalone projects that people copy.
      'examples/**',
      'packages/*/examples/**',
      // Generated files.
      '**/lib/**',
      '**/worker-configuration.d.ts',
      'packages/browser-test-runtime/src/bundles/**',
      'packages/playwright-cloudflare/types/**',
      'packages/*/tests/proxyTests/**',
      'packages/*/tests/workerTests/**',
    ],
    // Types are checked by the `test:types`, `test-types` and `typecheck:server` scripts, after a build.
    options: { typeAware: true, typeCheck: false },
    rules: {
      // `node --test` awaits the tests of a file.
      'typescript/no-floating-promises': [
        'error',
        { allowForKnownSafeCalls: [{ from: 'package', name: 'test', package: 'node:test' }] },
      ],

      // Types come from the patched submodules and the build output, so these depend on what is checked out and built.
      'typescript/no-explicit-any': 'off',
      'typescript/no-unnecessary-type-assertion': 'off',
      'typescript/no-unsafe-argument': 'off',
      'typescript/no-unsafe-assignment': 'off',
      'typescript/no-unsafe-call': 'off',
      'typescript/no-unsafe-member-access': 'off',
      'typescript/no-unsafe-return': 'off',
      'typescript/no-unsafe-type-assertion': 'off',
      'typescript/require-array-sort-compare': 'off',

      // Style only.
      'eslint/curly': 'off',
      'eslint/no-promise-executor-return': 'off',
      'import/consistent-type-specifier-style': 'off',
      'quality/no-array-filter-map': 'off',
      'quality/no-conditional-empty-object-spread': 'off',
      'typescript/array-type': 'off',
      'unicorn/catch-error-name': 'off',
      'unicorn/consistent-function-scoping': 'off',
      'unicorn/numeric-separators-style': 'off',
      'unicorn/prefer-at': 'off',
      'unicorn/prefer-import-meta-properties': 'off',
      'unicorn/prefer-node-protocol': 'off', // The Vite configs alias the bare names.
      'unicorn/prefer-number-properties': 'off',
      'unicorn/prefer-set-has': 'off',
      'unicorn/prefer-string-raw': 'off',
      'unicorn/prefer-string-replace-all': 'off',
      'unicorn/prefer-string-slice': 'off',
      'unicorn/text-encoding-identifier-case': 'off',

      // Playwright fixtures: `async ({}, use) => {}`, `extend<{}, WorkerFixtures>`. There is no React here.
      'eslint/no-empty-pattern': 'off',
      'react-hooks/rules-of-hooks': 'off',
      'typescript/no-empty-object-type': 'off',

      // Existing patterns. Changing them needs its own review.
      '@nkzw/no-instanceof': 'off',
      'eslint/preserve-caught-error': 'off', // Connection errors include the original error in the message.
      'import/no-namespace': 'off',
      'quality/no-chained-type-assertions': 'off',
      'quality/no-unknown-returns': 'off',
      'quality/no-unsafe-dictionary-type': 'off',
      'typescript/no-misused-promises': 'off',
      'typescript/no-misused-spread': 'off',
      'typescript/no-non-null-assertion': 'off',
      'typescript/unbound-method': 'off', // `PuppeteerWorkers` binds its methods in the constructor.
      'typescript/use-unknown-in-catch-callback-variable': 'off',
    },
    overrides: [
      {
        files: ['**/*.cjs'],
        rules: {
          'typescript/no-require-imports': 'off',
        },
      },
      {
        files: ['packages/playwright-cloudflare/src/internal.ts'],
        rules: {
          'import/export': 'off', // `debug` is also part of the `export *`.
        },
      },
    ],
  },
});
