import { litSsrPlugin } from '@lit-labs/testing/web-test-runner-ssr-plugin.js';
// @ts-expect-error
import { playwrightLauncher } from '@web/test-runner-playwright';
import { glob } from 'node:fs/promises';
import { advancedPerfPlugin } from 'test-runner-performance';

const config = {
  shouldLoadPolyfill: !process.argv.includes('--no-scoped-registries-polyfill'),
  shouldRunDevMode: process.argv.includes('--dev-mode'),
  files: process.argv.includes('--files'),
  shouldRunStatisticalBench: process.argv.includes('--statisticalBench'),
  shouldReportStatisticalBench: process.argv.includes('--statisticalBenchReport'),
};

async function getTestGroups() {
  const allDirs = await Promise.all([
    glob('packages/*/test'),
    glob('packages/ui/components/**/test'),
  ]).then(async iters => {
    const all = [];
    for (const iter of iters) for await (const d of iter) all.push(d);
    return all;
  });

  return Promise.all(
    allDirs.map(async dir => {
      const files = [];
      // Screen reader tests run through their own config (web-test-runner-sr.config.mjs) with the
      // plugin that drives a real reader; visual tests need the visualRegressionPlugin, which only
      // the visual config provides. Neither is present in the default run, so both are excluded
      // here instead of relying on a shared file extension.
      for await (const f of glob(`${dir}/**/*.test.js`, {
        exclude: fileName => fileName.endsWith('.sr.test.js') || fileName.endsWith('.visual.test.js'),
      })) {
        files.push(f);
      }
      return {
        // @ts-expect-error
        name: dir.split('/').at(-2),
        files,
      };
    }),
  );
}

const groups = await getTestGroups();

/**
 * @type {import('@web/test-runner').TestRunnerConfig['testRunnerHtml']}
 */
const testRunnerHtmlWithPolyfill = testRunnerImport =>
  `
<html>
  <head>
    <script src="/node_modules/@webcomponents/scoped-custom-element-registry/scoped-custom-element-registry.min.js"></script>
    <script type="module" src="${testRunnerImport}"></script>
  </head>
</html>
`;

export default {
  nodeResolve: config.shouldRunDevMode ? { exportConditions: ['development'] } : true,
  coverageConfig: {
    report: true,
    reportDir: 'coverage',
    // Keep third-party phone code excluded, as it was when loaded from node_modules.
    exclude: [
      '**/node_modules/**/*',
      '**/web_modules/**/*',
      '**/generated/awesome-phonenumber/**/*',
    ],
    threshold: { statements: 95, functions: 94, branches: 95, lines: 95 },
  },
  testFramework: {
    config: { timeout: '5000' },
  },
  testRunnerHtml: config.shouldLoadPolyfill ? testRunnerHtmlWithPolyfill : undefined,
  browsers: [
    playwrightLauncher({ product: 'firefox', concurrency: 1 }),
    // Chromium tracing (CDP Tracing.start/end) is browser-global, not per-page (see
    // advancedPerfPlugin's traceCompletion lock) - concurrent Chromium sessions racing that one
    // exclusive resource under load has been observed to crash the renderer
    // ("coverage.stopJSCoverage: Target crashed"). Serialize Chromium the same way Firefox already
    // is; the tracing plugin only runs on Chromium so this is the one launcher that needs it.
    playwrightLauncher({ product: 'chromium', concurrency: 1 }),
    playwrightLauncher({ product: 'webkit' }),
  ],
  groups: config.files ? undefined : groups,
  filterBrowserLogs(/** @type {{ type: 'error'|'warn'|'debug'; args: string[] }} */ log) {
    return log.type === 'error' || log.type === 'debug';
  },
  plugins: [
    litSsrPlugin(),
    // DIAGNOSTIC: temporarily disabled to isolate the recurring "Target crashed" CI flake.
    // advancedPerfPlugin({
    //   report: config.shouldReportStatisticalBench,
    //   statisticalBench: config.shouldRunStatisticalBench,
    // }),
  ],
};
