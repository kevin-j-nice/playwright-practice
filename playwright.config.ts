import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config — practice project, Dec 2026.
 * Chromium only, to keep the install light.
 * Tests run against the public SauceDemo demo site:
 * https://www.saucedemo.com/ (standard test data, no account needed).
 *
 * Proxy support: this VM reaches the internet through an egress proxy
 * set in HTTPS_PROXY / HTTP_PROXY. Chromium does not pick that up on
 * its own, so read it from the environment at runtime (never hard-code
 * it — it contains credentials). On a home machine or in GitHub
 * Actions there is no proxy variable, so tests connect directly.
 */
function proxyFromEnv() {
  const raw = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return {
      server: `${url.protocol}//${url.host}`,
      username: url.username ? decodeURIComponent(url.username) : undefined,
      password: url.password ? decodeURIComponent(url.password) : undefined,
    };
  } catch {
    return undefined;
  }
}

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5 * 1000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  // Locally just list results in the terminal. In CI also write the
  // HTML report to playwright-report/ so the workflow can upload it
  // as an artifact (without this, upload-artifact finds no files).
  reporter: process.env.CI
    ? [
        ['list'],
        ['html', { open: 'never' }],
        ['junit', { outputFile: 'test-results/junit.xml' }],
      ]
    : 'list',
  use: {
    baseURL: 'https://www.saucedemo.com',
    proxy: proxyFromEnv(),
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
