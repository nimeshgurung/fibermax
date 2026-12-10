import { defineConfig, devices } from '@playwright/test';
import { resultsDir, webOrigin } from './src/e2e.constants';

const EXPORT_AND_SERVE_MS = 300_000;

export default defineConfig({
  testDir: './src',
  testMatch: '**/*.spec.ts',
  outputDir: resultsDir,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  forbidOnly: true,
  retries: 0,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: webOrigin,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'bun src/web-server.ts',
    url: webOrigin,
    timeout: EXPORT_AND_SERVE_MS,
    reuseExistingServer: false,
    stdout: 'pipe',
  },
});
